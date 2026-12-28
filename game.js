(()=>{var wa=class{constructor(t=1){this.max=Math.min(t,2.75),this.min=Math.min(t,1.25),this.pr=this.max,this.ft=16.7,this.last=[16.7,16.7],this.calm(),this.slow=this.fast=0,this.trial=null,this.hold=0,this.wait=20,this.lock=90}calm(t=3){this.rest=Math.max(this.rest||0,t)}step(t){if(this.rest>0)return this.rest-=t,this.ft=16.7,!1;let e=Math.min(t*1e3,100),[n,s]=this.last;this.last=[s,e];let r=Math.max(Math.min(n,s),Math.min(Math.max(n,s),e));if(this.ft+=(r-this.ft)*Math.min(1,t*2),this.hold-=t,this.trial){if((this.trial.t-=t)>0)return!1;let{pr:a,ft:o}=this.trial,l=this.ft>o*.9;return l&&this.pr>this.min?(this.pr=this.min,this.trial={pr:a,ft:o,t:2},!0):(this.trial=null,this.slow=this.fast=0,l?(this.hold=this.lock,this.lock*=3,this.pr=a,!0):!1)}return this.ft>21?(this.slow+=t,this.fast=0):this.ft<18.5?(this.fast+=t,this.slow=0):this.slow=this.fast=0,this.slow>1.5&&this.hold<=0&&this.pr>this.min?(this.trial={pr:this.pr,ft:this.ft,t:2.5},this.pr=Math.max(this.min,this.pr*.75),this.slow=0,this.raised&&(this.wait=Math.min(240,this.wait*3)),this.raised=!1,!0):this.fast>this.wait&&this.pr<this.max?(this.pr=Math.min(this.max,this.pr*1.2),this.fast=0,this.raised=!0,!0):!1}};var Ku=0,zc=1,ju=2;var Jr=1,Qu=2,Js=3,Gi=0,ke=1,ii=2,cs=0,Ks=1,Hc=2,Gc=3,Vc=4,tf=5;var hs=100,ef=101,nf=102,sf=103,rf=104,af=200,of=201,lf=202,cf=203,Wc=204,Xc=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,xf=213,_f=214,eo=0,no=1,io=2,Us=3,so=4,ro=5,ao=6,oo=7,Ho=0,yf=1,vf=2,si=0,qc=1,Yc=2,Zc=3,$c=4,Jc=5,Kc=6,jc=7;var Qc=300,bi=301,Vi=302,Kr=303,jr=304,lo=1e3,Jn=1001,co=1002,ye=1003,Go=1004;var th=1005;var Je=1006,Mf=1007;var us=1008;var sn=1009,eh=1010,nh=1011,js=1012,Vo=1013,zn=1014,dn=1015,Hn=1016,Wo=1017,Xo=1018,fs=1020,ih=35902,sh=35899,rh=1021,ah=1022,Gn=1023,Qn=1026,ri=1027,qo=1028,Yo=1029,Wi=1030,Zo=1031;var $o=1033,Qr=33776,ta=33777,ea=33778,na=33779,Jo=35840,Ko=35841,jo=35842,Qo=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,ia=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,yl=37821,vl=36492,Ml=36494,bl=36495,Sl=36283,wl=36284,sa=36285,Tl=36286;var br=2300,ho=2301,Qa=2302,Ic=2303,Pc=2400,Lc=2401,Dc=2402;var bf=3200;var El=0,Sf=1,Si="",cn="srgb",Sr="srgb-linear",wr="linear",re="srgb";var to=7680;var wf=519,Tf=512,Ef=513,Af=514,oh=515,Rf=516,Cf=517,lh=518,ch=519,If=35044,hh=35048;var uh="300 es",vn=2e3,Fs=2001;function vp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);function bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=Tr("canvas");return i.style.display="block",i}var gu={},Os=null;function fh(...i){let t="THREE."+i.shift();Os?Os("log",t,...i):console.log(t,...i)}function Lf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Lf(i);let t="THREE."+i.shift();if(Os)Os("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=Lf(i);let t="THREE."+i.shift();if(Os)Os("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in gu||(gu[t]=!0,Ut(...i))}function Df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nf={[eo]:eo,[io]:ao,[so]:so,[Us]:ro,[no]:no,[ao]:io,[oo]:oo,[ro]:Us},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,uo=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Sp(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Tp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yh=class yh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yh.prototype.isVector2=!0;var vt=yh,Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],b=r[a+3];if(f!==b||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*b;g<0&&(u=-u,d=-d,m=-m,b=-b,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);x=Math.sin(x*v)/_,o=Math.sin(o*v)/_,l=l*x+u*o,c=c*x+d*o,h=h*x+m*o,f=f*x+b*o}else{l=l*x+u*o,c=c*x+d*o,h=h*x+m*o,f=f*x+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vh=class vh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vh.prototype.isVector3=!0;var F=vh,rc=new F,xu=new Ke,Mh=class Mh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],b=s[0],g=s[3],x=s[6],v=s[1],_=s[4],M=s[7],R=s[2],A=s[5],p=s[8];return r[0]=a*b+o*v+l*R,r[3]=a*g+o*_+l*A,r[6]=a*x+o*M+l*p,r[1]=c*b+h*v+f*R,r[4]=c*g+h*_+f*A,r[7]=c*x+h*M+f*p,r[2]=u*b+d*v+m*R,r[5]=u*g+d*_+m*A,r[8]=u*x+d*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var Bt=Mh,ac=new Bt,_u=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:re,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var te=Ep();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=Tr("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Rp=0,lc=new F,en=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Je,a=us,o=Gn,l=sn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Qs(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Qc;en.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],b=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,R=(x+1)/2,A=(h+u)/4,p=(f+b)/4,y=(m+g)/4;return _>M&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=p/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var ce=bh,po=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zo=class zo{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,b,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,b,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=m,x[11]=b,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,b=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,b=c*f;e[0]=u+b*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,b=c*f;e[0]=u-b*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,b=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,b=o*c;e[0]=l*h,e[4]=b-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-b*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,b=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Ip)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Ri.crossVectors(n,on),Ri.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ri.crossVectors(n,on)),Ri.normalize(),Ta.crossVectors(on,Ri),s[0]=Ri.x,s[4]=Ta.x,s[8]=on.x,s[1]=Ri.y,s[5]=Ta.y,s[9]=on.y,s[2]=Ri.z,s[6]=Ta.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],b=n[6],g=n[10],x=n[14],v=n[3],_=n[7],M=n[11],R=n[15],A=s[0],p=s[4],y=s[8],E=s[12],S=s[1],C=s[5],L=s[9],P=s[13],U=s[2],k=s[6],q=s[10],O=s[14],Y=s[3],W=s[7],Q=s[11],_t=s[15];return r[0]=a*A+o*S+l*U+c*Y,r[4]=a*p+o*C+l*k+c*W,r[8]=a*y+o*L+l*q+c*Q,r[12]=a*E+o*P+l*O+c*_t,r[1]=h*A+f*S+u*U+d*Y,r[5]=h*p+f*C+u*k+d*W,r[9]=h*y+f*L+u*q+d*Q,r[13]=h*E+f*P+u*O+d*_t,r[2]=m*A+b*S+g*U+x*Y,r[6]=m*p+b*C+g*k+x*W,r[10]=m*y+b*L+g*q+x*Q,r[14]=m*E+b*P+g*O+x*_t,r[3]=v*A+_*S+M*U+R*Y,r[7]=v*p+_*C+M*k+R*W,r[11]=v*y+_*L+M*q+R*Q,r[15]=v*E+_*P+M*O+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],b=t[7],g=t[11],x=t[15],v=l*d-c*u,_=o*d-c*f,M=o*u-l*f,R=a*d-c*h,A=a*u-l*h,p=a*f-o*h;return e*(b*v-g*_+x*M)-n*(m*v-g*R+x*A)+s*(m*_-b*R+x*p)-r*(m*M-b*A+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],b=t[13],g=t[14],x=t[15],v=e*o-n*a,_=e*l-s*a,M=e*c-r*a,R=n*l-s*o,A=n*c-r*o,p=s*c-r*l,y=h*b-f*m,E=h*g-u*m,S=h*x-d*m,C=f*g-u*b,L=f*x-d*b,P=u*x-d*g,U=v*P-_*L+M*C+R*S-A*E+p*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(o*P-l*L+c*C)*k,t[1]=(s*L-n*P-r*C)*k,t[2]=(b*p-g*A+x*R)*k,t[3]=(u*A-f*p-d*R)*k,t[4]=(l*S-a*P-c*E)*k,t[5]=(e*P-s*S+r*E)*k,t[6]=(g*M-m*p-x*_)*k,t[7]=(h*p-u*M+d*_)*k,t[8]=(a*L-o*S+c*y)*k,t[9]=(n*S-e*L-r*y)*k,t[10]=(m*A-b*M+x*v)*k,t[11]=(f*M-h*A-d*v)*k,t[12]=(o*E-a*C-l*y)*k,t[13]=(e*C-n*E+s*y)*k,t[14]=(b*_-m*R-g*v)*k,t[15]=(h*R-f*_+u*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,b=a*h,g=a*f,x=o*f,v=l*c,_=l*h,M=l*f,R=n.x,A=n.y,p=n.z;return s[0]=(1-(b+x))*R,s[1]=(d+M)*R,s[2]=(m-_)*R,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(u+x))*A,s[6]=(g+v)*A,s[7]=0,s[8]=(m+_)*p,s[9]=(g-v)*p,s[10]=(1-(u+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,f=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,b;if(l)m=r/(a-r),b=a*r/(a-r);else if(o===vn)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Fs)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,b;if(l)m=1/(a-r),b=a/(a-r);else if(o===vn)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Fs)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zo.prototype.isMatrix4=!0;var ie=zo,vs=new F,Ln=new ie,Cp=new F(0,0,0),Ip=new F(1,1,1),Ri=new F,Ta=new F,on=new F,vu=new ie,Mu=new Ke,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,bu=new F,Ms=new Ke,mi=new ie,Ea=new F,dr=new F,Lp=new F,Dp=new Ke,Su=new F(1,0,0),wu=new F(0,1,0),Tu=new F(0,0,1),Eu={type:"added"},Np={type:"removed"},bs={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,nn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Bn,n=new Ke,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Bt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(dr,Ea,this.up):mi.lookAt(Ea,dr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(mi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),bs.child=t,this.dispatchEvent(bs),bs.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};nn.DEFAULT_UP=new F(0,1,0);var jn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),x=this._getHandJoint(c,b);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},es={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Sp(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return te.workingToColorSpace(We.copy(this),t),Math.round($t(We.r*255,0,255))*65536+Math.round($t(We.g*255,0,255))*256+Math.round($t(We.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=cn){te.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(es),Dn.s===0&&(Dn.h=es.h),es.s===0&&(es.h=Dn.h);let n=sc(Dn.h,es.h,e),s=sc(Dn.s,es.s,e),r=sc(Dn.l,es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Ht;Ht.NAMES=Uf;var zs=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new F,gi=new F,dc=new F,xi=new F,Ss=new F,ws=new F,Au=new F,pc=new F,mc=new F,gc=new F,xc=new ce,_c=new ce,yc=new ce,Rr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),gi.subVectors(n,e),dc.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(gi),l=Nn.dot(dc),c=gi.dot(gi),h=gi.dot(dc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),gi.subVectors(t,e),Nn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Nn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),ws.subVectors(r,n),pc.subVectors(t,n);let l=Ss.dot(pc),c=ws.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let h=Ss.dot(mc),f=ws.dot(mc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ss,a);gc.subVectors(t,r);let d=Ss.dot(gc),m=ws.dot(gc);if(m>=0&&d<=m)return e.copy(r);let b=d*c-l*m;if(b<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ws,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Au.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Au,o);let x=1/(g+b+u);return a=b*x,o=u*x,e.copy(n).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pr),Ra.subVectors(this.max,pr),Ts.subVectors(t.a,pr),Es.subVectors(t.b,pr),As.subVectors(t.c,pr),!vc(Fp,Ts,Es,As,Ra)))return!1;Ci.subVectors(Es,Ts),Ii.subVectors(As,Es),ns.subVectors(Ts,As);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-ns.z,ns.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,ns.z,0,-ns.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-ns.y,ns.x,0];return vc(e,Ts,Es,As,Ra)?(Ca.crossVectors(Ci,Ii),e=[Ca.x,Ca.y,Ca.z],vc(e,Ts,Es,As,Ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,Aa=new ei,Ts=new F,Es=new F,As=new F,Ci=new F,Ii=new F,ns=new F,pr=new F,Ra=new F,Ca=new F,is=new F,Fp=[1,0,0,0,1,0,0,0,1];function vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new F,Ia=new vt,Op=0,On=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tp(t,this.array)}};var Cr=class extends On{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends On{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends On{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new ei,mr=new F,Mc=new F,Li=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Mc)),this.expandByPoint(mr.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kp=0,yn=new ie,bc=new nn,Rs=new F,ln=new ei,gr=new ei,Zn=new F,Pa=new F,La=new F,Pe=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vp(t)?Ir:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,ln.min),La.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pa.addVectors(ln.min,gr.min),La.addVectors(ln.max,gr.max),ln.expandByPoint(Pa),ln.expandByPoint(La)):(ln.expandByPoint(gr.min),ln.expandByPoint(gr.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),Zn.add(Rs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new On(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new F,l[E]=new F;let h=new F,f=new F,u=new F,d=new vt,m=new vt,b=new vt,g=new F,x=new F;function v(E,S,C){c[E]=c[S]=c[C]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),b.fromBufferAttribute(r,C),f.sub(h),u.sub(h),m.sub(d),b.sub(d);let L=1/(m.x*b.y-b.x*m.y);isFinite(L)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(L),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(L),o[E].add(g),o[S].add(g),o[C].add(g),l[E].add(x),l[S].add(x),l[C].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,S=_.length;E<S;++E){let C=_[E],L=C.start,P=C.count;for(let U=L,k=Math.min(t.count,L+P);U<k;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new F,R=new F,A=new F,p=new F;function y(E){A.fromBufferAttribute(s,E),p.copy(A);let S=o[E];M.copy(S),M.sub(A.multiplyScalar(A.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),R.crossVectors(p,S);let L=R.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,S=n.count;E<S;++E)c[E]&&y(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),b=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let x=0;x<h;x++)u[m++]=c[d++]}return new On(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new F,zp=new F,Hp=new Bt,Fn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hp.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gp=0,Di=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Ks,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new F,wc=new F,Da=new F,Na=new F,go=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Na.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Da),o=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wc).addScaledVector(Da,u),d}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,b=e.y-a.y,g=e.z-a.z,x=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),p,y,E,S,C,L,P,U,k,q,O,Y;if(M>=R&&M>=A?(E=l,L=f,k=m,Y=x,l>=0?(p=c,y=h,S=u,C=d,P=b,U=g,q=v,O=_):(p=h,y=c,S=d,C=u,P=g,U=b,q=_,O=v)):R>=A?(E=c,L=u,k=b,Y=v,c>=0?(p=h,y=l,S=d,C=f,P=g,U=m,q=_,O=x):(p=l,y=h,S=f,C=d,P=m,U=g,q=x,O=_)):(E=h,L=d,k=g,Y=_,h>=0?(p=l,y=c,S=f,C=u,P=m,U=b,q=x,O=v):(p=c,y=l,S=u,C=f,P=b,U=m,q=v,O=x)),E===0)return null;let W=p/E,Q=y/E,_t=1/E,bt=S-W*L,kt=C-Q*L,K=P-W*k,gt=U-Q*k,wt=q-W*Y,It=O-Q*Y,xt=wt*gt-It*K,Gt=bt*It-kt*wt,Ee=K*kt-gt*bt;if(s){if(xt<0||Gt<0||Ee<0)return null}else if((xt<0||Gt<0||Ee<0)&&(xt>0||Gt>0||Ee>0))return null;let Pt=xt+Gt+Ee;if(Pt===0)return null;let ae=_t*(xt*L+Gt*k+Ee*Y);return(Pt>0?ae<0:ae>0)?null:this.at(ae/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new ie,ss=new go,Ua=new Li,Cu=new F,Fa=new F,Oa=new F,Ba=new F,Iu=new F,Pu=new F,Lu=new F,ka=new vt,za=new vt,Ha=new vt,Tc=new ce,Ga=new ce,Du=new F,Va=new F,Se=class extends nn{constructor(t=new Pe,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ga.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Tc.fromBufferAttribute(a[c],e),o?Ga.addScaledVector(Tc,f):Ga.addScaledVector(Tc.sub(n),f))}n.add(Ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Ua.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ua,Cu)===null||ss.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],x=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,R=_;M<R;M+=3){let A=o.getX(M),p=o.getX(M+1),y=o.getX(M+2);s=Wa(this,x,t,n,c,h,f,A,p,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=m,x=b;g<x;g+=3){let v=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=Wa(this,a,t,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],x=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,R=_;M<R;M+=3){let A=M,p=M+1,y=M+2;s=Wa(this,x,t,n,c,h,f,A,p,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=m,x=b;g<x;g+=3){let v=g,_=g+1,M=g+2;s=Wa(this,a,t,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vp(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Va.copy(o),Va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:i}}function Wa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Fa),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let h=Vp(i,t,e,n,Fa,Oa,Ba,Du);if(h){let f=new F;Rr.getBarycoord(Du,Fa,Oa,Ba,f),s&&(i.getVertexAttribute("uv",o,ka),i.getVertexAttribute("uv",l,za),i.getVertexAttribute("uv",c,Ha),h.uv=new vt().addScaledVector(ka,f.x).addScaledVector(za,f.y).addScaledVector(Ha,f.z)),r&&(i.getVertexAttribute("uv1",o,ka),i.getVertexAttribute("uv1",l,za),i.getVertexAttribute("uv1",c,Ha),h.uv1=new vt().addScaledVector(ka,f.x).addScaledVector(za,f.y).addScaledVector(Ha,f.z)),a&&(i.getVertexAttribute("normal",o,Iu),i.getVertexAttribute("normal",l,Pu),i.getVertexAttribute("normal",c,Lu),h.normal=new F().addScaledVector(Iu,f.x).addScaledVector(Pu,f.y).addScaledVector(Lu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Rr.getNormal(Fa,Oa,Ba,u.normal),h.face=u,h.barycoord=f}return h}var Pr=class extends en{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,h=ye,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends On{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new ie,Nu=new ie,Xa=[],Uu=new ei,Wp=new ie,xr=new Se,_r=new Li,Hs=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Uu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),_r.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Nu.multiplyMatrices(n,Cs),xr.matrixWorld=Nu,xr.raycast(t,Xa);for(let a=0,o=Xa.length;a<o;a++){let l=Xa[a];l.instanceId=r,l.object=this,e.push(l)}Xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,qo,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rs=new Li,Xp=new vt(.5,.5),qa=new F,Ni=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],b=r[9],g=r[10],x=r[11],v=r[12],_=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,x-m,R-v).normalize(),s[1].setComponents(c+a,d+h,x+m,R+v).normalize(),s[2].setComponents(c+o,d+f,x+b,R+_).normalize(),s[3].setComponents(c-o,d-f,x-b,R-_).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,x-g,R-M).normalize();else if(s[4].setComponents(c-l,d-u,x-g,R-M).normalize(),e===vn)s[5].setComponents(c+l,d+u,x+g,R+M).normalize();else if(e===Fs)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=Xp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new ie,xo=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends en{constructor(t=[],e=bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends en{constructor(t,e,n=zn,s,r,a,o=ye,l=ye,c,h=Qn,f=1){if(h!==Qn&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends Mi{constructor(t,e=zn,n=bi,s,r,a=ye,o=ye,l,c=Qn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function m(b,g,x,v,_,M,R,A,p,y,E){let S=M/p,C=R/y,L=M/2,P=R/2,U=A/2,k=p+1,q=y+1,O=0,Y=0,W=new F;for(let Q=0;Q<q;Q++){let _t=Q*C-P;for(let bt=0;bt<k;bt++){let kt=bt*S-L;W[b]=kt*v,W[g]=_t*_,W[x]=U,c.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[x]=A>0?1:-1,h.push(W.x,W.y,W.z),f.push(bt/p),f.push(1-Q/y),O+=1}}for(let Q=0;Q<y;Q++)for(let _t=0;_t<p;_t++){let bt=u+_t+k*Q,kt=u+_t+k*(Q+1),K=u+(_t+1)+k*(Q+1),gt=u+(_t+1)+k*Q;l.push(bt,kt,gt),l.push(kt,K,gt),Y+=6}o.addGroup(d,Y,E),d+=Y,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gs=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},as=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,b=[],g=n/2,x=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function v(){let M=new F,R=new F,A=0,p=(e-t)/n;for(let y=0;y<=r;y++){let E=[],S=y/r,C=S*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,U=P*l+o,k=Math.sin(U),q=Math.cos(U);R.x=C*k,R.y=-S*n+g,R.z=C*q,f.push(R.x,R.y,R.z),M.set(k,p,q).normalize(),u.push(M.x,M.y,M.z),d.push(P,1-S),E.push(m++)}b.push(E)}for(let y=0;y<s;y++)for(let E=0;E<r;E++){let S=b[E][y],C=b[E+1][y],L=b[E+1][y+1],P=b[E][y+1];(t>0||E!==0)&&(h.push(S,C,P),A+=3),(e>0||E!==r-1)&&(h.push(C,L,P),A+=3)}c.addGroup(x,A,0),x+=A}function _(M){let R=m,A=new vt,p=new F,y=0,E=M===!0?t:e,S=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let U=L/s*l+o,k=Math.cos(U),q=Math.sin(U);p.x=E*q,p.y=g*S,p.z=E*k,f.push(p.x,p.y,p.z),u.push(0,S,0),A.x=k*.5+.5,A.y=q*.5*S+.5,d.push(A.x,A.y),m++}for(let L=0;L<s;L++){let P=R+L,U=C+L;M===!0?h.push(U,U+1,P):h.push(U+1,U,P),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class i extends as{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new F,M=new F,R=new F;for(let A=0;A<e.length;A+=3)d(e[A+0],_),d(e[A+1],M),d(e[A+2],R),l(_,M,R,v)}function l(v,_,M,R){let A=R+1,p=[];for(let y=0;y<=A;y++){p[y]=[];let E=v.clone().lerp(M,y/A),S=_.clone().lerp(M,y/A),C=A-y;for(let L=0;L<=C;L++)L===0&&y===A?p[y][L]=E:p[y][L]=E.clone().lerp(S,L/C)}for(let y=0;y<A;y++)for(let E=0;E<2*(A-y)-1;E++){let S=Math.floor(E/2);E%2===0?(u(p[y][S+1]),u(p[y+1][S]),u(p[y][S])):(u(p[y][S+1]),u(p[y+1][S+1]),u(p[y+1][S]))}}function c(v){let _=new F;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new F;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=g(v)/2/Math.PI+.5,R=x(v)/Math.PI+.5;a.push(M,1-R)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],M=a[v+2],R=a[v+4],A=Math.max(_,M,R),p=Math.min(_,M,R);A>.9&&p<.1&&(_<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,_){let M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let v=new F,_=new F,M=new F,R=new F,A=new vt,p=new vt,y=new vt;for(let E=0,S=0;E<r.length;E+=9,S+=6){v.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),A.set(a[S+0],a[S+1]),p.set(a[S+2],a[S+3]),y.set(a[S+4],a[S+5]),R.copy(v).add(_).add(M).divideScalar(3);let C=g(R);b(A,S+0,v,C),b(p,S+2,_,C),b(y,S+4,M,C)}}function b(v,_,M,R){R<0&&v.x===1&&(a[_]=v.x-1),M.x===0&&M.z===0&&(a[_]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ie;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yo=class extends Ws{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ou=new F,Bu=new F,Ec=new ph,Ac=new ph,Rc=new ph,vo=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bu.subVectors(s[0],s[1]).add(s[0]),c=Bu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Ec.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,b,g),Ac.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,b,g),Rc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ac.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Rc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ec.calc(l),Ac.calc(l),Rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qp(i,t){let e=1-i;return e*e*t}function Yp(i,t){return 2*(1-i)*i*t}function Zp(i,t){return i*i*t}function vr(i,t,e,n){return qp(i,t)+Yp(i,e)+Zp(i,n)}function $p(i,t){let e=1-i;return e*e*e*t}function Jp(i,t){let e=1-i;return 3*e*e*i*t}function Kp(i,t){return 3*(1-i)*i*i*t}function jp(i,t){return i*i*i*t}function Mr(i,t,e,n,s){return $p(i,t)+Jp(i,e)+Kp(i,n)+jp(i,s)}var Fr=class extends un{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,s.x,r.x,a.x,o.x),Mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends un{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,s.x,r.x,a.x,o.x),Mr(t,s.y,r.y,a.y,o.y),Mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Or=class extends un{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends un{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends un{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends un{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y),vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ku(o,l.x,c.x,h.x,f.x),ku(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:vo,CubicBezierCurve:Fr,CubicBezierCurve3:Mo,EllipseCurve:Ws,LineCurve:Or,LineCurve3:bo,QuadraticBezierCurve:Br,QuadraticBezierCurve3:So,SplineCurve:kr}),wo=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zr=class extends wo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Or(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Br(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Fr(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ws(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xs=class extends zr{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zr().fromJSON(s))}return this}};function Qp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ff(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Hr(r,a,e,o,l,c,0),a}function Ff(i,t,e,n,s){let r;if(s===mm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hu(a/n|0,i[a],i[a+1],r);return r&&qs(r,r.next)&&(Vr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qs(e,e.next)||_e(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&cm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?em(i,n,s,r):tm(i)){t.push(l.i,i.i,c.i),Vr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=nm(os(i),t),Hr(i,t,e,n,s,r,2)):a===2&&im(i,t,e,n,s,r):Hr(os(i),t,e,n,s,r,1);break}}}function tm(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&yr(s,o,r,l,a,c,m.x,m.y)&&_e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function em(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),b=Math.max(o,l,c),g=Math.max(h,f,u),x=Nc(d,m,t,e,n),v=Nc(b,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=x&&M&&M.z<=v;){if(_.x>=d&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&yr(o,h,l,f,c,u,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&yr(o,h,l,f,c,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=d&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&yr(o,h,l,f,c,u,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&yr(o,h,l,f,c,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qs(n,s)&&Bf(n,e,e.next,s)&&Gr(n,s)&&Gr(s,n)&&(t.push(n.i,e.i,s.i),Vr(e),Vr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function im(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fm(a,o)){let l=kf(a,o);a=os(a,a.next),l=os(l,l.next),Hr(a,t,e,n,s,r,0),Hr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(um(c))}s.sort(rm);for(let r=0;r<s.length;r++)e=am(s[r],e);return e}function rm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function am(i,t){let e=om(i,t);if(!e)return t;let n=kf(e,i);return os(n,n.next),os(e,e.next)}function om(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(qs(i,e))return e;do{if(qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Gr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&lm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function lm(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function cm(i,t,e,n){let s=i;do s.z===0&&(s.z=Nc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Nc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function um(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Of(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Of(i,t,e,n,s,r,a,o)}function fm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dm(i,t)&&(Gr(i,t)&&Gr(t,i)&&pm(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||qs(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qs(i,t){return i.x===t.x&&i.y===t.y}function Bf(i,t,e,n){let s=Za(_e(i,t,e)),r=Za(_e(i,t,n)),a=Za(_e(e,n,i)),o=Za(_e(e,n,t));return!!(s!==r&&a!==o||s===0&&Ya(i,e,t)||r===0&&Ya(i,n,t)||a===0&&Ya(e,i,n)||o===0&&Ya(e,t,n))}function Ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Za(i){return i>0?1:i<0?-1:0}function dm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function pm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kf(i,t){let e=Uc(i.i,i.x,i.y),n=Uc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hu(i,t,e,n){let s=Uc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fc=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},Ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gu(t),Vu(n,t);let a=t.length;e.forEach(Gu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vu(n,e[l]);let o=Fc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ls=class i extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],b=[],g=[];for(let x=0;x<h;x++){let v=x*u-a;for(let _=0;_<c;_++){let M=_*f-r;m.push(M,-v,0),b.push(0,0,1),g.push(_/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let _=v+c*x,M=v+c*(x+1),R=v+1+c*(x+1),A=v+1+c*x;d.push(_,M,A),d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(b,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new F,m=new vt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let x=r+g/n*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let b=0;b<s;b++){let g=b*(n+1);for(let x=0;x<n;x++){let v=x+g,_=v,M=v+n+1,R=v+n+2,A=v+1;o.push(_,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wr=class i extends Pe{constructor(t=new Xs([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Ns.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=m.length;g<x;g++){let v=m[g];Ns.isClockWise(v)===!0&&(m[g]=v.reverse())}let b=Ns.triangulateShape(d,m);for(let g=0,x=m.length;g<x;g++){let v=m[g];d=d.concat(v)}for(let g=0,x=d.length;g<x;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,x=b.length;g<x;g++){let v=b[g],_=v[0]+f,M=v[1]+f,R=v[2]+f;n.push(_,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function gm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var kn=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],m=[],b=[],g=[];for(let x=0;x<=n;x++){let v=[],_=x/n,M=a+_*o,R=t*Math.cos(M),A=Math.sqrt(t*t-R*R),p=0;x===0&&a===0?p=.5/e:x===n&&l===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let E=y/e,S=s+E*r;f.x=-A*Math.cos(S),f.y=R,f.z=A*Math.sin(S),m.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),g.push(E+p,1-_),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let _=h[x][v+1],M=h[x][v],R=h[x+1][v],A=h[x+1][v+1];(x!==0||a>0)&&d.push(_,M,A),(x!==n-1||l<Math.PI)&&d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(b,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xr=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,m=new F;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let x=0;x<=s;x++){let v=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let x=(s+1)*b+g-1,v=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,M=(s+1)*b+g;l.push(x,v,M),l.push(v,_,M)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wu(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var zf={clone:ds,merge:qe},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},To=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bi=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=t,o=2*e-n;break;case Dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,l=2*n-e;break;case Dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),b=m*m,g=b*m,x=-u*g+2*u*b-u*m,v=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,_=(-1-d)*g+(1.5+d)*b+.5*m,M=d*g-d*b;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+v*a[c+R]+_*a[l+R]+M*a[f+R];return r}},Co=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Io=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Po=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),b=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let b=a[c+m],g=a[l+m],x=d*u+m*2,v=f[x],_=f[x+1],M=t*u+m*2,R=h[M],A=h[M+1],p=Mm(n,e,v,R,s);r[m]=Hf(p,b,_,A,g)}return r}};function Hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&bp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let b=e[f+m];if(b!==e[u+m]||b!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=ho;var zi=class extends fn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=br;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="color";var Do=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="number";var No=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends fn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=br;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new Fo,Oo=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ys=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cc=new ie,Yu=new F,Zu=new F,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new F,Ka=new Ke,$n=new F,Zr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Ka,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ja,Ka,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,$u=new vt,Ju=new vt,Xe=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Ju),e.subVectors(Ju,$u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $r=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oc=class extends Bo{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Oc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ps=-90,Ls=1,$s=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ko=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",bm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Sm="[^"+gh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Tm=/(WCOD+)?/.source.replace("WCOD",Sm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Rm=new RegExp("^"+wm+Tm+Em+Am+"$"),Cm=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],Bc=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(t){let e=Rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(e.objectIndex)||ja.includes(s)||ja.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Bc;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var Sh=class Sh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sh.prototype.isMatrix2=!0;var kc=Sh;function _h(i,t,e,n){let s=Im(n);switch(e){case rh:return i*t;case qo:return i*t/s.components*s.byteLength;case Yo:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Zo:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case ia:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(i){switch(i){case sn:case eh:return{byteLength:1,components:1};case js:case nh:case Hn:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case zn:case Vo:case dn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let b=u[d],g=u[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,b=u.length;m<b;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ANISOTROPY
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ax=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:km,aomap_pars_fragment:zm,batching_pars_vertex:Hm,batching_vertex:Gm,begin_vertex:Vm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:t0,color_vertex:e0,common:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:a0,emissivemap_pars_fragment:o0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:w0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:_0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:v0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:b0,lights_pars_begin:S0,lights_toon_fragment:T0,lights_toon_pars_fragment:E0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:I0,lights_fragment_begin:P0,lights_fragment_maps:L0,lights_fragment_end:D0,lightprobes_pars_fragment:N0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:k0,map_pars_fragment:z0,map_particle_fragment:H0,map_particle_pars_fragment:G0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:Z0,morphtarget_vertex:$0,normal_fragment_begin:J0,normal_fragment_maps:K0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:vg,skinnormal_vertex:Mg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Eg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Ig,worldpos_vertex:Pg,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:kg,distance_vert:zg,distance_frag:Hg,equirect_vert:Gg,equirect_frag:Vg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:$g,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ax,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},oa=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:cs});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Je),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Se(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(i,t,e){return new oa(i,{minFilter:us,generateMipmaps:t,type:Hn,colorSpace:Sr,depthBuffer:e})}function er(i,t,e){return new ni({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ke,blending:cs,depthTest:!1,depthWrite:!1})}function Vf(i){return er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(i){return er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fx=256,Xf=256,dx=512,Eh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),fx),o=Math.min(2*a,Xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pl(a,!1,!1),n.texture.minFilter=Je);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=px());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bi||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),Xf),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function px(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},oi={basic:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:qe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:qe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:qe([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:qe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:qe([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:qe([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:qe([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:qe([mt.lights,mt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};oi.physical={uniforms:qe([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Rl={r:0,b:0,g:0},mx=new ie,ud=new Bt;ud.set(-1,0,0,0,1,0,0,0,1);function gx(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function b(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let p=A.mapping;(p===bi||p===Vi||p===Kr||p===jr)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=t.get(A)}return A}function g(R){let A=R.background,p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));let y=R.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==y){let E=A.image;if(!(E&&(A.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new Eh(i)),p.renderTarget=m.fromTexture(A,y,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function x(R){let A=!1,p=b(R);p===null?_(a,o):p&&p.isColor&&(_(p,1),A=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,A){let p=b(A);p&&p.isCubeTexture?(c===void 0&&(c=new Se(new Ui(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ds(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=te.getTransfer(p.colorSpace)!==re,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Se(new Fi(2,2),new ni({name:"BackgroundMaterial",uniforms:ds(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=te.getTransfer(p.colorSpace)!==re,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function _(R,A){R.getRGB(Rl,mh(i)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,_(a,o)},render:x,addToRenderList:v,dispose:M}}function xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,L,P,U,k){let q=!1,O=f(C,U,P,L);r!==O&&(r=O,c(r.object)),q=d(C,U,P,k),q&&m(C,U,P,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(C,L,P,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,P,U){let k=U.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let O=C.isInstancedMesh===!0?C.id:0,Y=q[O];Y===void 0&&(Y={},q[O]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let Q=W[k];return Q===void 0&&(Q=u(l()),W[k]=Q),Q}function u(C){let L=[],P=[],U=[];for(let k=0;k<e;k++)L[k]=0,P[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,L,P,U){let k=r.attributes,q=L.attributes,O=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let _t=k[W],bt=q[W];if(bt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor)),_t===void 0||_t.attribute!==bt||bt&&_t.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function m(C,L,P,U){let k={},q=L.attributes,O=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let _t=q[W];_t===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor));let bt={};bt.attribute=_t,_t&&_t.data&&(bt.data=_t.data),k[W]=bt,O++}r.attributes=k,r.attributesNum=O,r.index=U}function b(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function g(C){x(C,0)}function x(C,L){let P=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;P[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),k[C]!==L&&(i.vertexAttribDivisor(C,L),k[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function _(C,L,P,U,k,q,O){O===!0?i.vertexAttribIPointer(C,L,P,k,q):i.vertexAttribPointer(C,L,P,U,k,q)}function M(C,L,P,U){b();let k=U.attributes,q=P.getAttributes(),O=L.defaultAttributeValues;for(let Y in q){let W=q[Y];if(W.location>=0){let Q=k[Y];if(Q===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let _t=Q.normalized,bt=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;let K=kt.buffer,gt=kt.type,wt=kt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===Vo;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ee=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)x(W.location+Pt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Pt=0;Pt<W.locationSize;Pt++)_(W.location+Pt,bt/W.locationSize,gt,_t,Gt*wt,(Ee+bt/W.locationSize*Pt)*wt,It)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)x(W.location+xt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<W.locationSize;xt++)_(W.location+xt,bt/W.locationSize,gt,_t,bt*wt,bt/W.locationSize*xt*wt,It)}}else if(O!==void 0){let _t=O[Y];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(W.location,_t);break;case 3:i.vertexAttrib3fv(W.location,_t);break;case 4:i.vertexAttrib4fv(W.location,_t);break;default:i.vertexAttrib1fv(W.location,_t)}}}}v()}function R(){E();for(let C in n){let L=n[C];for(let P in L){let U=L[P];for(let k in U){let q=U[k];for(let O in q)h(q[O].object),delete q[O];delete U[k]}}delete n[C]}}function A(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let U=L[P];for(let k in U){let q=U[k];for(let O in q)h(q[O].object),delete q[O];delete U[k]}}delete n[C.id]}function p(C){for(let L in n){let P=n[L];for(let U in P){let k=P[U];if(k[C.id]===void 0)continue;let q=k[C.id];for(let O in q)h(q[O].object),delete q[O];delete k[C.id]}}}function y(C){for(let L in n){let P=n[L],U=C.isInstancedMesh===!0?C.id:0,k=P[U];if(k!==void 0){for(let q in k){let O=k[q];for(let Y in O)h(O[Y].object),delete O[Y];delete k[q]}delete P[U],Object.keys(P).length===0&&delete n[L]}}}function E(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function _x(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Gn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==sn&&p!==dn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:R,samples:A}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,M=x.clippingState||null;l.value=M,M=h(m,u,_,d);for(let R=0;R!==_;++R)M[R]=e[R];x.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let x=d+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let _=0,M=d;_!==b;++_,M+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var qf=256,Mx=3,bx=20,fd=256,dd=16,Sx=3,wx=new F,Tx=new Ht,Ll=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Tx));let g=new $s(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,Al(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===Vi?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pl(t,!1,!1),n=Math.log2(t)-Mx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=Ax());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ex(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ax(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function Rx(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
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
	`)}function Cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Kr||d===jr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new oa(m.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Kr||d===jr,b=d===bi||d===Vi;if(m||b){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ll(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Ll(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Kr?u.mapping=bi:d===jr&&(u.mapping=Vi),u}function l(u){let d=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ix(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function f(m){let b=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=b!==null?b.count:g.count-1,_=g.count>=65535?Ir:Cr,M=new _(Math.ceil(v/3)*6,1),R=M.array;if(b!==null){let p=b.array;x=b.version;for(let y=0,E=0;y<v;y+=3){let S=p[y+0],C=p[y+1],L=p[y+2];R[E++]=S,R[E++]=C,R[E++]=C,R[E++]=L,R[E++]=L,R[E++]=S}}else{x=g.version;for(let p=0,y=0;p<v;p+=3){let E=p+0,S=p+1,C=p+2;R[y++]=E,R[y++]=S,R[y++]=S,R[y++]=C,R[y++]=C,R[y++]=E}}M.version=x;let A=r.get(m);A&&t.remove(A),r.set(m,M)}function u(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Lx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let g=0;g<d;g++)b+=u[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nx(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let E=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),b===!0&&(_=3);let M=o.attributes.position.count*_,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*f),p=new Er(A,M,R,f);p.type=dn,p.needsUpdate=!0;let y=_*4;for(let S=0;S<f;S++){let C=g[S],L=x[S],P=v[S],U=M*R*4*S;for(let k=0;k<C.count;k++){let q=k*y;d===!0&&(s.fromBufferAttribute(C,k),A[U+q+0]=s.x,A[U+q+1]=s.y,A[U+q+2]=s.z,A[U+q+3]=0),m===!0&&(s.fromBufferAttribute(L,k),A[U+q+4]=s.x,A[U+q+5]=s.y,A[U+q+6]=s.z,A[U+q+7]=0),b===!0&&(s.fromBufferAttribute(P,k),A[U+q+8]=s.x,A[U+q+9]=s.y,A[U+q+10]=s.z,A[U+q+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new vt(M,R)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ux(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fx={[qc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Kc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function Ox(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pe;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let f=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,f),d=new $r(-1,1,1,-1,0,1),m=null,b=null,g=!1,x,v=null,_=[],M=!1,R=performance.now();this.setSize=function(A,p){a.setSize(A,p),o!==null&&o.setSize(A,p),l!==null&&l.setSize(A,p);for(let y=0;y<_.length;y++){let E=_[y];E.setSize&&E.setSize(A,p)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;let p=a.width,y=a.height;_.length>0&&o===null&&(o=new hn(p,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(p,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(S=>S.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Mi(p,y),r===!0&&(c.format=ri,c.type=fs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let S=0;S<_.length;S++){let C=_[S];C.setSize&&C.setSize(p,y),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,p){if(g||A.toneMapping===si&&_.length===0)return!1;if(v=p,p!==null){let y=p.width,E=p.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return M===!1&&A.setRenderTarget(a),x=A.toneMapping,A.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=x,g=!0;let p=performance.now(),y=(p-R)/1e3;R=p;let E=a,S=o;for(let C=0;C<_.length;C++){let L=_[C];L.enabled!==!1&&(L.render(A,S,E,y),L.needsSwap!==!1&&(E=S,S=S===o?l:o))}if(m!==A.outputColorSpace||b!==A.toneMapping){m=A.outputColorSpace,b=A.toneMapping,f.defines={},te.getTransfer(m)===re&&(f.defines.SRGB_TRANSFER="");let C=Fx[b];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(v),A.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var pd=new en,md=new Mi(1,1),gd=new Nr(1),xd=new Er,_d=new mo,yd=new Dr,Yf=[],Zf=[],$f=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),De(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),De(e,n)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),De(e,n)}}function Xx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(md):r=pd,e.setTexture2D(t||r,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_d,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(gd):r=yd,e.setTextureCube(t||r,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function i_(i){switch(i){case 5126:return Bx;case 35664:return kx;case 35665:return zx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Jx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(i,t){i.uniform1fv(this.addr,t)}function r_(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function a_(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c_(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function p_(i,t){i.uniform4iv(this.addr,t)}function m_(i,t){i.uniform1uiv(this.addr,t)}function g_(i,t){i.uniform2uiv(this.addr,t)}function x_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function y_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(md):a=pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_d,r[a])}function M_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(gd):a=yd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function b_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xd,r[a])}function S_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function jf(i,t){i.seq.push(t),i.map[t.id]=t}function w_(i,t,e){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),a=wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(e,c===void 0?new Ah(o,i,t):new Rh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ch(o),jf(e,f)),e=f}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T_=37297,E_=0;function A_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var td=new Bt;function R_(i){te._getMatrix(td,te.workingColorSpace,i);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(t),o)}else return r}function C_(i,t){let e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[qc]:"Linear",[Yc]:"Reinhard",[Zc]:"Cineon",[$c]:"ACESFilmic",[Kc]:"AgX",[jc]:"Neutral",[Jc]:"Custom"};function P_(i,t){let e=I_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new F;function L_(){te.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function aa(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(F_,O_)}function O_(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(B_,k_)}function k_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var z_={[Jr]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function H_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[Vi]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function X_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function q_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=H_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(e),f=X_(e),u=D_(e),d=N_(r),m=s.createProgram(),b,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),g.length>0&&(g+=`
`)):(b=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),g=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Yt.tonemapping_pars_fragment:"",e.toneMapping!==si?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),a=Ih(a),a=nd(a,e),a=id(a,e),o=Ih(o),o=nd(o,e),o=id(o,e),a=sd(a),o=sd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+b+a,_=x+g+o,M=Qf(s,s.VERTEX_SHADER,v),R=Qf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(R)||"",U=C.trim(),k=L.trim(),q=P.trim(),O=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let W=ed(s,M,"vertex"),Q=ed(s,R,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?Ut("WebGLProgram: Program Info Log:",U):(k===""||q==="")&&(Y=!1);Y&&(S.diagnostics={runnable:O,programLog:U,vertexShader:{log:k,prefix:b},fragmentShader:{log:q,prefix:g}})}s.deleteShader(M),s.deleteShader(R),p=new tr(s,m),y=U_(s,m)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,T_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var Y_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function Z_(i){return i===Wi||i===ia||i===sa}function $_(i,t,e,n,s,r){let a=new Ar,o=new Ph,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,E,S,C,L){let P=S.fog,U=C.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||k,q),Y=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ut("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_t=Q!==void 0?Q.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let kt,K,gt,wt;if(Y){let pt=oi[Y];kt=pt.vertexShader,K=pt.fragmentShader}else{kt=p.vertexShader,K=p.fragmentShader;let pt=o.getVertexShaderStage(p),Xt=o.getFragmentShaderStage(p);o.update(p,pt,Xt),gt=pt.id,wt=Xt.id}let It=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Gt=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,Pt=!!p.map,ae=!!p.matcap,de=!!O,jt=de&&O.isPMREMTexture===!0,Oe=!!p.aoMap,Me=!!p.lightMap,mn=!!p.bumpMap&&p.wireframe===!1,pe=!!p.normalMap,Cn=!!p.displacementMap,Be=!!p.emissiveMap,an=!!p.metalnessMap,gn=!!p.roughnessMap,xn=p.anisotropy>0,B=p.clearcoat>0,_n=p.diffuseRoughness>0,me=p.dispersion>0,ge=p.retroreflectivity>0,lt=p.iridescence>0,Ce=p.sheen>0,Lt=p.transmission>0,zt=xn&&!!p.anisotropyMap,I=B&&!!p.clearcoatMap,w=B&&!!p.clearcoatNormalMap,z=B&&!!p.clearcoatRoughnessMap,tt=_n&&!!p.diffuseRoughnessMap,j=lt&&!!p.iridescenceMap,at=lt&&!!p.iridescenceThicknessMap,ct=Ce&&!!p.sheenColorMap,$=Ce&&!!p.sheenRoughnessMap,J=!!p.specularMap,ot=!!p.specularColorMap,St=!!p.specularIntensityMap,D=Lt&&!!p.transmissionMap,Z=Lt&&!!p.thicknessMap,et=!!p.gradientMap,st=!!p.alphaMap,ft=p.alphaTest>0,dt=!!p.alphaHash,Dt=!!p.extensions,nt=si;p.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Wt=jt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Rt={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:kt,fragmentShader:K,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&C.instanceColor!==null,instancingMorph:Gt&&C.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pt,matcap:ae,envMap:de,envMapMode:de&&O.mapping,envMapPMREM:jt,envMapMaxLod:jt?Wt.length-1:null,envMapSize:jt?Wt[0].width:null,aoMap:Oe,lightMap:Me,bumpMap:mn,normalMap:pe,displacementMap:Cn,emissiveMap:Be,normalMapObjectSpace:pe&&p.normalMapType===Sf,normalMapTangentSpace:pe&&p.normalMapType===El,packedNormalMap:pe&&p.normalMapType===El&&Z_(p.normalMap.format),metalnessMap:an,roughnessMap:gn,anisotropy:xn,anisotropyMap:zt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:_n,diffuseRoughnessMap:tt,dispersion:me,retroreflection:ge,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Ce,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:J,specularColorMap:ot,specularIntensityMap:St,transmission:Lt,transmissionMap:D,thicknessMap:Z,gradientMap:et,opaque:p.transparent===!1&&p.blending===Ks&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:dt,combine:p.combine,mapUv:Pt&&d(p.map.channel),aoMapUv:Oe&&d(p.aoMap.channel),lightMapUv:Me&&d(p.lightMap.channel),bumpMapUv:mn&&d(p.bumpMap.channel),normalMapUv:pe&&d(p.normalMap.channel),displacementMapUv:Cn&&d(p.displacementMap.channel),emissiveMapUv:Be&&d(p.emissiveMap.channel),metalnessMapUv:an&&d(p.metalnessMap.channel),roughnessMapUv:gn&&d(p.roughnessMap.channel),anisotropyMapUv:zt&&d(p.anisotropyMap.channel),clearcoatMapUv:I&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(p.sheenRoughnessMap.channel),specularMapUv:J&&d(p.specularMap.channel),specularColorMapUv:ot&&d(p.specularColorMap.channel),specularIntensityMapUv:St&&d(p.specularIntensityMap.channel),transmissionMapUv:D&&d(p.transmissionMap.channel),thicknessMapUv:Z&&d(p.thicknessMap.channel),alphaMapUv:st&&d(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pe||xn),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Pt||st),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&p.map.isVideoTexture===!0&&te.getTransfer(p.map.colorSpace)===re,decodeVideoTextureEmissive:Be&&p.emissiveMap.isVideoTexture===!0&&te.getTransfer(p.emissiveMap.colorSpace)===re,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ii,flipSided:p.side===ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Dt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&p.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function b(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)y.push(E),y.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(g(y,p),x(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function x(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let y=u[p.type],E;if(y){let S=oi[y];E=zf.clone(S.uniforms)}else E=p.uniforms;return E}function _(p,y){let E=h.get(y);return E!==void 0?++E.usedTimes:(E=new q_(i,y,p,s),c.push(E),h.set(y,E)),E}function M(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function J_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,b,g,x){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:x},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=g,v.group=x),t++,v}function l(u,d,m,b,g,x,v){v.reversedDepth===!0&&(g=-g);let _=o(u,d,m,b,g,x);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):e.push(_)}function c(u,d,m,b,g,x){let v=o(u,d,m,b,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||K_),n.length>1&&n.sort(d||ad),s.length>1&&s.sort(d||ad)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function j_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ht};break;case"SpotLight":e={position:new F,direction:new F,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function t1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e1=0;function n1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i1(i){let t=new Q_,e=t1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ie,a=new ie;function o(c){let h=0,f=0,u=0,d=0,m=0,b=0,g=0,x=0,v=0,_=0,M=0,R=0,A=0,p=0,y=0,E=0;c.sort(n1);for(let C=0,L=c.length;C<L;C++){let P=c[C],U=P.color,k=P.intensity,q=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Wi?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=O;let _t=W.getViewportCount();for(let bt=0;bt<_t;bt++)n.sunShadowMatrix[b+bt]=W.getMatrix(bt),n.sunShadowCascade[b+bt]=W._cascadeData[bt];b+=_t,m++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=P.shadow.matrix,R++}n.directional[g]=Y,g++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(U).multiplyScalar(k),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;let W=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=O,p++}v++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(U).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=Y,_++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=P.shadow.matrix,A++}n.point[x]=Y,x++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[M]=Y,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.sunLength!==d||S.directionalLength!==g||S.pointLength!==x||S.spotLength!==v||S.rectAreaLength!==_||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==R||S.numPointShadows!==A||S.numSpotShadows!==p||S.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,S.sunLength=d,S.directionalLength=g,S.pointLength=x,S.spotLength=v,S.rectAreaLength=_,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=R,S.numPointShadows=A,S.numSpotShadows=p,S.numSpotMaps=y,n.version=e1++)}function l(c,h){let f=0,u=0,d=0,m=0,b=0,g=0,x=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),u++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let R=n.rectArea[b];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function ld(i){let t=new i1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ld(i),t.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`,o1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],l1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],cd=new ie,ra=new F,Th=new F;function c1(i,t,e){let n=new Ni,s=new vt,r=new vt,a=new ce,o=new Eo,l=new Ao,c={},h=e.maxTextureSize,f={[Gi]:ke,[ke]:Gi,[ii]:ii},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:r1,fragmentShader:a1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Se(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let x=this.type;this.render=function(A,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Qu&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let E=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=x!==this.type;P&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=A.length;U<k;U++){let q=A[U],O=q.shadow;if(O===void 0){Ut("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Js){if(q.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new hn(s.x,s.y,{format:Wi,type:Hn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Mi(s.x,s.y,dn),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=Qn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ye,O.map.depthTexture.magFilter=ye}else q.isPointLight?(O.map=new oa(s.x),O.map.depthTexture=new Nr(s.x,zn)):(O.map=new hn(s.x,s.y),O.map.depthTexture=new Mi(s.x,s.y,zn)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=Qn,this.type===Jr?(O.map.depthTexture.compareFunction=W?lh:oh,O.map.depthTexture.minFilter=Je,O.map.depthTexture.magFilter=Je):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ye,O.map.depthTexture.magFilter=ye);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,y);let _t=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let bt=0;bt<Q;bt++){let kt=O.getCamera(bt);if(q.isPointLight){let K=O.camera,gt=O.matrix,wt=q.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),ra.setFromMatrixPosition(q.matrixWorld),K.position.copy(ra),Th.copy(K.position),Th.add(o1[bt]),K.up.copy(l1[bt]),K.lookAt(Th),K.updateMatrixWorld(),gt.makeTranslation(-ra.x,-ra.y,-ra.z),cd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(cd,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(bt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}n=O.getFrustum(bt),M(p,y,kt,q,_t,this.type)}O.isPointLightShadow!==!0&&this.type===Js&&v(O,y),O.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(E,S,C)};function v(A,p){let y=t.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:Wi,type:Hn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,y,u,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,y,d,b,null)}function _(A,p,y,E){let S=null,C=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=y.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=S.uuid,P=p.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let k=U[P];k===void 0&&(k=S.clone(),U[P]=k,p.addEventListener("dispose",R)),S=k}if(S.visible=p.visible,S.wireframe=p.wireframe,E===Js?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:f[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=y}return S}function M(A,p,y,E,S,C){if(A.visible===!1)return;if(A.layers.test(S)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===Js)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let U=t.update(A),k=A.material;if(Array.isArray(k)){let q=U.groups;for(let O=0,Y=q.length;O<Y;O++){let W=q[O],Q=k[W.materialIndex];if(Q&&Q.visible){let _t=_(A,Q,E,C);A.onBeforeShadow(i,A,p,y,U,_t,W),i.renderBufferDirect(y,null,U,_t,A,W),A.onAfterShadow(i,A,p,y,U,_t,W)}}}else if(k.visible){let q=_(A,k,E,C);A.onBeforeShadow(i,A,p,y,U,q,null),i.renderBufferDirect(y,null,U,q,A,null),A.onAfterShadow(i,A,p,y,U,q,null)}}let P=A.children;for(let U=0,k=P.length;U<k;U++)M(P[U],p,y,E,S,C)}function R(A){A.target.removeEventListener("dispose",R);for(let y in c){let E=c[y],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function h1(i,t){function e(){let D=!1,Z=new ce,et=null,st=new ce(0,0,0,0);return{setMask:function(ft){et!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){D=ft},setClear:function(ft,dt,Dt,nt,Wt){Wt===!0&&(ft*=nt,dt*=nt,Dt*=nt),Z.set(ft,dt,Dt,nt),st.equals(Z)===!1&&(i.clearColor(ft,dt,Dt,nt),st.copy(Z))},reset:function(){D=!1,et=null,st.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,et=null,st=null,ft=null;return{setReversed:function(dt){if(Z!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Z=dt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(dt){dt?xt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(dt){et!==dt&&!D&&(i.depthMask(dt),et=dt)},setFunc:function(dt){if(Z&&(dt=Nf[dt]),st!==dt){switch(dt){case eo:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ft!==dt&&(ft=dt,Z&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,et=null,st=null,ft=null,Z=!1}}}function s(){let D=!1,Z=null,et=null,st=null,ft=null,dt=null,Dt=null,nt=null,Wt=null;return{setTest:function(Rt){D||(Rt?xt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!D&&(i.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,pt,Xt){(et!==Rt||st!==pt||ft!==Xt)&&(i.stencilFunc(Rt,pt,Xt),et=Rt,st=pt,ft=Xt)},setOp:function(Rt,pt,Xt){(dt!==Rt||Dt!==pt||nt!==Xt)&&(i.stencilOp(Rt,pt,Xt),dt=Rt,Dt=pt,nt=Xt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){Wt!==Rt&&(i.clearStencil(Rt),Wt=Rt)},reset:function(){D=!1,Z=null,et=null,st=null,ft=null,dt=null,Dt=null,nt=null,Wt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],b=null,g=!1,x=null,v=null,_=null,M=null,R=null,A=null,p=null,y=new Ht(0,0,0),E=0,S=!1,C=null,L=null,P=null,U=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Y>=2);let Q=null,_t={},bt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),K=new ce().fromArray(bt),gt=new ce().fromArray(kt);function wt(D,Z,et,st){let ft=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<et;Dt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Z+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return dt}let It={};It[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Us),pe(!1),Cn(zc),xt(i.CULL_FACE),Me(cs);function xt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Gt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ee(D,Z){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[D]===Z?!1:(i.bindFramebuffer(D,Z),u[D]=Z,!0)}function Pt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function ae(D,Z){let et=m,st=!1;if(D){et=d.get(Z),et===void 0&&(et=[],d.set(Z,et));let ft=D.textures;if(et.length!==ft.length||et[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Dt=ft.length;dt<Dt;dt++)et[dt]=i.COLOR_ATTACHMENT0+dt;et.length=ft.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function de(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let jt={[hs]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};jt[sf]=i.MIN,jt[rf]=i.MAX;let Oe={[af]:i.ZERO,[of]:i.ONE,[lf]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(D,Z,et,st,ft,dt,Dt,nt,Wt,Rt){if(D===cs){g===!0&&(Gt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),D!==tf){if(D!==x||Rt!==S){if((v!==hs||R!==hs)&&(i.blendEquation(i.FUNC_ADD),v=hs,R=hs),Rt)switch(D){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",D);break}_=null,M=null,A=null,p=null,y.set(0,0,0),E=0,x=D,S=Rt}return}ft=ft||Z,dt=dt||et,Dt=Dt||st,(Z!==v||ft!==R)&&(i.blendEquationSeparate(jt[Z],jt[ft]),v=Z,R=ft),(et!==_||st!==M||dt!==A||Dt!==p)&&(i.blendFuncSeparate(Oe[et],Oe[st],Oe[dt],Oe[Dt]),_=et,M=st,A=dt,p=Dt),(nt.equals(y)===!1||Wt!==E)&&(i.blendColor(nt.r,nt.g,nt.b,Wt),y.copy(nt),E=Wt),x=D,S=!1}function mn(D,Z){D.side===ii?Gt(i.CULL_FACE):xt(i.CULL_FACE);let et=D.side===ke;Z&&(et=!et),pe(et),D.blending===Ks&&D.transparent===!1?Me(cs):Me(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),an(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function Cn(D){D!==Ku?(xt(i.CULL_FACE),D!==L&&(D===zc?i.cullFace(i.BACK):D===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),L=D}function Be(D){D!==P&&(O&&i.lineWidth(D),P=D)}function an(D,Z,et){D?(xt(i.POLYGON_OFFSET_FILL),(U!==Z||k!==et)&&(U=Z,k=et,a.getReversed()&&(Z=-Z,et=-et),i.polygonOffset(Z,et))):Gt(i.POLYGON_OFFSET_FILL)}function gn(D){D?xt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function xn(D){D===void 0&&(D=i.TEXTURE0+q-1),Q!==D&&(i.activeTexture(D),Q=D)}function B(D,Z,et){et===void 0&&(Q===null?et=i.TEXTURE0+q-1:et=Q);let st=_t[et];st===void 0&&(st={type:void 0,texture:void 0},_t[et]=st),(st.type!==D||st.texture!==Z)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(D,Z||It[D]),st.type=D,st.texture=Z)}function _n(){let D=_t[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function lt(){try{i.texSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function z(){try{i.texImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function tt(){try{i.texImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function at(D,Z){f[D]!==Z&&(i.pixelStorei(D,Z),f[D]=Z)}function ct(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function $(D){gt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function J(D,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let st=et.get(D);st===void 0&&(st=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,st,st),et.set(D,st))}function ot(D,Z,et){let ft=c.get(Z).get(D);l[ft]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,et),l[ft]=et)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,_t={},u={},l={},d=new WeakMap,m=[],b=null,g=!1,x=null,v=null,_=null,M=null,R=null,A=null,p=null,y=new Ht(0,0,0),E=0,S=!1,C=null,L=null,P=null,U=null,k=null,K.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Ee,getBoundFramebuffer:Pt,drawBuffers:ae,useProgram:de,setBlending:Me,setMaterial:mn,setFlipSided:pe,setCullFace:Cn,setLineWidth:Be,setPolygonOffset:an,setScissorTest:gn,activeTexture:xn,bindTexture:B,unbindTexture:_n,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:z,texImage3D:tt,pixelStorei:at,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:I,texStorage3D:w,texSubImage2D:lt,texSubImage3D:Ce,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:ct,viewport:$,reset:St}}function u1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,b=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,w){return g?new OffscreenCanvas(I,w):Tr("canvas")}function v(I,w,z){let tt=1,j=zt(I);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let at=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);u===void 0&&(u=x(at,ct));let $=w?x(at,ct):u;return $.width=at,$.height=ct,$.getContext("2d").drawImage(I,0,0,at,ct),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ct+")."),$}else return"data"in I&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function _(I){return I.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,w,z,tt,j,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),z===i.SHORT&&ct&&($=ct.R16_SNORM_EXT)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),w===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),z===i.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),z===i.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let J=at?wr:te.getTransfer(j);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=J===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),z===i.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function p(I,w){let z;return I?w===null||w===zn||w===fs?z=i.DEPTH24_STENCIL8:w===dn?z=i.DEPTH32F_STENCIL8:w===js&&(z=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zn||w===fs?z=i.DEPTH_COMPONENT24:w===dn?z=i.DEPTH_COMPONENT32F:w===js&&(z=i.DEPTH_COMPONENT16),z}function y(I,w){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==ye&&I.minFilter!==Je?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=new WeakRef(I);n.get(I).__ref=w,m.add(w),b.register(I,w,w)}function S(I){let w=n.get(I).__ref;w!==void 0&&(m.delete(w),b.unregister(w))}function C(I){P(I.target)}function L(I){U(I.target)}function P(I){I.removeEventListener("dispose",C),S(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function U(I){I.removeEventListener("dispose",L),S(I),Y(I)}function k(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):P(w))}m.clear(),f.clear()}function q(I){let w=n.get(I);if(w.__webglInit===void 0)return;let z=I.source,tt=d.get(z);if(tt){let j=tt[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(I),Object.keys(tt).length===0&&d.delete(z)}n.remove(I)}function O(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let z=I.source,tt=d.get(z);delete tt[w.__cacheKey],a.memory.textures--}function Y(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&P(z),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let at=0;at<w.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(w.__webglFramebuffer[j][at]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=I.textures;for(let j=0,at=tt.length;j<at;j++){let ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(I)}let W=0;function Q(){W=0}function _t(){return W}function bt(I){W=I}function kt(){let I=W;return I>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function K(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function gt(I,w){let z=n.get(I);if(I.isVideoTexture&&Ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let tt=I.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,I,w);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function wt(I,w){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Me(z,I,w);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function It(I,w){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Me(z,I,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function xt(I,w){let z=n.get(I);if(I.version>0&&z.__version!==I.version){mn(z,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let Gt={[lo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Ee={[ye]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[th]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},Pt={[Tf]:i.NEVER,[ch]:i.ALWAYS,[Ef]:i.LESS,[oh]:i.LEQUAL,[Af]:i.EQUAL,[lh]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function ae(I,w){let z=w.magFilter,tt=w.minFilter;if(w.type===dn&&w.format!==Qn&&w.format!==ri&&t.has("OES_texture_float_linear")===!1&&((z!==ye||tt!==ye&&tt!==Go)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ye,tt=tt!==ye&&tt!==Je&&w.mipmaps.length>0?Go:ye),i.texParameteri(I,i.TEXTURE_WRAP_S,Gt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Gt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Gt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ee[z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ee[tt]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ye||w.minFilter!==th&&w.minFilter!==us||w.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function de(I,w){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),E(w));let tt=w.source,j=d.get(tt);j===void 0&&(j={},d.set(tt,j));let at=K(w);if(at!==I.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[at].usedTimes++;let ct=j[I.__cacheKey];ct!==void 0&&(j[I.__cacheKey].usedTimes--,ct.usedTimes===0&&O(w)),I.__cacheKey=at,I.__webglTexture=j[at].texture}return z}function jt(I,w,z){return Math.floor(Math.floor(I/z)/w)}function Oe(I,w,z,tt){let at=I.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,tt,w.data);else{at.sort((St,D)=>St.start-D.start);let ct=0;for(let St=1;St<at.length;St++){let D=at[ct],Z=at[St],et=D.start+D.count,st=jt(Z.start,w.width,4),ft=jt(D.start,w.width,4);Z.start<=et+1&&st===ft&&jt(Z.start+Z.count-1,w.width,4)===st?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++ct,at[ct]=Z)}at.length=ct+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let St=0,D=at.length;St<D;St++){let Z=at[St],et=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),ft=et%w.width,dt=Math.floor(et/w.width),Dt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,ft,dt,Dt,nt,z,tt,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Me(I,w,z){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let j=de(I,w),at=w.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+z);let ct=n.get(at);if(at.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=te.getPrimaries(te.workingColorSpace),Wt=w.colorSpace===Si?null:te.getPrimaries(w.colorSpace),Rt=w.colorSpace===Si||nt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=v(w.image,!1,s.maxTextureSize);J=Lt(w,J);let ot=r.convert(w.format,w.colorSpace),St=r.convert(w.type),D=A(w.internalFormat,ot,St,w.normalized,w.colorSpace,w.isVideoTexture);ae(tt,w);let Z,et=w.mipmaps,st=w.isVideoTexture!==!0,ft=ct.__version===void 0||j===!0,dt=at.dataReady,Dt=y(w,J);if(w.isDepthTexture)D=p(w.format===ri,w.type),ft&&(st?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ot,St,null));else if(w.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(i.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)Z=et[nt],st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,ot,St,Z.data):e.texImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,ot,St,Z.data);w.generateMipmaps=!1}else st?(ft&&e.texStorage2D(i.TEXTURE_2D,Dt,D,J.width,J.height),dt&&Oe(w,J,ot,St)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ot,St,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,D,et[0].width,et[0].height,J.depth);for(let nt=0,Wt=et.length;nt<Wt;nt++)if(Z=et[nt],w.format!==Gn)if(ot!==null)if(st){if(dt)if(w.layerUpdates.size>0){let Rt=_h(Z.width,Z.height,w.format,w.type);for(let pt of w.layerUpdates){let Xt=Z.data.subarray(pt*Rt/Z.data.BYTES_PER_ELEMENT,(pt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,pt,Z.width,Z.height,1,ot,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,J.depth,ot,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,D,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,J.depth,ot,St,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,D,Z.width,Z.height,J.depth,0,ot,St,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(i.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)Z=et[nt],w.format!==Gn?ot!==null?st?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,Z.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,ot,St,Z.data):e.texImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,ot,St,Z.data)}else if(w.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,D,J.width,J.height,J.depth),dt)if(w.layerUpdates.size>0){let nt=_h(J.width,J.height,w.format,w.type);for(let Wt of w.layerUpdates){let Rt=J.data.subarray(Wt*nt/J.data.BYTES_PER_ELEMENT,(Wt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,ot,St,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,St,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ot,St,J.data);else if(w.isData3DTexture)st?(ft&&e.texStorage3D(i.TEXTURE_3D,Dt,D,J.width,J.height,J.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,St,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ot,St,J.data);else if(w.isFramebufferTexture){if(ft)if(st)e.texStorage2D(i.TEXTURE_2D,Dt,D,J.width,J.height);else{let nt=J.width,Wt=J.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,D,nt,Wt,0,ot,St,null),nt>>=1,Wt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),f.add(w),nt.onpaint=Xt=>{let Ae=Xt.changedElements;for(let In of f)Ae.includes(In.image)&&(In.needsUpdate=!0)},nt.requestPaint();return}let Wt;try{Wt=nt.getElementImageDefaultSize(J)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let Rt=Math.ceil(Wt.width),pt=Math.ceil(Wt.height);if(Rt===0||pt===0)return;(ft||I.__width!==Rt||I.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Rt,I.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Rt,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let nt=zt(et[0]);e.texStorage2D(i.TEXTURE_2D,Dt,D,nt.width,nt.height)}for(let nt=0,Wt=et.length;nt<Wt;nt++)Z=et[nt],st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ot,St,Z):e.texImage2D(i.TEXTURE_2D,nt,D,ot,St,Z);w.generateMipmaps=!1}else if(st){if(ft){let nt=zt(J);e.texStorage2D(i.TEXTURE_2D,Dt,D,nt.width,nt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,St,J)}else e.texImage2D(i.TEXTURE_2D,0,D,ot,St,J);_(w)&&w.mipmapsAutoUpdate===!0&&M(tt),ct.__version=at.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function mn(I,w,z){if(w.image.length!==6)return;let tt=de(I,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let at=n.get(j);if(j.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let ct=te.getPrimaries(te.workingColorSpace),$=w.colorSpace===Si?null:te.getPrimaries(w.colorSpace),J=w.colorSpace===Si||ct===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,St=w.image[0]&&w.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!ot&&!St?D[pt]=v(w.image[pt],!0,s.maxCubemapSize):D[pt]=St?w.image[pt].image:w.image[pt],D[pt]=Lt(w,D[pt]);let Z=D[0],et=r.convert(w.format,w.colorSpace),st=r.convert(w.type),ft=A(w.internalFormat,et,st,w.normalized,w.colorSpace),dt=w.isVideoTexture!==!0,Dt=at.__version===void 0||tt===!0,nt=j.dataReady,Wt=y(w,Z);ae(i.TEXTURE_CUBE_MAP,w);let Rt;if(w.isDepthTexture){if(ft=p(w.format===ri,w.type),Dt)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,Z.width,Z.height,0,et,st,null)}else if(ot){dt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ft,Z.width,Z.height);for(let pt=0;pt<6;pt++){Rt=D[pt].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let Ae=Rt[Xt];w.format!==Gn?et!==null?dt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt,0,0,Ae.width,Ae.height,et,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt,ft,Ae.width,Ae.height,0,Ae.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt,0,0,Ae.width,Ae.height,et,st,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt,ft,Ae.width,Ae.height,0,et,st,Ae.data)}}}else{if(Rt=w.mipmaps,dt&&Dt){Rt.length>0&&Wt++;let pt=zt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,et,st,D[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,D[pt].width,D[pt].height,0,et,st,D[pt].data);for(let Xt=0;Xt<Rt.length;Xt++){let In=Rt[Xt].image[pt].image;dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt+1,0,0,In.width,In.height,et,st,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt+1,ft,In.width,In.height,0,et,st,In.data)}}else{dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,D[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,et,st,D[pt]);for(let Xt=0;Xt<Rt.length;Xt++){let Ae=Rt[Xt];dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt+1,0,0,et,st,Ae.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Xt+1,ft,et,st,Ae.image[pt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function pe(I,w,z,tt,j,at){let ct=r.convert(z.format,z.colorSpace),$=r.convert(z.type),J=A(z.internalFormat,ct,$,z.normalized,z.colorSpace),ot=n.get(w),St=n.get(z);if(St.__renderTarget=w,!ot.__hasExternalTextures){let D=Math.max(1,w.width>>at),Z=Math.max(1,w.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,J,D,Z,w.depth,0,ct,$,null):e.texImage2D(j,at,J,D,Z,0,ct,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,St.__webglTexture,0,ge(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,St.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(I,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let tt=w.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,at=p(w.stencilBuffer,j),ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(w),at,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,I)}else{let tt=w.textures;for(let j=0;j<tt.length;j++){let at=tt[j],ct=r.convert(at.format,at.colorSpace),$=r.convert(at.type),J=A(at.internalFormat,ct,$,at.normalized,at.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(w),J,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(I,w,z){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let at=tt?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||at.width!==w.width||at.height!==w.height)&&(at.width=w.width,at.height=w.height,w.depthTexture.needsUpdate=!0),tt?xt(w.depthTexture,0):gt(w.depthTexture,0);let ct=j.__webglTexture,$=ge(w),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ot=w.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Qn)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ct,0);else if(w.depthTexture.format===ri)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(I){let w=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=tt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Be(w.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],I,0):Be(w.__webglFramebuffer,I,0);else if(z){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),Cn(w.__webglDepthbuffer[tt],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Cn(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(I,w,z){let tt=n.get(I);w!==void 0&&pe(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&an(I)}function xn(I){let w=I.texture,z=n.get(I),tt=n.get(w);I.addEventListener("dispose",L),E(I);let j=I.textures,at=I.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let J=0;J<w.mipmaps.length;J++)z.__webglFramebuffer[$][J]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ct)for(let $=0,J=j.length;$<J;$++){let ot=n.get(j[$]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ot=r.convert(J.format,J.colorSpace),St=r.convert(J.type),D=A(J.internalFormat,ot,St,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),Z=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Cn(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)pe(z.__webglFramebuffer[$][J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else pe(z.__webglFramebuffer[$],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,J=j.length;$<J;$++){let ot=j[$],St=n.get(ot),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,St.__webglTexture),ae(D,ot),pe(z.__webglFramebuffer,I,ot,i.COLOR_ATTACHMENT0+$,D,0),_(ot)&&M(D)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),ae($,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)pe(z.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,$,J);else pe(z.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,$,0);_(w)?M($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&an(I)}function B(I){let w=I.textures;for(let z=0,tt=w.length;z<tt;z++){let j=w[z];if(_(j)&&j.mipmapsAutoUpdate===!0){let at=R(I),ct=n.get(j).__webglTexture;e.bindTexture(at,ct),M(at),e.unbindTexture()}}}let _n=[];function me(I){if(I.samples>0){if(lt(I)===!1){let w=I.textures,z=I.width,tt=I.height,j=i.COLOR_BUFFER_BIT,at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(I),$=w.length>1;if($)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=n.get(w[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,i.NEAREST),l===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+ot),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_n.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=n.get(w[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ge(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Lt(I,w){let z=I.colorSpace,tt=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Sr&&z!==Si&&(te.getTransfer(z)===re?(tt!==Gn||j!==sn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",z)),w}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=lt,this.dispose=k}function f1(i,t){function e(n,s=Si){let r,a=te.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Gn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===Qr||n===ta||n===ea||n===na)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Ko||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===ia||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===sa||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ni({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,b=typeof XRWebGLBinding<"u",g=new Dh,x={},v=e.getContextAttributes(),_=null,M=null,R=[],A=[],p=new vt,y=null,E=null,S=new Xe;S.viewport=new ce;let C=new Xe;C.viewport=new ce;let L=[S,C],P=new ko,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=R[K];return gt===void 0&&(gt=new ks,R[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=R[K];return gt===void 0&&(gt=new ks,R[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=R[K];return gt===void 0&&(gt=new ks,R[K]=gt),gt.getHandSpace()};function q(K){let gt=A.indexOf(K.inputSource);if(gt===-1)return;let wt=R[gt];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<R.length;K++){let gt=A[K];gt!==null&&(A[K]=null,R[K].disconnect(gt))}U=null,k=null,g.reset();for(let K in x)delete x[K];if(t.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),E!==null){let K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?ri:Qn,It=v.stencil?fs:zn);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new hn(u.textureWidth,u.textureHeight,{format:Gn,type:sn,depthTexture:new Mi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new hn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(K){for(let gt=0;gt<K.removed.length;gt++){let wt=K.removed[gt],It=A.indexOf(wt);It>=0&&(A[It]=null,R[It].disconnect(wt))}for(let gt=0;gt<K.added.length;gt++){let wt=K.added[gt],It=A.indexOf(wt);if(It===-1){for(let Gt=0;Gt<R.length;Gt++)if(Gt>=A.length){A.push(wt),It=Gt;break}else if(A[Gt]===null){A[Gt]=wt,It=Gt;break}if(It===-1)break}let xt=R[It];xt&&xt.connect(wt)}}function W(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,wt=K.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),P.near=C.near=S.near=gt,P.far=C.far=S.far=wt,(U!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,k=P.far),P.layers.mask=K.layers.mask|6,S.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let It=K.parent,xt=P.cameras;W(P,It);for(let Gt=0;Gt<xt.length;Gt++)W(xt[Gt],It);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,P,It)};function Q(K,gt,wt){wt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=uo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(K){return x[K]};let _t=null;function bt(K,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;wt.length!==P.cameras.length&&(P.cameras.length=0,It=!0);for(let Pt=0;Pt<wt.length;Pt++){let ae=wt[Pt],de=null;if(d!==null)de=d.getViewport(ae);else{let Oe=f.getViewSubImage(u,ae);de=Oe.viewport,Pt===0&&(t.setRenderTargetTextures(M,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(M))}let jt=L[Pt];jt===void 0&&(jt=new Xe,jt.layers.enable(Pt),jt.viewport=new ce,L[Pt]=jt),jt.matrix.fromArray(ae.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ae.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(de.x,de.y,de.width,de.height),Pt===0&&(P.matrix.copy(jt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),It===!0&&P.cameras.push(jt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Pt=f.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(xt&&xt.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let ae=wt[Pt].camera;if(ae){let de=x[ae];de||(de=new Ur,x[ae]=de);let jt=f.getCameraImage(ae);de.sourceTexture=jt}}}}for(let wt=0;wt<R.length;wt++){let It=A[wt],xt=R[wt];It!==null&&xt!==void 0&&xt.update(It,gt,c||a)}_t&&_t(K,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let kt=new hd;kt.setAnimationLoop(bt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}},m1=new ie,vd=new Bt;vd.set(-1,0,0,0,1,0,0,0,1);function g1(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,mh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,_,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),b(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,_):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ke&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ke&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,_){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=_*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ke&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function b(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x1(i,t,e,n){let s={},r={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,_){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let R=_.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let _=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,p=M.length;A<p;A++){let y=M[A];if(Array.isArray(y))for(let E=0,S=y.length;E<S;E++)h(y[E],A,E,R);else h(y,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,M,R){if(u(v,_,M,R)===!0){let A=v.__offset,p=v.value;if(Array.isArray(p)){let y=0;for(let E=0;E<p.length;E++){let S=p[E],C=b(S,!0);f(S,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function u(v,_,M,R){let A=v.value,p=_+"_"+M;if(Array.isArray(A)){R[p]===void 0&&(R[p]=[]);let y=R[p],E=!1;for(let S=0;S<A.length;S++)d(A[S],y,S)===!0&&(E=!0);return E}return d(A,R,p)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let R=_[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let _=v.uniforms,M=0,R=16;for(let p=0,y=_.length;p<y;p++){let E=Array.isArray(_[p])?_[p]:[_[p]];for(let S=0,C=E.length;S<C;S++){let L=E[S],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(_[p])||Array.isArray(L.value),k=M;for(let O=0,Y=P.length;O<Y;O++){let W=P[O],Q=b(W,U),_t=M%R,bt=_t%Q.boundary,kt=_t+bt;M+=bt,kt!==0&&R-kt<Q.storage&&(M+=R-kt),O===0&&(k=M),M+=Q.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function b(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let _=v.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function y1(){return ai===null&&(ai=new Pr(_1,16,16,Wi,Hn),ai.name="DFG_LUT",ai.minFilter=Je,ai.magFilter=Je,ai.wrapS=Jn,ai.wrapT=Jn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Dl=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=d,g=new Set([$o,Zo,Yo]),x=new Set([sn,zn,js,fs,Wo,Xo]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,p=[],y=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,L=null,P=null,U=null,k=null;this._outputColorSpace=cn;let q=0,O=0,Y=null,W=-1,Q=null,_t=new ce,bt=new ce,kt=null,K=new Ht(0),gt=0,wt=e.width,It=e.height,xt=1,Gt=null,Ee=null,Pt=new ce(0,0,wt,It),ae=new ce(0,0,wt,It),de=!1,jt=new Ni,Oe=new xo,Me=!1,mn=!1,pe=new ie,Cn=new F,Be=new ce,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return Y===null?xt:1}let B=n;function _n(T,N){return e.getContext(T,N)}let me,ge,lt,Ce,Lt,zt,I,w,z,tt,j,at,ct,$,J,ot,St,D,Z,et,st,ft,dt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let N="webgl2";if(B=_n(N,T),B===null)throw _n(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(T){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+T.message),T}function Dt(){me=new Ix(B),me.init(),st=new f1(B,me),ge=new yx(B,me,t,st),lt=new h1(B,me),ge.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),P=B.createFramebuffer(),U=B.createFramebuffer(),k=B.createFramebuffer(),Ce=new Dx(B),Lt=new J_,zt=new u1(B,me,lt,Lt,ge,st,Ce),I=new Cx(S),w=new Lm(B),ft=new xx(B,w),z=new Px(B,w,Ce,ft),tt=new Ux(B,z,w,ft,Ce),D=new Nx(B,ge,zt),J=new vx(Lt),j=new $_(S,I,me,ge,ft,J),at=new g1(S,Lt),ct=new j_,$=new s1(me),St=new gx(S,I,lt,tt,m,l),ot=new c1(S,tt,ge),dt=new x1(B,Ce,ge,lt),Z=new _x(B,me,Ce),et=new Lx(B,me,Ce),Ce.programs=j.programs,S.capabilities=ge,S.extensions=me,S.properties=Lt,S.renderLists=ct,S.shadowMap=ot,S.state=lt,S.info=Ce}b!==sn&&(E=new Ox(b,e.width,e.height,o,s,r));let nt=new Nh(S,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(wt,It,!1))},this.getSize=function(T){return T.set(wt,It)},this.setSize=function(T,N,X=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,It=N,e.width=Math.floor(T*xt),e.height=Math.floor(N*xt),X===!0&&(e.style.width=T+"px",e.style.height=N+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(wt*xt,It*xt).floor()},this.setDrawingBufferSize=function(T,N,X){wt=T,It=N,xt=X,e.width=Math.floor(T*X),e.height=Math.floor(N*X),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(b===sn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,N,X,H){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,N,X,H),lt.viewport(_t.copy(Pt).multiplyScalar(xn()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,N,X,H){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,N,X,H),lt.scissor(bt.copy(ae).multiplyScalar(xn()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){lt.setScissorTest(de=T)},this.setOpaqueSort=function(T){Gt=T},this.setTransparentSort=function(T){Ee=T},this.getClearColor=function(T){return T.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,X=!0){let H=0;if(T){let G=!1;if(Y!==null){let ht=Y.texture.format;G=g.has(ht)}if(G){let ht=Y.texture.type,Tt=x.has(ht),ut=St.getClearColor(),yt=St.getClearAlpha(),Ct=ut.r,Ot=ut.g,Qt=ut.b;Tt?(v[0]=Ct,v[1]=Ot,v[2]=Qt,v[3]=yt,B.clearBufferuiv(B.COLOR,0,v)):(_[0]=Ct,_[1]=Ot,_[2]=Qt,_[3]=yt,B.clearBufferiv(B.COLOR,0,_))}else H|=B.COLOR_BUFFER_BIT}N&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),E!==null&&E.dispose(),St.dispose(),ct.dispose(),$.dispose(),zt.dispose(),Lt.dispose(),I.dispose(),tt.dispose(),z.dispose(),ft.dispose(),dt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",au),nt.removeEventListener("sessionend",ou),ji.stop()};function Wt(T){T.preventDefault(),fh("WebGLRenderer: Context Lost."),C=!0}function Rt(){fh("WebGLRenderer: Context Restored."),C=!1;let T=Ce.autoReset,N=ot.enabled,X=ot.autoUpdate,H=ot.needsUpdate,G=ot.type;Dt(),Ce.autoReset=T,ot.enabled=N,ot.autoUpdate=X,ot.needsUpdate=H,ot.type=G}function pt(T){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){let N=T.target;N.removeEventListener("dispose",Xt),Ae(N)}function Ae(T){In(T),Lt.remove(T)}function In(T){let N=Lt.get(T).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,H,G,ht){N===null&&(N=an);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=xp(T,N,X,H,G);lt.setMaterial(H,Tt);let yt=X.index,Ct=1;if(H.wireframe===!0){if(yt=z.getWireframeAttribute(X),yt===void 0)return;Ct=2}let Ot=X.drawRange,Qt=X.attributes.position,At=Ot.start*Ct,Zt=(Ot.start+Ot.count)*Ct;ht!==null&&(At=Math.max(At,ht.start*Ct),Zt=Math.min(Zt,(ht.start+ht.count)*Ct)),yt!==null?(At=Math.max(At,0),Zt=Math.min(Zt,yt.count)):Qt!=null&&(At=Math.max(At,0),Zt=Math.min(Zt,Qt.count));let be=Zt-At;if(be<0||be===1/0)return;ft.setup(G,H,ut,X,yt);let le,oe=Z;if(yt!==null&&(le=w.get(yt),oe=et,oe.setIndex(le)),G.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*xn()),oe.setMode(B.LINES)):oe.setMode(B.TRIANGLES);else if(G.isLine){let He=H.linewidth;He===void 0&&(He=1),lt.setLineWidth(He*xn()),G.isLineSegments?oe.setMode(B.LINES):G.isLineLoop?oe.setMode(B.LINE_LOOP):oe.setMode(B.LINE_STRIP)}else G.isPoints?oe.setMode(B.POINTS):G.isSprite&&oe.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(me.get("WEBGL_multi_draw"))oe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Et=G._multiDrawCounts,$e=G._multiDrawCount,se=yt?w.get(yt).bytesPerElement:1,Qi=Lt.get(H).currentProgram.getUniforms();for(let Ge=0;Ge<$e;Ge++)Qi.setValue(B,"_gl_DrawID",Ge),oe.render(He[Ge]/se,Et[Ge])}else if(G.isInstancedMesh)oe.renderInstances(At,be,G.count);else if(X.isInstancedBufferGeometry){let He=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,He);oe.renderInstances(At,be,Et)}else oe.render(At,be)};function ru(T,N,X,H){L!==null&&T.isNodeMaterial&&L.setObject(H,T),Me===!0&&J.setState(T,X,!1),T.transparent===!0&&T.side===ii&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,fr(T,N,H),T.side=Gi,T.needsUpdate=!0,fr(T,N,H),T.side=ii):fr(T,N,H)}this.compile=function(T,N,X=null){X===null&&(X=T),L!==null&&L.renderStart(T,N,X),A=$.get(X),A.init(N),y.push(A),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),mn=this.localClippingEnabled,Me=J.init(this.clippingPlanes,mn),Me===!0&&J.setGlobalState(this.clippingPlanes,N),L!==null&&ot.render(A.state.shadowsArray,X,N);let H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let Tt=0;Tt<ht.length;Tt++){let ut=ht[Tt];ru(ut,X,N,G),H.add(ut)}else ru(ht,X,N,G),H.add(ht)}),A=y.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(T,N,X=null){let H=this.compile(T,N,X);return new Promise(G=>{function ht(){if(H.forEach(function(Tt){let yt=Lt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Tt)}),H.size===0){G(T);return}setTimeout(ht,10)}me.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ec=null;function mp(T){ec&&ec(T)}function au(){ji.stop()}function ou(){ji.start()}let ji=new hd;ji.setAnimationLoop(mp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){ec=T,nt.setAnimationLoop(T),T===null?ji.stop():ji.start()},nt.addEventListener("sessionstart",au),nt.addEventListener("sessionend",ou),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(T,N);let X=nt.enabled===!0&&nt.isPresenting===!0,H=E!==null&&(Y===null||X)&&E.begin(S,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,N,Y),A=$.get(T,y.length),A.init(N),A.state.textureUnits=zt.getTextureUnits(),y.push(A),pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Oe.setFromArrayCamera(N):jt.setFromProjectionMatrix(pe,vn,N.reversedDepth),mn=this.localClippingEnabled,Me=J.init(this.clippingPlanes,mn),R=ct.get(T,p.length),R.init(),p.push(R),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=S.xr.getDepthSensingMesh();Tt!==null&&nc(Tt,N,-1/0,S.sortObjects)}nc(T,N,0,S.sortObjects),R.finish(),L!==null&&L.updateLights(A.state.lightsArray),S.sortObjects===!0&&R.sort(Gt,Ee),gn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,gn&&St.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Me===!0&&J.beginShadows();let G=A.state.shadowsArray;if(ot.render(G,T,N),Me===!0&&J.endShadows(),(H&&E.hasRenderPass())===!1){let Tt=R.opaque,ut=R.transmissive;if(A.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ut.length>0)for(let Ct=0,Ot=yt.length;Ct<Ot;Ct++){let Qt=yt[Ct];cu(Tt,ut,T,Qt)}gn&&St.render(T);for(let Ct=0,Ot=yt.length;Ct<Ot;Ct++){let Qt=yt[Ct];lu(R,T,Qt,Qt.viewport)}}else ut.length>0&&cu(Tt,ut,T,N),gn&&St.render(T),lu(R,T,N)}Y!==null&&O===0&&(zt.updateMultisampleRenderTarget(Y),zt.updateRenderTargetMipmap(Y)),H&&E.end(S),T.isScene===!0&&T.onAfterRender(S,T,N),ft.resetDefaultState(),W=-1,Q=null,y.pop(),y.length>0?(A=y[y.length-1],zt.setTextureUnits(A.state.textureUnits),Me===!0&&J.setGlobalState(S.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,L!==null&&L.renderEnd()};function nc(T,N,X,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Tt=N.isArrayCamera?Oe:jt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){H&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let ut=tt.update(T),yt=T.material;yt.visible&&R.push(T,ut,yt,X,Be.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=N.isArrayCamera?Oe:jt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let ut=tt.update(T),yt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Be.copy(ut.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(yt)){let Ct=ut.groups;for(let Ot=0,Qt=Ct.length;Ot<Qt;Ot++){let At=Ct[Ot],Zt=yt[At.materialIndex];Zt&&Zt.visible&&R.push(T,ut,Zt,X,Be.z,At,N)}}else yt.visible&&R.push(T,ut,yt,X,Be.z,null,N)}}}let ht=T.children;for(let Tt=0,ut=ht.length;Tt<ut;Tt++)nc(ht[Tt],N,X,H)}function lu(T,N,X,H){let{opaque:G,transmissive:ht,transparent:Tt}=T;A.setupLightsView(X),Me===!0&&J.setGlobalState(S.clippingPlanes,X),H&&lt.viewport(_t.copy(H)),G.length>0&&ba(G,N,X),ht.length>0&&ba(ht,N,X),Tt.length>0&&ba(Tt,N,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function cu(T,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let At=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new hn(1,1,{generateMipmaps:!0,type:At?Hn:sn,minFilter:us,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ht=A.state.transmissionRenderTarget[H.id],Tt=H.viewport||_t;ht.setSize(Tt.z*S.transmissionResolutionScale,Tt.w*S.transmissionResolutionScale);let ut=S.getRenderTarget(),yt=S.getActiveCubeFace(),Ct=S.getActiveMipmapLevel();S.setRenderTarget(ht),S.getClearColor(K),gt=S.getClearAlpha(),gt<1&&S.setClearColor(16777215,.5),S.clear(),gn&&St.render(X);let Ot=S.toneMapping;S.toneMapping=si;let Qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Me===!0&&J.setGlobalState(S.clippingPlanes,H),ba(T,X,H),zt.updateMultisampleRenderTarget(ht),zt.updateRenderTargetMipmap(ht),me.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Zt=0,be=N.length;Zt<be;Zt++){let le=N[Zt],{object:oe,geometry:He,material:Et,group:$e}=le;if(Et.side===ii&&oe.layers.test(H.layers)){let se=Et.side;Et.side=ke,Et.needsUpdate=!0,hu(oe,X,H,He,Et,$e),Et.side=se,Et.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(ht),zt.updateRenderTargetMipmap(ht))}S.setRenderTarget(ut,yt,Ct),S.setClearColor(K,gt),Qt!==void 0&&(H.viewport=Qt),S.toneMapping=Ot}function ba(T,N,X){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ht=T.length;G<ht;G++){let Tt=T[G],{object:ut,geometry:yt,group:Ct}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&H!==null&&(Ot=H),ut.layers.test(X.layers)&&hu(ut,N,X,yt,Ot,Ct)}}function hu(T,N,X,H,G,ht){L!==null&&G.isNodeMaterial&&L.setObject(T,G),T.onBeforeRender(S,N,X,H,G,ht),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(S,N,X,H,T,ht),G.transparent===!0&&G.side===ii&&G.forceSinglePass===!1?(G.side=ke,G.needsUpdate=!0,S.renderBufferDirect(X,N,H,G,T,ht),G.side=Gi,G.needsUpdate=!0,S.renderBufferDirect(X,N,H,G,T,ht),G.side=ii):S.renderBufferDirect(X,N,H,G,T,ht),T.onAfterRender(S,N,X,H,G,ht)}function uu(T){let N=0;for(let X of T)X.texture!==null&&N++;return N}function fr(T,N,X){N.isScene!==!0&&(N=an);let H=Lt.get(T),G=A.state.lights,ht=A.state.shadowsArray,Tt=G.state.version,ut=j.getParameters(T,G.state,ht,N,X,A.state.lightProbeGridArray),yt=j.getProgramCacheKey(ut),Ct=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=I.get(T.envMap||H.environment,Ot),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",Xt),Ct=new Map,H.programs=Ct,H.programVariants=new Map);let Qt=Ct.get(yt);if(Qt!==void 0){if(H.currentProgram===Qt&&H.lightsStateVersion===Tt)return du(T,ut),Qt}else ut.uniforms=j.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,X,ut),T.onBeforeCompile(ut,S),Qt=j.acquireProgram(ut,yt),Ct.set(yt,Qt),H.uniforms=ut.uniforms;let At=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=J.uniform),du(T,ut),H.needsLights=yp(T),H.lightsStateVersion=Tt,H.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=uu(A.state.lightProbeGridArray),H.currentProgram=Qt,H.uniformsList=null,Qt}function gp(T,N,X,H,G){let ht=Lt.get(T),Tt=ht.currentProgram.id+","+H+","+G,ut=ht.programVariants.get(Tt);return ut===void 0?(ut=fr(T,N,X),ht.programVariants.set(Tt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=H,ht.toneMapping=G),ut}function fu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=tr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function du(T,N){let X=Lt.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function xp(T,N,X,H,G){N.isScene!==!0&&(N=an),zt.resetTextureUnits();let ht=N.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ut=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:te.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ct=I.get(H.envMap||Tt,yt),Ot=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,le=si;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(le=S.toneMapping);let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,He=oe!==void 0?oe.length:0,Et=Lt.get(H),$e=A.state.lights;if(Me===!0&&(mn===!0||T!==Q)){let ue=T===Q&&H.id===W;J.setState(H,T,ue)}let se=!1,Qi=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==$e.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==Ct||H.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==Qt||Et.morphTargets!==At||Et.morphNormals!==Zt||Et.morphColors!==be||Et.morphTargetsCount!==He||Et.numLightProbeGrids!==uu(A.state.lightProbeGridArray)?se=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==le)&&(Qi=!0):(se=!0,Et.__version=H.version);let Ge=Et.currentProgram;(se===!0||Qi===!0)&&(Ge=Qi===!0?gp(H,N,G,ut,le):fr(H,N,G),L&&H.isNodeMaterial&&L.onUpdateProgram(H,Ge,Et));let Sa=!1,Ai=!1,ts=!1,ne=Ge.getUniforms(),Ue=Et.uniforms;if(lt.useProgram(Ge.program)&&(Sa=!0,Ai=!0,ts=!0),H.id!==W&&(W=H.id,Ai=!0),Sa||Q!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ne.setValue(B,"projectionMatrix",T.projectionMatrix),ne.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ie=ne.map.cameraPosition;Ie!==void 0&&Ie.setValue(B,Cn.setFromMatrixPosition(T.matrixWorld)),ge.logarithmicDepthBuffer&&ne.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ne.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ai=!0,ts=!0)}if(Et.needsLights&&($e.state.sunShadowMap.length>0&&ne.setValue(B,"sunShadowMap",$e.state.sunShadowMap,zt),$e.state.directionalShadowMap.length>0&&ne.setValue(B,"directionalShadowMap",$e.state.directionalShadowMap,zt),$e.state.spotShadowMap.length>0&&ne.setValue(B,"spotShadowMap",$e.state.spotShadowMap,zt),$e.state.pointShadowMap.length>0&&ne.setValue(B,"pointShadowMap",$e.state.pointShadowMap,zt)),G.isSkinnedMesh){ne.setOptional(B,G,"bindMatrix"),ne.setOptional(B,G,"bindMatrixInverse");let ue=G.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),ne.setValue(B,"boneTexture",ue.boneTexture,zt))}G.isBatchedMesh&&(ne.setOptional(B,G,"batchingTexture"),ne.setValue(B,"batchingTexture",G._matricesTexture,zt),ne.setOptional(B,G,"batchingIdTexture"),ne.setValue(B,"batchingIdTexture",G._indirectTexture,zt),ne.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&ne.setValue(B,"batchingColorTexture",G._colorsTexture,zt));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&D.update(G,X,Ge),(Ai||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,ne.setValue(B,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ue.envMapIntensity.value=N.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=y1()),Ai){if(ne.setValue(B,"toneMappingExposure",S.toneMappingExposure),Et.needsLights&&_p(Ue,ts),ht&&H.fog===!0&&at.refreshFogUniforms(Ue,ht),at.refreshMaterialUniforms(Ue,H,xt,It,A.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ue=M,Ie=0;for(let Yn of A.state.lightProbeGridArray)Yn.texture!==null&&(ue.textures[Ie]=Yn.texture,ue.min[Ie]=Yn.boundingBox.min,ue.max[Ie]=Yn.boundingBox.max,ue.resolution[Ie]=Yn.resolution,ue.intensity[Ie]=Yn.intensity,Ie++);for(let Yn in ue)ue[Yn].length=Ie;Ue.probesSH.value=ue.textures,Ue.probesMin.value=ue.min,Ue.probesMax.value=ue.max,Ue.probesResolution.value=ue.resolution,Ue.probesIntensity.value=ue.intensity}tr.upload(B,fu(Et),Ue,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(tr.upload(B,fu(Et),Ue,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ne.setValue(B,"center",G.center),ne.setValue(B,"modelViewMatrix",G.modelViewMatrix),ne.setValue(B,"normalMatrix",G.normalMatrix),ne.setValue(B,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let ue=H.uniformsGroups;for(let Ie=0,Yn=ue.length;Ie<Yn;Ie++){let mu=ue[Ie];dt.update(mu,Ge),dt.bind(mu,Ge)}}return Ge}function _p(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function yp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,N,X){let H=Lt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=N,Lt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let X=Lt.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,X=0){Y=T,q=N,O=X;let H=null,G=!1,ht=!1;if(T){let ut=Lt.get(T);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),_t.copy(T.viewport),bt.copy(T.scissor),kt=T.scissorTest,lt.viewport(_t),lt.scissor(bt),lt.setScissorTest(kt),W=-1;return}else if(ut.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(ut.__hasExternalTextures)zt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(ut.__boundDepthTexture!==Ot){if(Ot!==null&&Lt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let yt=T.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let Ct=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?H=Ct[N][X]:H=Ct[N],G=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?H=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?H=Ct[X]:H=Ct,_t.copy(T.viewport),bt.copy(T.scissor),kt=T.scissorTest}else _t.copy(Pt).multiplyScalar(xt).round(),bt.copy(ae).multiplyScalar(xt).round(),kt=de;if(X!==0&&(H=P),lt.bindFramebuffer(B.FRAMEBUFFER,H)&&lt.drawBuffers(T,H),lt.viewport(_t),lt.scissor(bt),lt.setScissorTest(kt),G){let ut=Lt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,X)}else if(ht){let ut=N;for(let yt=0;yt<T.textures.length;yt++){let Ct=Lt.get(T.textures[yt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,X,ut)}}else if(T!==null&&X!==0){let ut=Lt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,X)}W=-1};function pu(T){let N=Lt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=ge.textureFormatReadable(T.format),N.__typeReadable=ge.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,X,H,G,ht,Tt,ut=0){if(!(T&&T.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,yt);try{let Ot=T.textures[ut],Qt=Ot.format,At=Ot.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);let Zt=pu(Ot);if(Zt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&X>=0&&X<=T.height-G&&B.readPixels(N,X,H,G,st.convert(Qt),st.convert(At),ht)}finally{lt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,H,G,ht,Tt,ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=T.width-H&&X>=0&&X<=T.height-G){let Ct=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,yt);let Ot=T.textures[ut],Qt=Ot.format,At=Ot.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);let Zt=pu(Ot);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(N,X,H,G,st.convert(Qt),st.convert(At),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);let le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Df(B,le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(be),B.deleteSync(le),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,X=0){let H=Math.pow(2,-X),G=Math.floor(T.image.width*H),ht=Math.floor(T.image.height*H),Tt=N!==null?N.x:0,ut=N!==null?N.y:0;zt.setTexture2D(T,0),lt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Tt,ut,G,ht),lt.unbindTexture()},this.copyTextureToTexture=function(T,N,X=null,H=null,G=0,ht=0){let Tt,ut,yt,Ct,Ot,Qt,At,Zt,be,le=T.isCompressedTexture?T.mipmaps[ht]:T.image;if(X!==null)Tt=X.max.x-X.min.x,ut=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Ot=X.min.y,Qt=X.isBox3?X.min.z:0;else{let ne=Math.pow(2,-G);Tt=Math.floor(T.width*ne),ut=Math.floor(T.height*ne),T.isDataArrayTexture?yt=le.depth:T.isData3DTexture?yt=Math.floor(le.depth*ne):yt=1,Ct=0,Ot=0,Qt=0}H!==null?(At=H.x,Zt=H.y,be=H.z):(At=0,Zt=0,be=0);let oe=st.convert(N.format),He=st.convert(N.type),Et;N.isData3DTexture?(zt.setTexture3D(N,0),Et=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Et=B.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Et=B.TEXTURE_2D),lt.activeTexture(B.TEXTURE0),lt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let $e=lt.getParameter(B.UNPACK_ROW_LENGTH),se=lt.getParameter(B.UNPACK_IMAGE_HEIGHT),Qi=lt.getParameter(B.UNPACK_SKIP_PIXELS),Ge=lt.getParameter(B.UNPACK_SKIP_ROWS),Sa=lt.getParameter(B.UNPACK_SKIP_IMAGES);lt.pixelStorei(B.UNPACK_ROW_LENGTH,le.width),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le.height),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let Ai=T.isDataArrayTexture||T.isData3DTexture,ts=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ne=Lt.get(T),Ue=Lt.get(N),Pn=Lt.get(ne.__renderTarget),ue=Lt.get(Ue.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Pn.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ie=0;Ie<yt;Ie++)Ai&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,G,Qt+Ie),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,ht,be+Ie)),B.blitFramebuffer(Ct,Ot,Ct+Tt,Ot+ut,At,Zt,At+Tt,Zt+ut,B.DEPTH_BUFFER_BIT,B.NEAREST);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Lt.has(T)){let ne=Lt.get(T),Ue=Lt.get(N);lt.bindFramebuffer(B.READ_FRAMEBUFFER,U),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Pn=0;Pn<yt;Pn++)Ai?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ne.__webglTexture,G,Qt+Pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ne.__webglTexture,G),ts?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.__webglTexture,ht,be+Pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ue.__webglTexture,ht),G!==0?B.blitFramebuffer(Ct,Ot,Ct+Tt,Ot+ut,At,Zt,At+Tt,Zt+ut,B.COLOR_BUFFER_BIT,B.NEAREST):ts?B.copyTexSubImage3D(Et,ht,At,Zt,be+Pn,Ct,Ot,Tt,ut):B.copyTexSubImage2D(Et,ht,At,Zt,Ct,Ot,Tt,ut);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Et,ht,At,Zt,be,Tt,ut,yt,oe,He,le.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,ht,At,Zt,be,le.width,le.height,yt,oe,le.data):B.texSubImage3D(Et,ht,At,Zt,be,Tt,ut,yt,oe,He,le):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,At,Zt,Tt,ut,oe,He,le.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,At,Zt,le.width,le.height,oe,le.data):B.texSubImage2D(B.TEXTURE_2D,ht,At,Zt,Tt,ut,oe,He,le);lt.pixelStorei(B.UNPACK_ROW_LENGTH,$e),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,Qi),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Sa),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){q=0,O=0,Y=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ps={x:0,y:60,hw:15,hh:11},Vn=43,v1=["#########################","##.......#.......#...oo..","#...oo......oo......#oo..","#...oo...#..oo...#.......","#........##......##...#..","#..##.......##........##.","#......oo....#..oo.......","#......oo........o..oo...","#...#..........#....oo..#","#...##....oo...##.......#","#.........oo.......#...~~","#......#........oo.##..~~","#####..##..###..oo.....##","#....#...............#...","#....#......oo...........","#.....................oo.","#........................","#........................","#.....................oo.","#....#......oo...........","#....#...............#...","#####..##..###..oo.....##","#......#........oo.##....","#.....~~..oo.......#.....","#.....~~..oo...##......##","#...#..........#..~~....#","#......oo.........~~.oo..","#..##..oo....#.......oo..","#.......#...~~..oo.......","#...oo..##..~~..oo..#..~~","#...oo..............##.~~","#.....~~...##..#.........","##....~~........#....oo..","#########################"],je=new Uint8Array(2700).fill(9),bd={".":0,"#":1,o:2,"~":3};v1.forEach((i,t)=>{for(let e=0;e<25;e++)je[t*50+e]=je[t*50+49-e]=bd[i[e]]});{let i=(ps.x-ps.hw-1- -50)/2|0,t=(ps.y-ps.hh-1- -34)/2|0;["################","#..............#","#...o......o...#","#..oo.#..#.oo..#","#..............#","#....#....#....#","#....#....#....#","#..............#","#..oo.#..#.oo..#","#...o......o...#","#..............#","################"].forEach((n,s)=>[...n].forEach((r,a)=>{je[(t+s)*50+i+a]=bd[r]}))}var bn=(i,t)=>{let e=Math.floor((i- -50)/2),n=Math.floor((t- -34)/2);return e<0||n<0||e>=50||n>=54?9:je[n*50+e]},li=i=>i===1||i===3||i===9,Fl=(i,t)=>bn(i,t)===2,Sd=i=>i<-10?0:i>10?1:-1;function Sn(i,t){for(let e=0;e<2;e++){let n=Math.floor((i.x-t- -50)/2),s=Math.floor((i.x+t- -50)/2),r=Math.floor((i.y-t- -34)/2),a=Math.floor((i.y+t- -34)/2),o=!1;for(let l=r;l<=a;l++)for(let c=n;c<=s;c++){let h=c<0||l<0||c>=50||l>=54?9:je[l*50+c];if(!li(h))continue;let f=-50+c*2,u=-34+l*2,d=Math.max(f,Math.min(i.x,f+2)),m=Math.max(u,Math.min(i.y,u+2)),b=i.x-d,g=i.y-m,x=Math.hypot(b,g);if(x>=t)continue;if(o=!0,x>1e-4){i.x=d+b/x*t,i.y=m+g/x*t;continue}let v=i.x-f,_=f+2-i.x,M=i.y-u,R=u+2-i.y,A=Math.min(v,_,M,R);A===v?i.x=f-t:A===_?i.x=f+2+t:A===M?i.y=u-t:i.y=u+2+t}if(!o)break}return i}function M1(i,t,e,n,s=.55){let r=Math.hypot(e-i,n-t);if(r<.1)return!0;let a=(e-i)/r,o=(n-t)/r;for(let l=0;l<r;l+=.7)for(let c of[-s,s])if(li(bn(i+a*l-o*c,t+o*l+a*c)))return!1;return!0}var ir=(i,t,e,n)=>{let s=Math.hypot(e-i,n-t);for(let r=.5;r<s;r+=.6){let a=bn(i+(e-i)*r/s,t+(n-t)*r/s);if(a===1||a===9)return!1}return!0},la=new Map,Uh=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function b1(i){let t=la.get(i);if(t)return t;la.size>160&&la.delete(la.keys().next().value),t=new Int16Array(2700).fill(-1),t[i]=0;let e=[i];for(let n=0;n<e.length;n++){let s=e[n],r=s%50,a=s/50|0;for(let o=0;o<4;o++){let l=r+Uh[o][0],c=a+Uh[o][1];if(l<0||c<0||l>=50||c>=54)continue;let h=c*50+l;t[h]<0&&!li(je[h])&&(t[h]=t[s]+1,e.push(h))}}return la.set(i,t),t}function wd(i,t,e,n,s){if(M1(i,t,e,n)){let d=Math.hypot(e-i,n-t)||1;return s.x=(e-i)/d,s.y=(n-t)/d,s}let r=Math.floor((n- -34)/2)*50+Math.floor((e- -50)/2),a=b1(r),o=Math.floor((i- -50)/2),l=Math.floor((t- -34)/2),c=1e9,h=e,f=n;for(let[d,m]of Uh){let b=o+d,g=l+m;if(b<0||g<0||b>=50||g>=54)continue;let x=a[g*50+b];if(x<0||d&&m&&(li(je[l*50+b])||li(je[g*50+o])))continue;let v=x+(d&&m?.4:0);v<c&&(c=v,h=-50+b*2+1,f=-34+g*2+1)}let u=Math.hypot(h-i,f-t)||1;return s.x=(h-i)/u,s.y=(f-t)/u,s}var Ol=["C","B","A","S"],wi=["#58d66d","#3fa9ff","#c86bff","#ffc928"],Qe=["#2f8dff","#ff4b4b"],Fh=["Bleus","Rouges"];var ca=i=>130+i*85,Oh=[30,120,270,750],Td=[80,160,320,800],Ed=120,Ft=[{n:"Chevalier",rk:0,cost:0,role:"Solide, au contact",hp:3500,spd:5.7,r:.62,col:"#c9d3e0",atk:{n:"\xC9p\xE9e",d:"Tranche les ennemis devant toi",k:"melee",dmg:320,cd:.62,range:2.7,arc:1.15},s:{n:"Charge",d:"Fonce et assomme",cd:7,k:"dash",dist:6.5,dmg:520,stun:.8},u:{n:"Rempart",d:"D\xE9g\xE2ts re\xE7us divis\xE9s par 2, et soin",k:"guard",t:5,heal:.3}},{n:"Magicien",rk:0,cost:350,role:"Explosions \xE0 distance",hp:2600,spd:5.9,r:.55,col:"#ff7a2f",atk:{n:"\xC9tincelle",d:"Lance un projectile de feu",k:"shot",dmg:350,cd:.68,range:8.5,v:17,look:0},s:{n:"Boule de feu",d:"Explose en touchant",cd:6,k:"shot",dmg:900,range:10,v:14,look:1,splash:2.6,r:.5},u:{n:"Givre",d:"G\xE8le tout autour de toi",k:"nova",r:5,dmg:700,stun:2}},{n:"Archer",rk:0,cost:450,role:"Tire tr\xE8s loin",hp:2300,spd:6.1,r:.55,col:"#4fbf4a",atk:{n:"Fl\xE8che",d:"Tire tr\xE8s loin et tr\xE8s vite",k:"shot",dmg:290,cd:.55,range:10.5,v:24,look:5},s:{n:"Rafale",d:"6 fl\xE8ches en \xE9ventail",cd:6,k:"shot",dmg:300,range:9.5,v:23,look:5,count:6,fan:.13},u:{n:"Pluie de fl\xE8ches",d:"Une zone reste sous les fl\xE8ches",k:"zone",range:10,r:3.6,t:4,dps:640,look:1}},{n:"N\xE9cromancien",rk:1,cost:500,role:"Invoque des squelettes",hp:3200,spd:5.9,r:.55,col:"#7dff6b",atk:{n:"Cr\xE2ne maudit",d:"Lance un projectile \xE0 distance",k:"shot",dmg:410,cd:.7,range:8,v:15,look:6},s:{n:"Squelettes",d:"Appelle 3 squelettes pendant 5 s",cd:9,k:"sum",pet:"squel",count:3},u:{n:"Arm\xE9e des morts",d:"6 squelettes d'un coup, pendant 5 s",k:"sum",pet:"squel",count:6}},{n:"Ninja",rk:1,cost:600,role:"Rapide et sournois",hp:3300,spd:6.7,r:.55,col:"#5b4bff",atk:{n:"Lames jumelles",d:"Frappe tr\xE8s vite, de tout pr\xE8s",k:"melee",dmg:260,cd:.36,range:2.4,arc:1},s:{n:"Lame \xE9clair",d:"Traverse les ennemis",cd:5,k:"dash",dist:7.5,dmg:850,stun:0},u:{n:"Ombre",d:"Invisible 5 s, prochain coup \xD74",k:"stealth",t:5,mul:4}},{n:"Tank",rk:1,cost:850,role:"Gros chevalier, encaisse tout",hp:4600,spd:5.5,r:.78,col:"#7f93b5",atk:{n:"Marteau",d:"Frappe large les ennemis devant toi",k:"melee",dmg:330,cd:.8,range:2.9,arc:1.3},s:{n:"Provocation",d:"\xC9tourdit et attire les monstres sur toi",cd:8,k:"taunt",r:4.5,dmg:350,stun:.8,t:1.2},u:{n:"Mur d'acier",d:"Soigne et prot\xE8ge toute l'\xE9quipe 5 s",k:"wall",r:9,t:5,heal:.2}},{n:"G\xE9ant",rk:2,cost:3200,role:"\xC9norme, \xE9crase tout",hp:5100,spd:5.6,r:.85,col:"#d98c4a",atk:{n:"Massue",d:"Gros coup large autour de lui",k:"melee",dmg:680,cd:.78,range:3.3,arc:1.3},s:{n:"S\xE9isme",d:"Saute et \xE9crase la zone",cd:7,k:"jump",range:7.5,r:3.3,dmg:1250,stun:.7},u:{n:"Col\xE8re du titan",d:"Grandit 8 s, d\xE9g\xE2ts +50 %",k:"titan",t:8,heal:.25}},{n:"Archimage",rk:2,cost:3e3,role:"Foudre et m\xE9t\xE9ore",hp:3500,spd:6,r:.58,col:"#5fd8ff",atk:{n:"Orbe de foudre",d:"Explose en touchant",k:"shot",dmg:640,cd:.7,range:9,v:18,look:4,splash:1.5},s:{n:"\xC9clair",d:"Saute sur 4 ennemis",cd:6,k:"chain",range:9,dmg:1050,hops:4},u:{n:"M\xE9t\xE9ore",d:"\xC9norme explosion",k:"meteor",range:9,r:4,dmg:3e3,wait:.9,stun:.5}},{n:"Dragonnier",rk:2,cost:2400,role:"Crache le feu",hp:5e3,spd:5.9,r:.65,col:"#ff4d3d",atk:{n:"Souffle de feu",d:"Br\xFBle les ennemis devant toi",k:"melee",dmg:340,cd:.4,range:5,arc:.5,fire:1},s:{n:"Lance ardente",d:"Traverse et br\xFBle en ligne",cd:6,k:"shot",dmg:1200,range:11,v:20,look:1,r:.7,pierce:1},u:{n:"Dragon",d:"Ton dragon combat avec toi",k:"sum",pet:"dragon",count:1}},{n:"Barbare",rk:0,cost:300,role:"Fonce et tourbillonne",hp:3350,spd:6.1,r:.62,col:"#e8a565",atk:{n:"Hache",d:"Gros coups de hache devant toi",k:"melee",dmg:370,cd:.68,range:2.8,arc:1.2},s:{n:"Tourbillon",d:"Tourne et frappe tout autour en marchant",cd:8,k:"whirl",r:3.2,t:2,dps:780},u:{n:"Rage",d:"Plus rapide et d\xE9g\xE2ts +30 %",k:"rage",t:6,heal:.25}},{n:"Artificier",rk:1,cost:1250,role:"Bombes et tourelle",hp:2700,spd:5.8,r:.58,col:"#8b8f99",atk:{n:"Bombe",d:"Explose en touchant",k:"shot",dmg:380,cd:.85,range:8,v:13,look:12,splash:1.7},s:{n:"Tourelle",d:"Pose une tourelle qui tire toute seule 14 s",cd:12,k:"sum",pet:"tourelle",count:1},u:{n:"Tapis de bombes",d:"7 bombes tombent sur la zone",k:"barrage",range:8,r:3.6,rad:2,bombs:7,dmg:520,wait:.5}},{n:"Vampire",rk:2,cost:2600,role:"Vole la vie de ses cibles",hp:4700,spd:6.3,r:.6,col:"#a3123a",atk:{n:"Griffes",d:"Frappe vite et vole de la vie",k:"melee",dmg:470,cd:.5,range:2.8,arc:1.1,steal:.22},s:{n:"Morsure",d:"Bondit et mord les ennemis travers\xE9s",cd:6,k:"dash",dist:6.5,dmg:1e3,stun:.3,steal:.4},u:{n:"Nuit de sang",d:"Aspire la vie de tous les ennemis proches",k:"drain",r:5.5,dmg:1500,heal:.15}},{n:"Roi des D\xF4mes",rk:3,cost:5e3,role:"La l\xE9gende du royaume",hp:5600,spd:6,r:.68,col:"#ffd84f",atk:{n:"Lames de lumi\xE8re",d:"Traversent tous les ennemis",k:"shot",dmg:620,cd:.55,range:9.5,v:22,look:13,pierce:1},s:{n:"D\xF4me royal",d:"Un d\xF4me divise par 2 les d\xE9g\xE2ts re\xE7us par l'\xE9quipe et br\xFBle les ennemis",cd:10,k:"dome",r:4.2,t:4,dps:500},u:{n:"Jugement",d:"Une \xE9p\xE9e tombe sur 8 ennemis proches",k:"judge",r:10,dmg:2600,max:8,wait:.7}},{n:"Ph\xE9nix",rk:3,cost:5e3,role:"Br\xFBle tout et rena\xEEt de ses cendres",hp:4500,spd:6.2,r:.62,col:"#ff8a2a",atk:{n:"Plumes de feu",d:"3 plumes br\xFBlantes en \xE9ventail",k:"shot",dmg:260,cd:.6,range:8.5,v:19,look:14,count:3,fan:.17,unit:"plume"},s:{n:"Plongeon ardent",d:"S'envole, s'\xE9crase et laisse le sol en feu",cd:8,k:"jump",range:8.5,r:3.4,dmg:1200,stun:.4,burn:3,dps:420,t:3},u:{n:"Renaissance",d:"Pendant 10 s, si tu meurs, tu renais dans une explosion",k:"rebirth",r:5,t:10,dmg:1300,back:.35,heal:.25}},{n:"Ma\xEEtre du Temps",rk:3,cost:5e3,role:"Ralentit, revient en arri\xE8re, fige tout",hp:4300,spd:6,r:.6,col:"#5fe0c8",atk:{n:"Sph\xE8re du temps",d:"Explose et ralentit les ennemis",k:"shot",dmg:500,cd:.62,range:9.5,v:18,look:15,splash:1.7,slow:1},s:{n:"Retour en arri\xE8re",d:"Te ram\xE8ne o\xF9 tu \xE9tais il y a 3 s, avec ta vie d'alors, et frappe aux deux endroits",cd:9,k:"rewind",r:3.2,dmg:900},u:{n:"Arr\xEAt du temps",d:"Fige tous les ennemis autour de toi",k:"nova",r:7.5,dmg:1e3,stun:2,look:8}}],wn={cd:3,v:15,t:.3},Tn=i=>Ft[i].rk,Bh=[0,1,2,3].map(i=>Ft.map((t,e)=>e).filter(t=>Ft[t].rk===i)),ee={champi:{n:"Champignon",b:0,rk:0,hp:950,dmg:150,cd:1.3,reach:1.1,spd:2.9,r:.6,ag:6.5,h:1.4},gobelin:{n:"Gobelin lanceur",b:0,rk:0,hp:800,dmg:130,cd:1.7,range:7,v:9,look:8,spd:3.3,r:.5,ag:8,h:1.4},ours:{n:"Ours",b:0,rk:1,hp:3300,dmg:300,cd:1.3,reach:1.4,spd:4.1,r:.95,ag:8,h:1.9,sp:{k:"charge",cd:8,dmg:480,dist:7,w:.7}},magebois:{n:"Magicien des bois",b:0,rk:1,hp:2400,dmg:330,cd:1.9,range:8.5,v:9,look:9,spd:3,r:.55,ag:9.5,h:2},arbre:{n:"Grand arbre",b:0,rk:2,hp:8800,dmg:520,cd:1.7,reach:2.4,spd:2.5,r:1.3,ag:9,h:4,sp:{k:"line",cd:7,dmg:780,len:9,wd:1.3,w:.9}},spectre:{n:"Spectre",b:0,rk:2,hp:5600,dmg:440,cd:1.1,reach:1.4,spd:4.8,r:.6,ag:6,h:2.1},golem:{n:"Golem de pierre",b:0,rk:3,hp:19e3,dmg:640,cd:2,range:11,v:11,look:10,spd:2.6,r:1.8,ag:12,h:4.4,splash:1.8,split:"golemin",sp:{k:"slam",cd:7,dmg:1e3,rad:5,w:.9}},golemin:{n:"Petit golem",b:0,rk:1,hp:3600,dmg:330,cd:1.4,reach:1.3,spd:3.6,r:.9,ag:12,h:2,extra:1},diablotin:{n:"Diablotin",b:1,rk:0,hp:900,dmg:140,cd:1.1,reach:1.1,spd:3.8,r:.5,ag:7,h:1.3},sqarcher:{n:"Squelette archer",b:1,rk:0,hp:780,dmg:140,cd:1.7,range:7.5,v:12,look:5,spd:3,r:.5,ag:8.5,h:1.6},scorpion:{n:"Scorpion",b:1,rk:1,hp:2700,dmg:200,cd:1.9,range:7.5,v:10,look:11,poison:90,spd:3.6,r:.95,ag:8.5,h:1.3},golave:{n:"Golem de lave",b:1,rk:1,hp:3900,dmg:340,cd:1.6,reach:1.7,spd:2.6,r:1.05,ag:7.5,h:2.4,sp:{k:"slam",cd:8,dmg:460,rad:3.2,w:.8}},troll:{n:"Troll rouge",b:1,rk:2,hp:8400,dmg:540,cd:1.4,reach:1.9,spd:5,r:1.1,ag:9,h:3,sp:{k:"charge",cd:9,dmg:720,dist:8,w:.75}},necro:{n:"N\xE9cromancien",b:1,rk:2,hp:5400,dmg:420,cd:1.9,range:9,v:10,look:6,spd:3,r:.6,ag:10,h:2.1,sp:{k:"sum",cd:13,pet:"zombie",count:4,w:.8}},zombie:{n:"Zombie",b:1,rk:0,hp:600,dmg:120,cd:1.3,reach:1,spd:2.9,r:.5,ag:10,h:1.6,extra:1,life:25},chevalier:{n:"Chevalier noir",b:1,rk:3,hp:17500,dmg:620,cd:1.1,reach:2.2,spd:5.4,r:1.1,ag:11,h:3,sp:{k:"charge",cd:6,dmg:1050,dist:10,w:.65}},squel:{n:"Squelette",pet:1,hp:633,dmg:200,cd:.9,reach:1.1,spd:6.3,r:.45,ag:8,h:1.5,life:5},dragon:{n:"Dragon",pet:1,hp:6500,dmg:620,cd:1.1,range:7.5,v:15,look:1,splash:2,spd:6.3,r:1.2,ag:10,h:2.6,life:18},tourelle:{n:"Tourelle",pet:1,hp:2e3,dmg:150,cd:.55,range:8.5,v:20,look:12,spd:0,r:.7,ag:9.5,h:1.7,life:14},soldat:{n:"Soldat",army:1,hp:1600,dmg:170,cd:1,reach:1.4,spd:2.7,r:.5,ag:7,h:1.7},cheval:{n:"Cheval de bois",army:1,walls:1,hp:12500,dmg:1e3,cd:1.8,reach:1.9,spd:2.4,r:1.4,ag:0,h:3.6},boss:{n:"Le Colosse",b:2,rk:3,extra:1,hp:6e4,dmg:620,cd:1.5,reach:2.6,spd:3.4,r:2.1,ag:11,h:5.2,sp:{k:"slam",cd:5,dmg:950,rad:5.5,w:1},sp2:{k:"charge",cd:5,dmg:900,dist:12,w:.9}},coeur:{n:"C\u0153ur",hp:22e3,dmg:520,cd:.6,range:9,v:18,look:7,spd:0,r:1.5,ag:9,h:3.2}},Wn=Object.keys(ee);Wn.forEach((i,t)=>{ee[i].i=t,ee[i].key=i});var kh=.6,En=[{farm:"Baby Jo en approche",battle:"La Bataille de Baby Jo",focus:0,q:[8,4,2,1],respawn:5,horse:1},{farm:"Testo en approche",battle:"La Bataille des Hommes",focus:1,q:[8,4,2,1],respawn:7,horse:1.35},{farm:"JawLine en approche",battle:"La Bataille des Giga Chad",focus:2,q:[8,4,2,1],respawn:9,horse:1.8},{farm:"Poire au p'tit d\xE9j",battle:"La Guerre des Dieux",focus:2,q:[8,4,2,1],respawn:11,horse:2.6}],ci={stage:2,after:5,bonus:.25,time:120},rt={COUNT:0,FARM:1,PREP:2,INTRO:3,FIGHT:4,RESULT:5,ASSAULT:6,END:7},ha={COUNT:4,FARM:120,PREP:5,INTRO:3.5,FIGHT:90,RESULT:4,ASSAULT:80},sr=[{n:"Armes",d:"+8 % de d\xE9g\xE2ts pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"sword"},{n:"Armures",d:"+8 % de vie pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"armor"},{n:"Ch\xE2teau",d:"C\u0153ur r\xE9par\xE9 et +15 % de vie",cost:[600,1200,1900,2800,3800],ic:"castle"},{n:"Cheval de bois",d:"Attaque le C\u0153ur ennemi",cost:[1200,1600,2100,2700,3400],ic:"horse"}],Bl=[["#ffb13b",.3,1.4],["#ff5a1f",.55,1.3],["#c04bff",.26,1.4],["#ffe27a",.62,1],["#5fd8ff",.36,1.8],["#fff0c9",.15,4.5],["#7dff6b",.32,1.4],["#8f7bff",.34,1.5],["#b9b3a6",.24,1],["#ffd23b",.38,1.2],["#8b8f99",.75,1],["#a6e22e",.3,1.3],["#4a4560",.4,1],["#fff3a8",.3,2.8],["#ff8a2a",.24,2.6],["#5fe0c8",.4,1.1]];var rr={s:new kn(.5,12,8),q:new kn(.5,8,6),b:new Ui(1,1,1),c:new as(.5,.5,1,10),k:new Vs(.5,1,10),p:new Vs(.5,1,4),t:new as(.32,.5,1,10),i:new ls(.5,0),o:new Xr(.4,.12,6,14),h:new kn(.5,12,5,0,Math.PI*2,0,Math.PI/2)};for(let i in rr)rr[i]=rr[i].index?rr[i].toNonIndexed():rr[i];var ua=new Ht,zh=new ie,S1=new Ke,w1=new Bn,T1=new F,E1=new F,Ad=new Bt,Ld="#1b1330";function Hl(i,t=.045){let e=[],n=[],s=[],r=new F,a=new F,o=new Ht(Ld);for(let[c,h,f=0,u=0,d=0,m=1,b=m,g=m,x=0,v=0,_=0,M]of i){let R=rr[c],A=R.attributes.position,p=R.attributes.normal;ua.set(h),zh.compose(T1.set(f,u,d),S1.setFromEuler(w1.set(x,v,_)),E1.set(m,b,g)),Ad.getNormalMatrix(zh);let y=[],E=[],S=new Map;for(let C=0;C<A.count;C++){r.fromBufferAttribute(A,C);let L=r.toArray().map(k=>Math.round(k*500)).join();r.applyMatrix4(zh),a.fromBufferAttribute(p,C).applyMatrix3(Ad).normalize(),y.push(r.clone()),E.push(a.clone());let P=S.get(L);P?P.add(a):S.set(L,a.clone()),y[C].key=L,e.push(r.x,r.y,r.z),n.push(a.x,a.y,a.z);let U=.86+.14*Math.max(0,a.y);s.push(ua.r*U,ua.g*U,ua.b*U)}if(t&&!M)for(let C=0;C<y.length;C+=3)for(let L of[C,C+2,C+1]){let P=S.get(y[L].key),U=P.length()||1;e.push(y[L].x+P.x/U*t,y[L].y+P.y/U*t,y[L].z+P.z/U*t),n.push(0,-1,0),s.push(o.r,o.g,o.b)}}let l=new Pe;return l.setAttribute("position",new qt(e,3)),l.setAttribute("normal",new qt(n,3)),l.setAttribute("color",new qt(s,3)),l.computeBoundingSphere(),l}var pn=(i,t,e=.17,n=.13,s="#1b1330")=>[["q","#fff",-e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q","#fff",e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q",s,-e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1],["q",s,e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1]],hi=(i,t,e,n,s)=>[["q",s,-e,i,t,n,n*.8,n*.6,0,0,0,1],["q",s,e,i,t,n,n*.8,n*.6,0,0,0,1]],qn=(i,t,e,n=Ld)=>[["b",n,-e,i,t,.2,.06,.06,0,0,-.35,1],["b",n,e,i,t,.2,.06,.06,0,0,.35,1]],kl="#ffc79a",ve="#ffcb2e",zl="#cfd9e8",Ti="#9a5b2c",Ye=(i,t)=>({body:{p:[0,0,0],g:[["s",t.torso,0,.72,0,.78,.78,.62],["c",i,0,.55,0,.74,.16,.6],["s",t.skin||kl,0,1.38,.02,.86,.8,.8],...t.noeyes?[]:pn(1.4,.4),...t.cape?[["b",i,0,.72,-.36,.74,.9,.08,.22]]:[],...t.extra]},armL:{p:[-.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||kl,-.03,-.27,.14,.27],...t.left||[]]},armR:{p:[.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||kl,.03,-.27,.14,.27],...t.right||[]]},legL:{p:[-.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]},legR:{p:[.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]}}),Rd=(i,t=1.5)=>[["c",Ti,.05,-.1,.24,.09,t,.09],["i",i,.05,-.1+t/2+.12,.24,.36]],Te=(i,t=.6)=>"#"+ua.set(i).multiplyScalar(t*t).getHexString(),A1=[i=>Ye(i,{torso:zl,sleeve:zl,boot:"#7d8aa3",cape:1,extra:[["h",zl,0,1.42,-.02,.98,1,.94],["b","#8a97ad",0,1.46,.44,.9,.1,.1],["k",i,0,2.05,-.05,.22,.5,.4]],right:[["b","#eef4ff",.05,.3,.2,.14,1,.05,.5],["b",ve,.05,-.12,.12,.4,.1,.12,.5]],left:[["c",i,-.12,-.22,.24,.78,.1,.78,1.57],["c",ve,-.12,-.22,.3,.3,.1,.3,1.57]]}),i=>Ye(i,{torso:i,cape:1,leg:Te(i),extra:[["c",Te(i),0,1.66,0,1.25,.08,1.2],["k",i,0,2.08,-.05,.8,.9,.8,-.15],["c",i,0,1.76,0,.74,.13,.74],["t",i,0,.42,0,.9,.5,.8]],right:Rd("#ffd23b")}),i=>Ye(i,{torso:i,cape:1,leg:"#6b4a2b",extra:[["h",Te(i,.75),0,1.42,-.05,1,1.05,1],["k",Te(i,.75),0,1.72,-.45,.5,.7,.4,-1.2],["c",Ti,.2,.95,-.4,.22,.7,.22,0,0,-.4]],left:[["o",Ti,-.05,-.22,.3,.9,1.7,.5,0,1.57],["b","#f5efe0",-.05,-.22,.12,.02,1.3,.02,0,0,0,1]]}),i=>Ye(i,{torso:Te(i,.42),skin:"#e9efe0",noeyes:1,hand:"#e9efe0",leg:Te(i,.28),extra:[...hi(1.4,.4,.17,.22,"#7dff6b"),["h",Te(i,.42),0,1.36,-.08,1.06,1.15,1.02],["t",Te(i,.42),0,.42,0,.95,.6,.85],["b",i,0,.8,.32,.2,.6,.06],["b","#1b1330",0,1.14,.38,.3,.08,.08,0,0,0,1]],right:[["c","#4a3b2a",.05,-.1,.24,.09,1.5,.09],["s","#e9efe0",.05,.72,.24,.36],...hi(.74,.4,.07,.1,"#7dff6b").map(t=>(t=[...t],t[2]+=.05,t))]}),i=>Ye(i,{torso:Te(i,.5),skin:Te(i,.5),noeyes:1,hand:Te(i,.5),leg:Te(i,.5),boot:Te(i,.3),extra:[["b",kl,0,1.42,.3,.66,.24,.26],...pn(1.42,.43,.16,.11),["c",i,0,1.6,0,.92,.14,.86],["b",i,.2,1.55,-.6,.14,.06,.6,.3,.3],["b",i,-.1,1.5,-.6,.14,.06,.5,.5,-.2]],right:[["b","#eef4ff",.05,.1,.4,.07,.1,.95,-.2]],left:[["b","#eef4ff",-.05,.1,.4,.07,.1,.95,-.2]]}),i=>Ye(i,{torso:"#a9abb5",sleeve:"#a9abb5",hand:"#62646f",leg:"#62646f",boot:"#3f404a",noeyes:1,cape:1,extra:[["s","#a9abb5",0,.8,.02,1.12,.92,.86],["b",i,0,.78,.42,.3,.6,.08],["c","#c2c4cd",0,1.42,0,.96,.8,.92],["h","#c2c4cd",0,1.8,0,.98,.5,.94],["b","#1b1330",0,1.46,.44,.64,.13,.1,0,0,0,1],["b",ve,0,1.4,.48,.1,.66,.08],["s",i,-.6,1.16,0,.6,.5,.6],["s",i,.6,1.16,0,.6,.5,.6],["k",ve,-.68,1.48,0,.18,.36,.18,0,0,.3],["k",ve,.68,1.48,0,.18,.36,.18,0,0,-.3],["b",i,0,2.12,-.06,.14,.3,.7]],right:[["c",Ti,.12,.1,.26,.11,1.3,.11,.5],["b","#62646f",.12,.68,.58,.62,.4,.42,.5]],left:[["b",Te(i),-.16,-.02,.32,.92,1.25,.12],["b",i,-.16,-.02,.39,.68,1,.08],["i",ve,-.16,-.02,.46,.36]]}),i=>Ye(i,{torso:"#d98c4a",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:Te(i),extra:[...qn(1.6,.42,.18),["s","#8a3d12",0,1.2,.3,.6,.4,.4],["s","#8a3d12",0,1.68,-.12,.8,.4,.7],["b",i,0,.95,.06,.95,.16,.7,0,0,.5],["s","#7a7f8c",-.5,1.06,0,.42],["s","#7a7f8c",.5,1.06,0,.42]],right:[["t",Ti,.1,.25,.34,.36,1.3,.36,2.7],["i","#8b8f99",.1,.78,.56,.5]]}),i=>Ye(i,{torso:i,cape:1,leg:Te(i),extra:[["k","#fff",0,1.02,.34,.5,.7,.3,3.14],["k",i,0,2.1,-.08,.82,1,.82,-.2],["c","#ffe27a",0,1.68,0,.9,.12,.86],["i","#ffe27a",0,1.95,.3,.2],["t",i,0,.42,0,.95,.55,.85]],right:Rd("#ffe27a",1.7),left:[["i","#ffe27a",-.05,.05,.2,.26]]}),i=>Ye(i,{torso:i,sleeve:i,leg:Te(i),boot:Te(i,.3),cape:1,extra:[["h",i,0,1.42,-.03,1,1.05,.98],["k","#ffe9c4",-.36,1.9,-.05,.18,.55,.18,0,0,.5],["k","#ffe9c4",.36,1.9,-.05,.18,.55,.18,0,0,-.5],["b",ve,0,1.52,.44,.5,.08,.1],["p","#ff7a2f",0,1.95,-.2,.14,.4,.3]],right:[["c","#3a2a20",.05,.1,.3,.09,2,.09,.9],["k","#ff9b2f",.05,.8,1.2,.3,.6,.16,.9]]}),i=>Ye(i,{torso:"#e8a565",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:"#6b4a2b",extra:[...qn(1.58,.42,.18),["s","#f2c14e",0,1.14,.3,.56,.44,.36],["h",i,0,1.46,-.03,.98,.95,.96],["b",ve,0,1.5,.42,.84,.1,.12],["k","#fff3dc",-.56,1.86,0,.22,.6,.22,0,0,.5],["k","#fff3dc",.56,1.86,0,.22,.6,.22,0,0,-.5],["s","#8a6a4a",0,1.02,-.1,1.02,.36,.72],["b",i,0,.5,.02,.8,.3,.66]],right:[["c",Ti,.1,.15,.34,.1,1.5,.1,.5],["b","#dfe7f2",.1,.72,.66,.1,.55,.62,.5],["b",ve,.1,.7,.5,.14,.2,.2,.5]]}),i=>Ye(i,{torso:i,sleeve:i,hand:"#5a4632",leg:"#4a4560",extra:[["h","#7a5230",0,1.42,-.03,.98,.9,.96],["c","#7a5230",0,1.44,.02,1.02,.08,1],["c",ve,-.19,1.66,.4,.3,.12,.3,1.35],["c",ve,.19,1.66,.4,.3,.12,.3,1.35],["c","#9fe4ff",-.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#9fe4ff",.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#c93a2a",0,.95,-.46,.5,.8,.5],["c","#3a3550",0,1.1,-.46,.54,.1,.54],["b","#5a4632",0,.62,.3,.6,.5,.1]],left:[["s","#3a3550",-.05,-.05,.3,.56],["c",Ti,-.05,.28,.3,.12,.16,.12],["i","#ffb13b",-.05,.42,.3,.18]]}),i=>Ye(i,{torso:"#2a2433",skin:"#efe6f7",hand:"#efe6f7",sleeve:"#2a2433",leg:"#2a2433",noeyes:1,cape:1,extra:[...hi(1.42,.4,.18,.17,"#ff2f4f"),...qn(1.58,.42,.18),["h","#1d1826",0,1.46,-.07,.98,.98,.94],["p","#1d1826",0,1.66,.3,.4,.4,.24,3.14],["b",i,-.42,1.16,-.2,.1,.8,.56,0,.5,.35],["b",i,.42,1.16,-.2,.1,.8,.56,0,-.5,-.35],["b",i,0,.55,-.42,1.05,1,.1,.2],["k","#fff",-.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["k","#fff",.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["b",i,0,.84,.3,.26,.4,.08],["i","#ff2f4f",0,1,.36,.16]],right:[["k","#fff",.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",.14,-.32,.32,.08,.34,.08,1.5]],left:[["k","#fff",-.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",-.14,-.32,.32,.08,.34,.08,1.5]]}),i=>Ye(i,{torso:i,sleeve:i,leg:"#fff6dc",boot:ve,hand:"#fff6dc",cape:1,extra:[...qn(1.58,.42,.18,"#fff"),["s","#fff",0,1.1,.3,.62,.6,.34],["c",ve,0,1.76,0,.82,.22,.8],...[0,1,2,3,4].map(t=>["k",ve,Math.sin(t*1.257)*.34,1.98,Math.cos(t*1.257)*.33,.2,.36,.2]),["i","#5fd8ff",0,1.78,.42,.18],["s","#fff6dc",0,1,-.02,1.1,.34,.86],["b",ve,0,.66,.34,.2,.6,.08],["b","#fff6dc",0,.6,-.45,1.1,1.05,.08,.2]],right:[["b","#fff3a8",.05,.55,.3,.2,1.4,.08,.5],["b",ve,.05,-.1,.12,.5,.12,.14,.5]],left:[["s",ve,-.05,-.05,.3,.36],["b","#fff",-.05,.2,.3,.08,.2,.08]]}),i=>Ye(i,{torso:i,sleeve:i,skin:"#ff9b2f",hand:"#ffd23b",leg:"#ff7a1f",boot:"#ffd23b",extra:[...qn(1.6,.42,.18),["k","#ffe27a",0,1.28,.5,.24,.36,.22,1.7],["h",i,0,1.46,-.06,.98,.9,.94],["p","#ff5a1f",0,2.08,-.02,.26,.75,.3,-.2],["p","#ffd23b",-.2,1.98,-.1,.2,.55,.24,-.2,0,.4],["p","#ffd23b",.2,1.98,-.1,.2,.55,.24,-.2,0,-.4],["s","#ffe27a",0,.82,.28,.5,.5,.24],...[-1,1].flatMap(t=>[["p",i,t*.72,1.18,-.36,.42,1.3,.16,0,0,t*-.95],["p","#ff7a1f",t*.74,.9,-.38,.36,1.1,.14,0,0,t*-1.45],["p","#ffd23b",t*.6,.66,-.38,.28,.8,.12,0,0,t*-1.95]]),["p","#ff7a1f",0,.42,-.55,.3,.9,.14,-2.4],["p","#ffd23b",-.2,.42,-.5,.22,.7,.12,-2.4,0,.3],["p","#ffd23b",.2,.42,-.5,.22,.7,.12,-2.4,0,-.3]]}),i=>Ye(i,{torso:i,sleeve:i,leg:Te(i),hand:"#fff",extra:[...qn(1.6,.42,.18,"#fff"),["k","#fff",0,1.04,.34,.52,.5,.3,3.14],["c","#2a2350",0,1.76,0,1.2,.08,1.15],["c","#2a2350",0,2.08,0,.74,.6,.72],["c",i,0,1.86,0,.78,.14,.76],["t",i,0,.42,0,.95,.55,.85],["b","#5fe0c8",0,.72,.33,.16,.56,.08],["c",ve,0,1.2,-.5,1.5,.1,1.5,1.57],["c","#fff6dc",0,1.2,-.57,1.2,.06,1.2,1.57,0,0,1],["b","#1b1330",0,1.4,-.62,.08,.44,.04,0,0,0,1],["b","#1b1330",.14,1.2,-.62,.32,.08,.04,0,0,0,1]],right:[["c","#2a2350",.05,.05,.24,.09,1.7,.09],["c",ve,.05,.84,.24,.4,.07,.4],["k","#5fe0c8",.05,1,.24,.34,.3,.34,3.14],["k","#5fe0c8",.05,1.24,.24,.34,.3,.34],["c",ve,.05,1.42,.24,.4,.07,.4]]})],Xn=(i,t,e,n=.3)=>({legL:{p:[-t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]},legR:{p:[t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]}}),Cd=(i,t,e,n,s)=>({legL:{p:[0,e,0],g:[["c",i,-t,-e/2,n,s,e,s],["c",i,t,-e/2,-n,s,e,s]]},legR:{p:[0,e,0],g:[["c",i,t,-e/2,n,s,e,s],["c",i,-t,-e/2,-n,s,e,s]]}}),rn=(i,t,e,n,s,r=[],a=[])=>({armL:{p:[-t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...a]},armR:{p:[t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...r]}}),Id=(i,t=[],e=[],n=[])=>({body:{p:[0,0,0],g:[["s","#f3ecd8",0,1.22,.02,.68,.64,.62],...hi(1.25,.3,.14,.19,"#2a1a30"),["b","#2a1a30",0,1.02,.28,.26,.06,.06,0,0,0,1],["c","#f3ecd8",0,.68,0,.12,.5,.12],["c","#f3ecd8",0,.8,0,.46,.1,.3],["c","#f3ecd8",0,.64,0,.4,.1,.26],...t]},...rn("#f3ecd8",.34,.86,.34,.1,e,n),...Xn("#f3ecd8",.14,.42,.1)}),R1={champi:()=>({hop:1,body:{p:[0,0,0],g:[["t","#ffeccf",0,.4,0,.8,.8,.75],...pn(.48,.33,.15),...qn(.68,.36,.15),["h","#ff5d6c",0,.72,0,1.5,1.25,1.5],["s","#fff",.34,1.12,.3,.28,.16,.28,.6,0,-.6],["s","#fff",-.4,1.06,.15,.32,.18,.32,.2,0,.7],["s","#fff",0,1.3,-.1,.3,.12,.3]]}}),gobelin:()=>({body:{p:[0,0,0],g:[["s","#7a4b2a",0,.58,0,.6,.6,.5],["s","#6fce3f",0,1.08,.02,.74,.64,.66],...pn(1.12,.32,.16,.13,"#7a1020"),["k","#6fce3f",-.52,1.14,0,.2,.55,.16,0,0,1.35],["k","#6fce3f",.52,1.14,0,.2,.55,.16,0,0,-1.35],["k","#5ab532",0,1.02,.42,.14,.3,.14,1.5]]},...rn("#6fce3f",.36,.76,.28,.15,[["i","#b9b3a6",0,-.3,.24,.3]]),...Xn("#7a4b2a",.16,.32,.2)}),ours:()=>({body:{p:[0,0,0],g:[["s","#8a5532",0,.98,-.1,1.35,1.15,1.75],["s","#9c6440",0,1.3,.78,.96,.88,.86],["s","#d9a878",0,1.14,1.16,.5,.4,.4],["q","#1b1330",0,1.26,1.36,.2,.15,.14,0,0,0,1],...pn(1.46,1.12,.2,.11),...qn(1.62,1.12,.2),["s","#8a5532",-.38,1.7,.66,.32],["s","#8a5532",.38,1.7,.66,.32]]},...Cd("#754627",.44,.55,.5,.38)}),magebois:()=>({body:{p:[0,0,0],g:[["k","#3f7d3a",0,.8,0,1.15,1.6,1.05],["s","#e8c39a",0,1.4,.06,.64,.6,.6],...pn(1.44,.32,.14,.1),["k","#f3f0e4",0,1.02,.28,.5,.7,.25,3.14],["k","#5a3b22",0,1.98,-.04,.9,.8,.9,-.12],["c","#5a3b22",0,1.64,0,1.15,.07,1.1],["s","#ffd23b",.36,1.72,.3,.18]]},...rn("#3f7d3a",.42,1.08,.36,.2,[["c","#7a4b2a",0,-.3,.24,.09,1.7,.09],["i","#ffd23b",0,.62,.24,.36]])}),arbre:()=>({body:{p:[0,0,0],g:[["t","#7a4f2c",0,1.3,0,1.7,2.6,1.5],...hi(1.9,.56,.3,.3,"#ffd23b"),["b","#2a1810",0,1.35,.68,.7,.2,.16,0,0,0,1],...qn(2.14,.6,.3,"#4a2d18"),["s","#3fa84a",0,3.4,0,2.5,1.7,2.3],["s","#56c25c",-.85,3,.3,1.5,1.2,1.4],["s","#56c25c",.85,3.1,.2,1.5,1.2,1.4],["s","#6fd66b",0,3.9,.3,1.4,1,1.3],["s","#ff5d6c",.5,3.3,1,.26],["s","#ff5d6c",-.6,3.6,.8,.26]]},...rn("#7a4f2c",.95,1.9,1.1,.36),...Xn("#66401f",.42,.5,.6)}),spectre:()=>({float:1,body:{p:[0,.3,0],g:[["h","#d7f5ee",0,1,0,1.15,1.7,1.05],["c","#d7f5ee",0,.78,0,1.15,.5,1.05],["k","#b2e6dc",-.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",0,.38,.2,.4,.5,.4,3.14],...hi(1.3,.42,.2,.27,"#1f6f6a"),["s","#1f6f6a",0,.98,.48,.22,.3,.1,0,0,0,1]]},...rn("#d7f5ee",.6,1.2,.5,.2)}),golem:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,2.3,0,3.1,2.5,2.3],["i","#a3a9b8",0,3.55,.5,1.5,1.35,1.35],...hi(3.62,1.12,.28,.32,"#ffd23b"),["b","#4a4f5e",0,3.2,1.08,.7,.16,.2],["s","#58b04e",-.8,3.3,-.1,1.2,.5,1.1],["s","#58b04e",.95,3.2,0,1,.45,1],["i","#747a8a",-.5,2,.85,.8],["i","#ffd23b",.35,2.2,1,.5]]},...rn("#8d93a3",1.65,2.9,1.5,.75),...Xn("#747a8a",.65,1.2,.85)}),boss:()=>({body:{p:[0,0,0],g:[["i","#7d8496",-.45,2.7,0,3,3,2.7],["i","#4a2f3d",.55,2.7,0,2.9,2.9,2.6],["s","#58b04e",-1,3.7,-.1,1.6,.7,1.5],["i","#ff7a1f",.9,2.7,1,.7],["i","#ff7a1f",1.2,1.9,.8,.5],["i","#ffb13b",.3,2.2,1.15,.45],["i","#9aa1b3",0,4.35,.5,1.9,1.6,1.7],["s","#fff",0,4.45,1.25,.8,.8,.4,0,0,0,1],["s","#ff2f3f",0,4.45,1.42,.46,.5,.24,0,0,0,1],["q","#1b1330",0,4.45,1.53,.2,.34,.12,0,0,0,1],["b","#3a3550",0,4.95,1.2,1.2,.22,.3,.2],["b","#2a1810",0,3.85,1.2,.9,.18,.2,0,0,0,1],["k","#ffe9c4",-.95,5.1,.3,.4,1.3,.4,0,0,.55],["k","#ffe9c4",.95,5.1,.3,.4,1.3,.4,0,0,-.55],["p","#ffcb2e",0,5.45,.3,.6,.8,.6]]},...rn("#7d8496",1.9,3.5,1.9,.85,[["i","#ff7a1f",0,-1.9,.3,1]],[["s","#58b04e",0,-.3,0,1.1,.7,1.1]]),...Xn("#5a5f70",.8,1.4,1)}),golemin:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,1.05,0,1.5,1.4,1.2],["i","#a3a9b8",0,1.72,.22,.85,.75,.75],...hi(1.76,.56,.16,.19,"#ffd23b"),["s","#58b04e",.2,1.62,-.25,.8,.4,.7]]},...rn("#8d93a3",.82,1.35,.6,.36),...Xn("#747a8a",.32,.5,.4)}),diablotin:()=>({body:{p:[0,0,0],g:[["s","#ff5a36",0,.56,0,.6,.6,.5],["s","#ff5a36",0,1.02,.02,.74,.66,.66],...pn(1.06,.32,.15,.13,"#5a0f00"),...qn(1.26,.3,.15),["k","#ffd23b",-.24,1.45,0,.16,.4,.16,0,0,.35],["k","#ffd23b",.24,1.45,0,.16,.4,.16,0,0,-.35],["p","#b32814",-.5,.85,-.26,.7,.5,.08,0,0,1.2],["p","#b32814",.5,.85,-.26,.7,.5,.08,0,0,-1.2],["k","#b32814",0,.4,-.45,.14,.5,.14,-1.9]]},...rn("#ff5a36",.36,.72,.28,.14,[["c","#3a2a20",0,-.2,.3,.06,.9,.06,.6],["p","#ffd23b",0,.2,.56,.3,.3,.08,.6]]),...Xn("#b32814",.16,.32,.18)}),sqarcher:()=>Id(0,[["h","#6b3a3a",0,1.26,-.05,.8,.8,.74]],[],[["o","#7a4b2a",0,-.3,.24,.8,1.5,.5,0,1.57]]),scorpion:()=>({body:{p:[0,0,0],g:[["s","#7b3fa0",0,.5,0,1.2,.62,1.6],["s","#8f4dbb",0,.55,.7,.85,.55,.6],...pn(.76,.88,.17,.12,"#c2003a"),["s","#7b3fa0",0,.7,-.95,.5],["s","#7b3fa0",0,1.15,-1.15,.44],["s","#7b3fa0",0,1.6,-1,.4],["k","#a6e22e",0,1.8,-.66,.32,.65,.32,1.9]]},armL:{p:[-.55,.5,.6],g:[["c","#7b3fa0",-.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",-.14,0,.66,.5,.34,.56]]},armR:{p:[.55,.5,.6],g:[["c","#7b3fa0",.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",.14,0,.66,.5,.34,.56]]},...Cd("#5c2c7a",.66,.42,.28,.14)}),golave:()=>({body:{p:[0,0,0],g:[["i","#4a3440",0,1.3,0,1.8,1.7,1.4],["i","#ff7a1f",0,1.3,.1,1.5,1.5,1.35,.5,.6,0,1],["i","#5a4050",0,2.08,.25,.9,.8,.8],...hi(2.12,.62,.17,.24,"#ffe14a"),["k","#ff9b2f",0,2.55,.1,.4,.6,.4]]},...rn("#4a3440",.98,1.7,.8,.42,[["s","#ff7a1f",0,-.8,.16,.55]],[["s","#ff7a1f",0,-.8,.16,.55]]),...Xn("#4a3440",.36,.62,.5)}),troll:()=>({body:{p:[0,0,0],g:[["s","#d6362b",0,1.6,0,1.75,1.7,1.3],["s","#f0a07a",0,1.45,.32,1.15,1.1,.8],["s","#d6362b",0,2.55,.22,1,.9,.9],...pn(2.65,.62,.2,.13),...qn(2.86,.6,.22),["k","#fff",-.22,2.36,.62,.14,.32,.14],["k","#fff",.22,2.36,.62,.14,.32,.14],["s","#d6362b",0,2.48,.7,.3,.24,.3],["k","#2a1512",0,3.1,.1,.4,.6,.8],["c","#5a3b22",0,.95,0,1.4,.3,1.05]]},...rn("#d6362b",1.02,2.1,.95,.4,[["t",Ti,0,-.7,.7,.45,1.6,.45,-1.2]]),...Xn("#a82318",.42,.85,.5)}),necro:()=>({body:{p:[0,0,0],g:[["k","#3a2358",0,.9,0,1.3,1.8,1.15],["s","#d8e8c8",0,1.62,.1,.6,.62,.56],...hi(1.66,.36,.13,.19,"#c04bff"),["h","#3a2358",0,1.58,-.04,.92,1.15,.88],["k","#c04bff",-.42,2.1,0,.14,.5,.14,0,0,.5],["k","#c04bff",.42,2.1,0,.14,.5,.14,0,0,-.5]]},...rn("#3a2358",.48,1.2,.4,.22,[["c","#2a1a30",0,-.3,.24,.09,1.9,.09],["s","#7dff6b",0,.74,.24,.4]])}),zombie:()=>({body:{p:[0,0,0],g:[["s","#5a6b7a",0,.68,0,.6,.66,.46],["s","#9bc27a",0,1.22,.04,.68,.64,.62],...pn(1.26,.32,.15,.11,"#8a1020"),["b","#4a2030",0,1.02,.32,.3,.1,.06,0,0,0,1]]},...rn("#9bc27a",.38,.9,.36,.15),...Xn("#3a4450",.16,.4,.2)}),chevalier:()=>({body:{p:[0,0,0],g:[["s","#2b2b3a",0,1.5,0,1.4,1.4,1.05],["s","#3a3a4e",0,2.35,.06,.95,.95,.92],["b","#ff2f2f",0,2.38,.5,.6,.13,.1,0,0,0,1],["k","#ff2f2f",-.55,2.8,0,.26,.85,.26,0,0,.7],["k","#ff2f2f",.55,2.8,0,.26,.85,.26,0,0,-.7],["s","#454560",-.8,1.95,0,.7],["s","#454560",.8,1.95,0,.7],["b","#8a1020",0,1.35,-.56,1.2,1.8,.1,.15],["i","#ff2f2f",0,1.6,.5,.3]]},...rn("#2b2b3a",.86,1.9,.75,.34,[["b","#6a6a86",0,-.2,.95,.1,.34,2.1,-.35],["b","#ff2f2f",0,-.62,.2,.5,.12,.14]]),...Xn("#2b2b3a",.36,.85,.42)}),squel:i=>Id(i,[["h",i,0,1.3,-.02,.8,.66,.74],["b",i,0,.72,.02,.5,.42,.34]],[["b","#cfd9e8",0,-.1,.4,.06,.12,.8,-.3]]),dragon:i=>({float:1,body:{p:[0,.7,0],g:[["s",i,0,1,-.1,1.1,.95,1.7],["s","#ffd08a",0,.85,.15,.8,.7,1.2],["s",i,0,1.62,.95,.8,.72,.9],["s",i,0,1.5,1.4,.5,.36,.55],...pn(1.8,1.28,.22,.13),["k","#ffe9c4",-.26,2.1,.7,.16,.5,.16,-.6],["k","#ffe9c4",.26,2.1,.7,.16,.5,.16,-.6],["c","#ffe27a",0,1.36,.5,.62,.16,.6,.8],["k",i,0,.9,-1.35,.5,1.3,.45,-1.7]]},armL:{p:[-.5,1.75,-.1],wing:1,g:[["b",Te(i),-.85,.1,0,1.6,.07,.9,0,.2,-.2]]},armR:{p:[.5,1.75,-.1],wing:1,g:[["b",Te(i),.85,.1,0,1.6,.07,.9,0,-.2,.2]]}}),tourelle:i=>({body:{p:[0,0,0],g:[["c","#62646f",-.4,.3,.3,.16,.7,.16,.4,0,-.4],["c","#62646f",.4,.3,.3,.16,.7,.16,.4,0,.4],["c","#62646f",0,.3,-.42,.16,.7,.16,-.5],["s",i,0,.95,0,1,.8,1],["c",ve,0,.95,0,1.06,.12,1.06],["c","#3a3550",-.2,1.05,.66,.22,.8,.22,1.57],["c","#3a3550",.2,1.05,.66,.22,.8,.22,1.57],["s","#c93a2a",0,1.42,-.05,.26]]}}),soldat:i=>Ye(i,{torso:i,leg:"#6b5a4a",extra:[["h","#b9c3d3",0,1.42,-.02,.98,.9,.94],["k",i,0,1.98,0,.14,.3,.14]],right:[["c",Ti,.05,.1,.3,.07,1.9,.07,.6],["k",zl,.05,.86,.84,.18,.4,.1,.6]]}),cheval:i=>({body:{p:[0,0,0],g:[["b",i,0,1.75,-.2,1.62,.8,1.3],["b","#b9793f",0,1.7,-.1,1.5,1.2,2.6],["b","#a5672f",0,1.7,-.1,1.56,.12,2.66],["b","#b9793f",0,2.6,1.05,.7,1.7,.7,.45],["b","#c98a4d",0,3.3,1.6,.66,.6,1.2,.25],...pn(3.45,1.95,.3,.13),["b",i,0,2.9,.72,.2,1.6,.3,.45],["p","#c98a4d",-.2,3.75,1.2,.2,.4,.16],["p","#c98a4d",.2,3.75,1.2,.2,.4,.16],["b",i,0,2.36,-.2,1.2,.12,1.3],["b","#8a5228",0,1.7,-1.5,.3,1.2,.2,.3],["b","#8a5228",-.55,.85,.9,.3,.9,.3],["b","#8a5228",.55,.85,.9,.3,.9,.3],["b","#8a5228",-.55,.85,-1.1,.3,.9,.3],["b","#8a5228",.55,.85,-1.1,.3,.9,.3]]},legL:{p:[0,.4,.9],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",ve,0,0,0,1.86,.14,.14]]},legR:{p:[0,.4,-1.1],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",ve,0,0,0,1.86,.14,.14]]}}),coeur:i=>({body:{p:[0,0,0],g:[["c","#c9c2b4",0,.25,0,3.4,.5,3.4],["c","#e6dfd0",0,.6,0,2.5,.4,2.5],["c",i,0,.82,0,2,.12,2]]},armL:{p:[0,2.3,0],gem:1,g:[["p",i,0,.75,0,1.7,1.5,1.7],["p",i,0,-.6,0,1.7,1.2,1.7,3.14],["p","#fff",-.2,.8,.3,.5,.8,.3,0,0,0,1]]}}),frog:()=>({hop:1,body:{p:[0,0,0],g:[["s","#58d66d",0,.42,0,.9,.7,.85],["s","#58d66d",-.24,.84,.2,.34],["s","#58d66d",.24,.84,.2,.34],...pn(.88,.32,.24,.12),["b","#1f7a33",0,.42,.42,.5,.05,.06,0,0,0,1],["s","#46b85a",-.44,.2,.1,.3,.3,.5],["s","#46b85a",.44,.2,.1,.3,.3,.5]]}})},Pd=new Map;function Hh(i,t){let e=i+"|"+t,n=Pd.get(e);if(n)return n;let s=t<2?Qe[t]:"#c04bff",r=typeof i=="number"?A1[i](s):R1[i](s);n={parts:{},hop:r.hop,float:r.float};for(let a of["body","armL","armR","legL","legR"])r[a]&&(n.parts[a]={geo:Hl(r[a].g,i==="golem"||i==="boss"||i==="cheval"||i==="arbre"?.06:.042),p:r[a].p,wing:r[a].wing,wheel:r[a].wheel,gem:r[a].gem});return Pd.set(e,n),n}var ui={tree:i=>[["t","#8a5a34",0,.7,0,.8,1.4,.8],["s",i<.5?"#2fa457":"#3bb562",0,2,0,2.3,1.7,2.3],["s",i<.5?"#45bd68":"#56cc74",.1,2.8,.05,1.6,1.3,1.6]],mush:()=>[["t","#fff0d8",0,.7,0,.8,1.4,.8],["h","#b45bff",0,1.3,0,2.3,1.9,2.3],["s","#fff",.5,1.95,.5,.4,.2,.4,.6,0,-.5],["s","#fff",-.5,1.9,.4,.45,.2,.45,.4,0,.6]],rock:i=>[["i","#8d93a3",0,.75,0,2.3,1.9,2.2,i*3,i*6,0],["i","#a3a9b8",.3,1.25,.2,1.2,1,1.1,i,i*4,1]],basalt:i=>[["c","#4b3b4a",0,.8+i*.3,0,1.3,1.6+i*.6,1.3,0,i*6],["c","#5f4c5e",-.62,.55,.4,.9,1.1,.9,0,i*3],["c","#3d303d",.55,.65,-.45,.95,1.3,.95]],crystal:i=>[["p","#ff4d5e",0,.95,0,1,2.3,1,.1,i*6,.1],["p","#ff7a6b",.5,.6,.4,.65,1.4,.65,.3,i,-.4],["p","#d62f4c",-.5,.6,.2,.6,1.3,.6,.1,i,.45],["i","#4b3b4a",0,.2,0,2,.7,2]],wall:()=>[["b","#d9d1c0",0,.8,0,2,1.6,2],["b","#efe8d8",0,1.68,0,2.1,.22,2.1]],brick:()=>[["b","#e0b070",0,.7,0,2,1.4,2],["b","#f4cd92",0,1.46,0,2.08,.2,2.08]],bush:()=>[["s","#5fd045",-.45,.5,.35,1.25,1.15,1.2],["s","#52bd3c",.5,.45,-.3,1.3,1.1,1.25],["s","#74e056",.35,.55,.5,1.05,1.1,1],["s","#4bb238",-.5,.5,-.45,1.15,1.15,1.1]],dry:()=>[["s","#d98a3a",-.45,.5,.35,1.25,1.1,1.2],["s","#c4742c",.5,.45,-.3,1.3,1.05,1.25],["s","#eba24e",.35,.55,.5,1.05,1.05,1],["s","#b5681f",-.5,.5,-.45,1.15,1.1,1.1]]};var Nd=new ie,Gh=new Ke,Ud=new F,Fd=new F,ar=new Ht,Od=new F(0,1,0),C1=new Ke,ms=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},I1=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e,P1={5:1.25,6:1.35,12:1.22},Gl=class{constructor(t,e){let n=this.r=new Dl({canvas:t,antialias:!0,powerPreference:"high-performance"});this.labels=e,this.scene=new zs,this.scene.background=new Ht("#2a1f45"),this.cam=new Xe(34,2,5,70),this.look=new F,this.shake=0,this.scene.add(new Ys("#ffffff","#8a7fb0",2.3));let s=new Zs("#fff1d0",1.7);s.position.set(-5,10,6),this.scene.add(s),this.mat=new Bi({vertexColors:!0}),this.white=new Mn({color:"#fff"}),this.ghost=new Bi({vertexColors:!0,transparent:!0,opacity:.4}),this.ice=new Bi({vertexColors:!0,color:"#8fd4ff",emissive:"#1f5f9f"}),this.gold=new Bi({vertexColors:!0,emissive:"#8a6a10"}),this.pace=new wa(window.devicePixelRatio||1),this.objs=new Map,this.shots=new Map,this.fx=[],this.zo=new Map,this.dmg=[],this.time=0,this.wait=[],this.ground(),this.decor(),this.pools(),this.resize(),addEventListener("resize",()=>{this.pace.calm(),this.resize()})}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.pace.pr),this.r.setSize(t,e,!1);let n=t/e;this.cam.aspect=n,this.dist=n>1.9?22:n>1.4?24:n>.9?27:36,this.cam.updateProjectionMatrix()}ground(){let t=[],e=[],n=[],s=[],r=(o,l,c,h,f,u,d,m)=>{o.push(c,d,h,c,d,h+u,c+f,d,h,c+f,d,h,c,d,h+u,c+f,d,h+u),ar.set(m);for(let b=0;b<6;b++)l.push(ar.r,ar.g,ar.b)};for(let o=0;o<54;o++)for(let l=0;l<50;l++){let c=je[o*50+l];if(c===9)continue;let h=-50+l*2,f=-34+o*2,u=o+l&1,d=h+1,m=f+1,b;if(o>=34?b=u?"#f0cf8e":"#e8c47f":Math.abs(d)>37&&Math.abs(m)<9?b=u?"#dcd3c2":"#d2c8b5":Math.abs(m)<3?b=u?"#e9c98f":"#e2bf82":Math.abs(m)<9?b=u?"#a4e066":"#99d75c":m<0?b=u?"#6fcf6a":"#64c561":b=u?"#8f6a72":"#856069",c===3){let g=m>0;r(t,e,h,f,2,2,0,g?"#5a3b45":"#3f9a63");let x=(A,p)=>bn(d+A,m+p)===3?0:.22,v=x(-2,0),_=x(2,0),M=x(0,-2),R=x(0,2);r(n,s,h+v,f+M,2-v-_,2-M-R,.02,g?u?"#ff8a1f":"#ff7a14":u?"#4fc8f0":"#43bdea"),ms(o,l)>.4&&r(n,s,h+.5+ms(l,o)*.5,f+.7,.6,.16,.03,g?"#ffd23b":"#d5f6ff")}else{r(t,e,h,f,2,2,0,b);let g=ms(l,o);if(c===0&&g>.84&&o<34&&Math.abs(m)>3){let x=h+.3+ms(o,l+9)*1.2,v=f+.3+ms(o+5,l)*1.2,_=m<0?g>.93?"#ffe45c":"#8be07a":m>9?g>.95?"#ff9b3b":"#6f4d58":"#c5ef7c";r(t,e,x,v,.22,.22,.015,_),r(t,e,x+.3,v+.14,.16,.16,.015,_)}}}let a=(o,l,c)=>{let h=new Pe;h.setAttribute("position",new qt(o,3)),h.setAttribute("color",new qt(l,3));let f=new Se(h,c);return f.matrixAutoUpdate=!1,this.scene.add(f),f};for(let[o,l,c]of[[-52,34,"#3f9a4d"],[-18,36,"#7cbd4a"],[18,22,"#5a414b"]])for(let h of[-72,50])r(t,e,h,o,22,l,-.02,c);r(t,e,-72,-52,144,18,-.03,"#3f9a4d"),r(t,e,-72,34,144,8,-.03,"#5a414b"),a(t,e,new Mn({vertexColors:!0})),this.liquid=a(n,s,new Mn({vertexColors:!0}));for(let o of[0,1]){let l=new Se(new Oi(9.3,9.6,56),new Mn({color:Qe[o]}));l.rotation.x=-Math.PI/2,l.position.set(o?43:-43,.03,0),this.scene.add(l)}}decor(){let t=r=>r.map(a=>a[0]==="s"?["q",...a.slice(1)]:a),e=new Map,n={},s=(r,a,o,l,c)=>{let h=r+"|"+Math.floor((a+50)/20)+"|"+Math.floor((o+34)/17),f=e.get(h);f||e.set(h,f=[]),f.push([a,o,l,c])};for(let[r,a,o]of[["tree",ui.tree,2],["mush",ui.mush,1],["rock",ui.rock,2],["basalt",ui.basalt,2],["crystal",ui.crystal,2],["wall",ui.wall,1],["brick",ui.brick,1],["bush",ui.bush,1],["dry",ui.dry,1]])for(let l=0;l<o;l++)n[r+l]=Hl(t(a(l?.8:.2)),r==="wall"||r==="brick"?.035:.055);for(let r=0;r<54;r++)for(let a=0;a<50;a++){let o=je[r*50+a];if(o!==1&&o!==2)continue;let l=-50+a*2+1,c=-34+r*2+1,h=ms(a,r),f=h>.5?1:0,u=Math.floor(h*40)*.7;if(o===2){s(c>9&&r<34?"dry0":"bush0",l,c,.96,0);continue}r>=34?s("brick0",l,c,1,0):Math.abs(l)>38&&Math.abs(c)<11?s("wall0",l,c,1,0):c<-9?h>.86?s("mush0",l,c,.95,u):h<.12?s("rock"+f,l,c,.95,u):s("tree"+f,l,c,.95+h*.15,u):c>9?h>.75?s("crystal"+f,l,c,.95,u):s("basalt"+f,l,c,1+h*.1,u):s("rock"+f,l,c,.95,u)}for(let r=-4;r<38;r++)for(let a=-6;a<56;a++){if(r>=0&&r<34&&a>=0&&a<50)continue;let o=-50+a*2+1,l=-34+r*2+1,c=ms(a+60,r+60);c<.35||(Math.abs(l)<10?s("rock"+(c>.7?1:0),o,l,1,c*6):l<0?s("tree"+(c>.7?1:0),o,l,1.05,c*6):s("basalt"+(c>.7?1:0),o,l,1.05,c*6))}for(let[r,a]of e){let o=new Hs(n[r.split("|")[0]],this.mat,a.length);a.forEach(([l,c,h,f],u)=>o.setMatrixAt(u,Nd.compose(Ud.set(l,0,c),Gh.setFromAxisAngle(Od,f),Fd.setScalar(h)))),o.computeBoundingSphere(),o.matrixAutoUpdate=!1,this.scene.add(o)}}pools(){let t=(r,a,o,l=0)=>{let c=new Hs(r,a,o);return c.frustumCulled=!1,c.count=0,c.renderOrder=l,c.instanceMatrix.setUsage(hh),c.setColorAt(0,ar.set("#fff")),this.scene.add(c),c},e=r=>r.rotateX(-Math.PI/2),n=r=>new Mn(r);this.shadow=t(e(new Gs(1,16)),n({color:"#1b1330",transparent:!0,opacity:.28,depthWrite:!1}),96,1),this.rings=t(e(new Oi(.86,1.08,24)),n({depthWrite:!1,transparent:!0,opacity:.95}),8,2),this.bar=t(new Fi(1,1),n({depthTest:!1,transparent:!0}),260,20),this.parts=t(new ls(.5,0),n({}),180),this.bullet=t(new kn(.5,8,6),n({}),80),this.bulletIn=t(new kn(.5,6,5),n({color:"#1b1330",side:ke}),80),this.P=[],this.domeG=new kn(1,24,8,0,Math.PI*2,0,Math.PI/2),this.disc=e(new Gs(1,36)),this.ringG=e(new Oi(.9,1,36)),this.rect=e(new Fi(1,1)).translate(.5,0,0);let s=new Xs;s.moveTo(0,-.5),s.lineTo(.86,-.5),s.lineTo(.86,-.5),s.lineTo(1,0),s.lineTo(.86,.5),s.lineTo(0,.5),this.arrow=e(new Wr(s)),this.aimM=new Se(this.arrow,n({color:"#fff",transparent:!0,opacity:.35,depthWrite:!1})),this.aimC=new Se(this.disc,this.aimM.material),this.aimM.renderOrder=this.aimC.renderOrder=3,this.aimM.visible=this.aimC.visible=!1,this.scene.add(this.aimM,this.aimC),this.num=[];for(let r=0;r<26;r++){let a=document.createElement("b");a.className="dmg",this.labels.append(a),this.num.push({e:a,t:0})}this.ni=0,this.names=[0,1,2,3].map(()=>{let r=document.createElement("div");return r.className="name",this.labels.append(r),r})}put(t,e,n,s,r,a,o,l,c){if(t.count>=t.instanceMatrix.count)return;let h=t.count++;t.setMatrixAt(h,Nd.compose(Ud.set(e,n,s),l||C1,Fd.set(r,a,o))),c&&t.setColorAt(h,ar.set(c))}burst(t,e,n,s,r=8,a=4,o=.3){for(;r-- >0;){this.P.length>175&&this.P.shift();let l=Math.random()*6.3,c=a*(.4+Math.random()*.7);this.P.push({x:t,y:e,z:n,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:2+Math.random()*a,c:Array.isArray(s)?s[Math.random()*s.length|0]:s,s:o*(.6+Math.random()*.7),t:0,l:.35+Math.random()*.3})}}flat(t,e,n,s,r){this.fx.length>36&&this.kill(this.fx.shift());let a=new Se(t,new Mn({color:e,transparent:!0,opacity:n,depthWrite:!1}));a.renderOrder=3,a.position.y=.06,this.scene.add(a);let o={m:a,t:0,life:s,f:r,o:n};return r(o,0),this.fx.push(o),o}kill(t){this.scene.remove(t.m),t.keep||t.m.material.dispose()}number(t,e,n,s,r){let a=this.num[this.ni=(this.ni+1)%this.num.length];a.t=.7,a.x=t+(Math.random()-.5)*.8,a.y=e,a.z=n,a.e.textContent=s,a.e.className="dmg "+r}pos(t,e){return e<4?t.heroes[e]:t.units.get(e)}event(t,e,n){let[,s,r,a,o,l,c,h,f]=t,u=e.heroes[n];if(this.known(t,n))return!0;if(s==="s"){let d=Math.max(0,e.delay*.4);this.shots.set(r,{x:a,y:o,a:l,v:c,left:h,look:f,x0:a,t:0,to:t[10]??-1})}else if(s==="x"){let d=this.shots.get(r);if(d&&this.burst(a,1,o,Bl[d.look][0],l?12:4,l?5:3,l?.4:.22),l){let m=d?Bl[d.look][0]:"#fff";this.ringFx(a,o,l,m)}this.shots.delete(r)}else if(s==="d"){let d=this.pos(e,r);if(!d)return;this.time-(d.flash||0)>.16&&(d.flash=this.time+.07),(o===n||r===n||o>=0&&Math.hypot(d.x-this.look.x,d.y-this.look.z)<9&&a>200)&&this.number(d.x,2.2+(d.key?ee[d.key].h*.35:.6),d.y,a,r===n?"bad":o===n?a>900?"big":"":"soft"),r===n&&a>d.mhp*.12&&(this.shake=.3)}else if(s==="h"){let d=this.pos(e,r);d&&a>30&&(this.number(d.x,2.6,d.y,"+"+a,"heal"),this.burst(d.x,1,d.y,"#7dff8a",5,2,.22))}else if(s==="k"){let d=a>=200?1:ee[Wn[a]].rk;this.burst(o,1,l,a>=200?["#fff",Qe[this.teams?.[r]??0]]:["#fff","#d9c9ff","#b48cff"],10+d*8,4+d,.35+d*.12),(Wn[a]==="cheval"||Wn[a]==="coeur"||Wn[a]==="boss")&&(this.shake=.8,this.burst(o,2,l,["#ffb13b","#8a5228"],40,8,.6)),this.units?.delete(r)}else if(s==="g")l===n&&this.number(r,1.6,a,"+"+o,"gold"),this.burst(r,1,a,"#ffcb2e",6,3,.2);else if(s==="u"){let d=e.heroes[r];d&&(this.ringFx(d.x,d.y,2,"#ffe27a"),this.burst(d.x,1,d.y,["#ffe27a","#fff"],12,4,.25),r===n&&this.number(d.x,3.2,d.y,"Niveau "+a,"gold"))}else if(s==="c"){let d=e.heroes[r];d&&(this.ringFx(d.x,d.y,2.6,wi[Tn(a)]),this.burst(d.x,1,d.y,[wi[Tn(a)],"#fff"],22,5,.35))}else if(s==="v"){let d=e.heroes[r];d&&this.slash(d,a)}else if(s==="f"){for(let d=0;d<12;d++){let m=o+(Math.random()-.5)*.8,b=7+Math.random()*6;this.P.push({x:r+Math.cos(o)*.8,y:1,z:a+Math.sin(o)*.8,vx:Math.cos(m)*b,vz:Math.sin(m)*b,vy:.6,c:["#ffd23b","#ff8a1f","#ff4d1f"][d%3],s:.3+Math.random()*.4,t:0,l:l/13+.1,nog:1})}this.P.length>175&&this.P.splice(0,this.P.length-175)}else if(s==="l"){let d=t.slice(2);for(let m=0;m+3<d.length;m+=2)this.bolt(d[m],d[m+1],d[m+2],d[m+3])}else if(s==="a"){let d=[["#7dff6b",6],["#c9b28a",16],["#9fe4ff",20],["#fff3a8",16],["#ff7a1f",34],["#b48cff",8],["#ff2f4f",26],["#ff8a1f",14],["#5fe0c8",22]][r];this.ringFx(a,o,l,d[0]),this.burst(a,.5,o,[d[0],"#fff"],d[1],3+l,.3+(r===4?.25:0)),(r===1||r===4)&&Math.hypot(a-this.look.x,o-this.look.z)<14&&(this.shake=Math.max(this.shake,r===4?.7:.4))}else if(s==="o"){let d=e.heroes[r];d&&r!==n&&this.roll(d)}else if(s==="j")this.sword(r,a),this.burst(r,.5,a,["#fff3a8","#ffcb2e"],10,5,.3),this.shake=Math.max(this.shake,.35);else if(s==="w")this.warn(r,a,o,l,c,h,f,t[9]);else if(s==="r")for(let d=1;d<l;d+=1.3)this.burst(r+Math.cos(o)*d,.3,a+Math.sin(o)*d,["#7a4f2c","#58b04e"],3,3,.5)}mineShot(t,e,n){let s=e.count||1;for(let r=0;r<s;r++){let a=n+(r-(s-1)/2)*(e.fan||0),o="p"+(this.pn=(this.pn||0)+1);this.shots.set(o,{x:t.x+Math.cos(a)*t.r0,y:t.y+Math.sin(a)*t.r0,a,v:e.v,left:e.range,look:e.look,t:0,pred:1,pierce:e.pierce,splash:e.splash}),this.wait.push({k:"s",look:e.look,id:o,t:this.time})}}mineHit(t,e,n,s){e.fire?this.event([0,"f",t.x,t.y,n,e.range,-1],{heroes:[]},-1):this.slash(t,e.range*(s?1.25:1)),this.wait.push({k:e.fire?"f":"v",t:this.time})}known(t,e){let n=t[1],s=n==="s"?t[9]:n==="v"?t[2]:n==="f"?t[6]:-1;if(s!==e||s<0||!this.wait.length)return!1;this.wait=this.wait.filter(o=>this.time-o.t<1.2);let r=this.wait.findIndex(o=>o.k===n&&(n!=="s"||o.look===t[8]));if(r<0)return!1;let a=this.wait.splice(r,1)[0];if(n==="s"){let o=this.shots.get(a.id);this.shots.delete(a.id),o&&(o.a+=Math.atan2(Math.sin(t[5]-o.a),Math.cos(t[5]-o.a))*.5,this.shots.set(t[2],o))}return!0}ringFx(t,e,n,s){this.flat(this.ringG,s,.9,.4,(r,a)=>{r.m.position.set(t,.08,e);let o=n*(.3+.7*Math.sqrt(a));r.m.scale.set(o,1,o),r.m.material.opacity=1-a}),this.flat(this.disc,s,.4,.35,(r,a)=>{r.m.position.set(t,.06,e),r.m.scale.set(n,1,n),r.m.material.opacity=.4*(1-a)})}slash(t,e){let n=this.slashG||(this.slashG={}),s=e.toFixed(1),r=n[s]||(n[s]=new Oi(e*.45,e,14,1,-1.1,2.2).rotateX(-Math.PI/2));this.flat(r,"#ffffff",.7,.16,(a,o)=>{a.m.position.set(t.x,.8,t.y),a.m.rotation.y=-t.ang+(o-.5)*.5,a.m.material.opacity=.7*(1-o)})}bolt(t,e,n,s){let a=t,o=e;for(let l=1;l<=5;l++){let c=l/5,h=l<5?1:0,f=t+(n-t)*c+(Math.random()-.5)*h,u=e+(s-e)*c+(Math.random()-.5)*h,d=Math.hypot(f-a,u-o),m=Math.atan2(u-o,f-a),b=a,g=o;this.flat(this.rect,l%2?"#fff":"#8fe9ff",1,.25,(x,v)=>{x.m.position.set(b,1,g),x.m.rotation.y=-m,x.m.scale.set(d,1,.22*(1-v))}),a=f,o=u}this.burst(n,1,s,["#8fe9ff","#fff"],8,4,.25)}warn(t,e,n,s,r,a,o,l){let c=o===2?"#ff2f3f":Qe[o]||"#fff";if(t===0)this.flat(this.disc,c,.2,r,h=>{h.m.position.set(e,.05,n),h.m.scale.set(s,1,s)}),this.flat(this.disc,c,.35,r,(h,f)=>{h.m.position.set(e,.055,n),h.m.scale.set(s*f,1,s*f)}),this.flat(this.ringG,c,.9,r,h=>{h.m.position.set(e,.06,n),h.m.scale.set(s,1,s)});else for(let h of[0,1])this.flat(this.rect,c,h?.35:.2,r,(f,u)=>{f.m.position.set(e,.05+h*.005,n),f.m.rotation.y=-a,f.m.scale.set(s*(h?u:1),1,l*2)})}obj(t,e,n){let s=this.objs.get(t);if(s&&s.key===e&&s.team===n)return s;s&&this.scene.remove(s.g);let r=Hh(e,n),a=new jn;s={g:a,key:e,team:n,m:r,p:{},an:-1,swing:0,ph:Math.random()*6,a:void 0,mats:this.mat};for(let o in r.parts){let l=new Se(r.parts[o].geo,this.mat);l.position.set(...r.parts[o].p),s.p[o]=l,a.add(l)}return this.scene.add(a),this.objs.set(t,s),s}draw(t,e,n,s,r){let a=e.p,o=e.m;e.ph+=n*(s?11:2.6);let l=Math.sin(e.ph);e.a=e.a===void 0?t.ang:I1(e.a,t.ang,Math.min(1,n*16)),e.g.rotation.y=Math.PI/2-e.a;let c=t.anL??t.an;e.an!==c&&(e.an>=0&&(e.swing=1),e.an=c),e.swing=Math.max(0,e.swing-n*4.2);let h=e.swing>0?Math.sin((1-e.swing)*Math.PI):0,f=0,u=1;if(o.hop){let b=s?Math.abs(Math.sin(e.ph*.55)):0;f=b*.55,u=1+(s?(b-.5)*.22:l*.04)}else o.float?f=Math.sin(e.ph*.5)*.15+.1:(f=s?Math.abs(l)*.1:0,u=1+(s?0:l*.018));e.g.position.set(t.x,f,t.y);let d=e.k=(e.k||1)+((t.scale||1)-(e.k||1))*Math.min(1,n*8);if(e.g.scale.set(d*(2-u),d*u,d*(2-u)),a.body.rotation.x=s&&!o.float?.1:0,a.body.rotation.x+=h*.22,a.body.rotation.y=h*-.25,a.legL&&(o.parts.legL.wheel?s&&(a.legL.rotation.x+=n*4,a.legR.rotation.x+=n*4):(a.legL.rotation.x=s?l*.8:0,a.legR.rotation.x=s?-l*.8:0)),a.armL)if(o.parts.armL.gem)a.armL.rotation.y+=n*1.2,a.armL.position.y=2.3+Math.sin(e.ph*.8)*.15;else if(o.parts.armL.wing){let b=Math.sin(this.time*9)*.5;a.armL.rotation.z=-b,a.armR.rotation.z=b}else a.armL.rotation.x=s?-l*.6:l*.05,a.armR.rotation.x=(s?l*.5:0)-h*1.9,e.key!==0&&h&&(a.armL.rotation.x-=h*.7);let m=t.flash>this.time?this.white:t.fl&64?this.ghost:t.fl&1&&!(t.fl&4)?this.ice:t.fl&32?this.gold:this.mat;if(e.mats!==m){e.mats=m;for(let b in a)a[b].material=m}}healthBar(t,e,n,s,r,a,o){let l=this.cam.quaternion,c=s+.14;this.put(this.bar,t,e,n,c,.34,1,l,"#1b1330"),this.put(this.bar,t,e,n,s,.2,1,l,"#4a3b63"),r=Math.max(0,Math.min(1,r)),r>0&&this.put(this.bar,t-s*(1-r)/2,e,n,s*r,.2,1,l,a),o>=0&&(this.put(this.bar,t-c/2-.14,e,n,.36,.36,1,l,"#1b1330"),this.put(this.bar,t-c/2-.14,e,n,.24,.24,1,l,wi[o]))}frame(t,e,n,s,r){this.time+=s,this.teams=n.map(_=>_.team),this.pace.step(s)&&this.resize();let a=t.heroes[e];if(!a)return;let o=a;(a.fl&128||a.dead>0)&&t.step===4&&(o=t.heroes.find(_=>_.id!==e&&n[_.id].team===n[e].team&&!(_.fl&128))||a);let l=Math.hypot(this.look.x-o.x,this.look.z-o.y)>12,c=l?1:Math.min(1,s*9);this.look.x+=(o.x-this.look.x)*c,this.look.z+=(o.y-this.look.z)*c,this.shake=Math.max(0,this.shake-s*1.8);let h=this.shake*.35,f=this.dist;this.cam.position.set(this.look.x+(Math.random()-.5)*h,f*.83,this.look.z+f*.56+(Math.random()-.5)*h),this.cam.lookAt(this.look.x,0,this.look.z-.6),this.cam.updateMatrixWorld();for(let _ of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])_.count=0;let u=f*.34*Math.max(this.cam.aspect,1.2)+4,d=f*.42+4,m=_=>Math.abs(_.x-this.look.x)<u&&Math.abs(_.y-this.look.z)<d,b=this.seen||(this.seen=new Set);b.clear();let g=n[e].team,x=t.heroes.filter(_=>n[_.id].team===g&&!_.dead&&!(_.fl&128));t.heroes.forEach((_,M)=>{let R=n[M].team,A=this.names[M],p=R!==g,y=Fl(_.x,_.y);if(_.vis=!(_.dead>0||_.fl&128||_.hp<=0)&&!(p&&(_.fl&64||y)&&!x.some(k=>Math.hypot(k.x-_.x,k.y-_.y)<(_.fl&64?1.8:4))&&!(_.fireT>this.time)),_.lan!==_.an&&(_.lan=_.an,_.fireT=this.time+1),!_.vis||!m(_)){A.style.display="none";return}_.scale=_.fl&16?1.45:1,_.scale*=P1[_.cls]||1.08;let E=_.fl&4?"frog":_.cls,S=this.obj(M,E,R);b.add(M);let C=M===e?_.moving:Math.hypot(_.x-(_.ox??_.x),_.y-(_.oy??_.y))>s*1.2;_.ox=_.x,_.oy=_.y,this.draw(_,S,s,C),this.tumble(_,S),_.fl&2048&&(S.g.rotation.y=this.time*20,this.time-(_.spinT||0)>.16&&(_.spinT=this.time,this.ringFx(_.x,_.y,3.2,"#fff"))),_.fl&4096&&this.put(this.rings,_.x,.5,_.y,1.2,1,1.2,null,"#ff7a1f"),_.fl&8192&&(this.put(this.rings,_.x,.4,_.y,1.4,1,1.4,null,"#ffd23b"),Math.random()<s*25&&this.P.push({x:_.x+Math.random()-.5,y:.4,z:_.y+Math.random()-.5,vx:0,vz:0,vy:4,c:["#ffd23b","#ff8a1f"][Math.random()*2|0],s:.35,t:0,l:.45,nog:1})),_.air&&(S.g.position.y+=_.air),this.put(this.shadow,_.x,.02,_.y,.7*_.scale,1,.7*_.scale),this.put(this.rings,_.x,.035,_.y,.85*_.scale,1,.85*_.scale,null,Qe[R]),t.g[R][5]&&this.put(this.rings,_.x,.045,_.y,.62*_.scale,1,.62*_.scale,null,"#ffb21f"),M===e&&this.put(this.rings,_.x,.04,_.y,1.08*_.scale,1,1.08*_.scale,null,"#fff"),_.fl&8&&this.put(this.rings,_.x,.9,_.y,1.3,1,1.3,null,"#cfe4ff");let L=2.5*_.scale+.25;this.healthBar(_.x,L,_.y,1.9,_.hp/_.mhp,Qe[R]);let P=this.proj(_.x,L+.45,_.y);A.style.display="",A.style.transform=`translate(${P.x|0}px,${P.y|0}px) translate(-50%,-100%)`;let U=_.lvl+"|"+n[M].name;A._t!==U&&(A._t=U,A.innerHTML="<i></i><span></span>",A.firstChild.textContent=_.lvl,A.lastChild.textContent=n[M].name,A.style.setProperty("--c",M===e?"#fff":R?"#ff9a9a":"#9fcaff"))});for(let _ of t.units.values()){if(!m(_))continue;let M=ee[_.key];if(_.key==="spectre"&&!(_.hp<_.mhp)&&!x.some(A=>Math.hypot(A.x-_.x,A.y-_.y)<5.5))continue;let R=this.obj(_.id,_.fl&4?"frog":_.key,_.team);b.add(_.id),_.scale=Math.min(1,(this.time-(_.t0??(_.t0=this.time)))*4+.1),this.draw(_,R,s,!!(_.fl&512)),this.put(this.shadow,_.x,.02,_.y,_.team===2||!M.pet?M.r*1.1:M.r,1,M.r*1.1),(M.pet||M.army)&&this.put(this.shadow,_.x,.025,_.y,0,0,0),(_.hp<_.mhp||M.rk>0||_.key==="coeur"||_.key==="cheval")&&this.healthBar(_.x,M.h+.7+(_.key==="coeur"?.6:0),_.y,_.key==="boss"?5:_.key==="coeur"?3.6:M.rk===3||_.key==="cheval"?3:M.rk===2?2.2:1.4,_.hp/_.mhp,_.team===2?"#ffc93b":Qe[_.team],_.team===2?M.rk:-1)}for(let[_,M]of this.objs)b.has(_)||(this.scene.remove(M.g),this.objs.delete(_));let v=new Set;for(let[_,M,R,A,p,y]of t.zones){v.add(_);let E=this.zo.get(_);if(!E){let S=M===3;E=new Se(S?this.domeG:this.disc,new Mn({color:Qe[y],transparent:!0,opacity:S?.26:.3,depthWrite:!1})),E.position.set(R,.05,A),E.scale.set(p,S?p*.8:1,p),S&&this.ringFx(R,A,p,"#fff3a8"),E.renderOrder=2,this.zo.set(_,E),this.scene.add(E)}if(M===4){if(Math.random()<s*45){let S=Math.random()*6.3,C=Math.sqrt(Math.random())*p;this.P.push({x:R+Math.cos(S)*C,y:.2,z:A+Math.sin(S)*C,vx:0,vz:0,vy:3.5,c:["#ffd23b","#ff8a1f","#ff4d1f"][Math.random()*3|0],s:.4,t:0,l:.45,nog:1})}}else if(M!==3&&Math.random()<s*40){let S=Math.random()*6.3,C=Math.sqrt(Math.random())*p;this.P.push({x:R+Math.cos(S)*C,y:4.5,z:A+Math.sin(S)*C,vx:0,vz:0,vy:-14,c:"#fff0c9",s:.16,t:0,l:.32,nog:1,tall:6})}}for(let[_,M]of this.zo)v.has(_)||(this.scene.remove(M),M.material.dispose(),this.zo.delete(_));for(let[_,M]of this.shots){let R=M.v*s,A=M.to>=0?this.pos(t,M.to):null;if(A){let S=Math.hypot(A.x-M.x,A.y-M.y);S>.1&&(M.a=Math.atan2(A.y-M.y,A.x-M.x)),R=Math.min(R,Math.max(0,S-.3)),M.left-=M.v*s-R}if(M.x+=Math.cos(M.a)*R,M.y+=Math.sin(M.a)*R,M.left-=R,M.left<-1){this.shots.delete(_);continue}if(M.pred&&!M.hide&&(M.hide=M.left<0||[1,9].includes(bn(M.x,M.y))||!M.pierce&&(t.heroes.some(S=>S.vis&&n[S.id].team!==g&&Math.hypot(S.x-M.x,S.y-M.y)<.9)||[...t.units.values()].some(S=>S.team!==g&&S.hp>0&&Math.hypot(S.x-M.x,S.y-M.y)<ee[S.key].r+.3))),M.hide)continue;let p=Bl[M.look],y=p[1]*1.7;Gh.setFromAxisAngle(Od,-M.a);let E=Gh.clone();this.put(this.bulletIn,M.x,1,M.y,y*p[2]+.12,y+.12,y+.12,E),this.put(this.bullet,M.x,1,M.y,y*p[2],y,y,E,p[0]),M.look===1&&Math.random()<.5&&this.P.push({x:M.x,y:1,z:M.y,vx:0,vz:0,vy:1,c:"#ffd23b",s:.4,t:0,l:.25,nog:1})}this.P=this.P.filter(_=>{if(_.t+=s,_.t>_.l)return!1;_.nog||(_.vy-=14*s),_.x+=_.vx*s,_.y=Math.max(.1,_.y+_.vy*s),_.z+=_.vz*s;let M=_.s*(1-_.t/_.l*.9);return this.put(this.parts,_.x,_.y,_.z,M,M*(_.tall||1),M,null,_.c),!0}),this.fx=this.fx.filter(_=>(_.t+=s,_.t>=_.life?(this.kill(_),!1):(_.f(_,_.t/_.life),!0)));for(let _ of this.num)if(_.t>0){_.t-=s;let M=this.proj(_.x,_.y+(.7-_.t)*1.8,_.z);_.e.style.transform=`translate(${M.x|0}px,${M.y|0}px) translate(-50%,-50%) scale(${Math.min(1,(.7-_.t)*9)})`,_.e.style.opacity=_.t<.2?_.t*5:1,_.t<=0&&(_.e.style.opacity=0)}this.aimM.visible=this.aimC.visible=!1,r&&(r.r&&(this.aimC.visible=!0,this.aimC.position.set(r.x,.07,r.y),this.aimC.scale.set(r.r,1,r.r)),r.len&&(this.aimM.visible=!0,this.aimM.position.set(a.x,.07,a.y),this.aimM.rotation.y=-r.a,this.aimM.scale.set(r.len,1,r.w))),this.liquid.material.color.setScalar(.92+Math.sin(this.time*1.6)*.08);for(let _ of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0);this.r.render(this.scene,this.cam)}proj(t,e,n){let s=this._v||(this._v=new F);return s.set(t,e,n).project(this.cam),{x:(s.x*.5+.5)*this.w,y:(-s.y*.5+.5)*this.h}}clear(){for(let t of this.objs.values())this.scene.remove(t.g);this.objs.clear(),this.shots.clear(),this.wait=[],this.fx.forEach(t=>this.kill(t)),this.fx=[],this.P=[];for(let t of[...this.zo.values()])this.scene.remove(t);this.zo.clear()}sword(t,e){let n=new Se(this.swordG||(this.swordG=Hl([["b","#fff3a8",0,1.6,0,.34,2.6,.12],["p","#fff3a8",0,.2,0,.34,.5,.12,3.14],["b","#ffcb2e",0,3,0,1.1,.2,.2],["c","#9a5b2c",0,3.4,0,.16,.7,.16]],.06)),this.mat);this.scene.add(n);let s={m:n,t:0,life:.6,keep:1,f:(r,a)=>{n.position.set(t,Math.max(0,6-a*30)-(a>.75?(a-.75)*12:0),e)}};s.f(s,0),this.fx.push(s)}roll(t){t.rollT=this.time,this.burst(t.x,.2,t.y,["#fff","#d9d2ea"],7,3,.25)}tumble(t,e){let n=(this.time-(t.rollT??-9))/(wn.t+.06),s=n<1?n*Math.PI*2:0,r=.85*t.scale;if(e.g.rotation.order="YXZ",e.g.rotation.x=s,!s)return;let a=e.g.rotation.y,o=Math.sin(s)*r;e.g.position.y+=r*(1-Math.cos(s)),e.g.position.x-=Math.sin(a)*o,e.g.position.z-=Math.cos(a)*o}portraits(t,e){let s=this.r,r=new zs,a=new Xe(30,1,.1,20),o=[],l=document.createElement("canvas"),c=l.getContext("2d");l.width=l.height=224,r.add(new Ys("#fff","#8a7fb0",2.6));let h=new Zs("#fff",2);h.position.set(-2,4,5),r.add(h),a.position.set(0,1.9,4.6),a.lookAt(0,1.12,0),s.setPixelRatio(1),s.setSize(224,224,!1);for(let f=0;f<t;f++){let u=new jn,d=Hh(f,e);for(let m in d.parts){let b=new Se(d.parts[m].geo,this.mat);b.position.set(...d.parts[m].p),u.add(b)}u.rotation.y=.35,u.scale.setScalar(.95),r.add(u),r.background=new Ht(wi[Tn(f)]),s.render(r,a),c.drawImage(s.domElement,0,0,224,224),o.push(l.toDataURL("image/jpeg",.85)),r.remove(u)}return this.resize(),o}};var pa=class{constructor(){this.heroes=[],this.units=new Map,this.p=[0,0,0,-1],this.g=[[0,0,0,0,0,0],[0,0,0,0,0,0]],this.zones=[],this.t=-1,this.lastEv=0,this.off=null,this.delay=.1,this.late=.03,this.every=.06,this.auto=!0,this.last=0,this.events=[],this.at=0}get stage(){return this.p[0]}get step(){return this.p[1]}apply(t,e){if(t.t<=this.t)return!1;let n=t.t-this.t;this.t=t.t,this.at=e;let s=t.t-e;this.off=this.off===null||Math.abs(s-this.off)>1?s:s>this.off?this.off+(s-this.off)*.3:this.off+(s-this.off)*.03,n<1&&(this.every+=(n-this.every)*.1);let r=Math.min(.4,Math.max(0,this.off-s));this.late=r>this.late?this.late+(r-this.late)*.5:this.late+(r-this.late)*.02,this.p=t.p,this.left=t.p[2],this.g=t.g,this.zones=t.z,t.h.forEach((o,l)=>{var U;let c=(U=this.heroes)[l]||(U[l]={id:l,q:[]}),[h,f,u,d,m,b,g,x,v,_,M,R,A,p,y,E,S,C,L,P]=o;c.tp!==void 0&&c.tp!==p&&(c.q=[]),Object.assign(c,{cls:h,lvl:f,xp:u,hp:d,mhp:m,an:v,cdS:_/10,sup:M,fl:R,dead:A/10,tp:p,k:y,d:E,dmgOut:S,gold:C,has:L,purse:P,tx:b/50,ty:g/50}),this.sample(c,t.t,b/50,g/50,x/50,n)});for(let o of t.x)this.units.delete(o);let a=t.F?new Set:null;for(let o of t.u){let[l,c,h,f,u,d,m,b,g,x,v]=o;a?.add(l);let _=this.units.get(l);_||this.units.set(l,_={id:l,q:[],born:e}),Object.assign(_,{kind:c,key:Wn[c],team:h,hp:d,mhp:m,an:g,fl:x,own:v}),this.sample(_,t.t,f/20,u/20,b/20,n)}if(a)for(let o of this.units.keys())a.has(o)||this.units.delete(o);for(let o of t.v)o[0]>this.lastEv&&(this.lastEv=o[0],this.events.push(o));return!0}sample(t,e,n,s,r,a){let o=t.q,l=o[o.length-1];for(l&&Math.hypot(l.x-n,l.y-s)>6?o.length=0:l&&e-l.t>a*1.6&&o.push({t:e-a,x:l.x,y:l.y,a:l.a}),o.push({t:e,x:n,y:s,a:r});o.length>8;)o.shift();t.x===void 0&&(t.x=n,t.y=s,t.ang=r)}update(t){let e=Math.min(.1,t-this.last);if(this.last=t,this.auto){let r=Math.max(.06,Math.min(.4,this.every*1.1+this.late+.01)),a=r-this.delay;this.delay+=Math.sign(a)*Math.min(Math.abs(a),e*(a>0?.25:.06))}let n=t+(this.off||0)-this.delay,s=r=>{let a=r.q;if(!a.length)return;let o=a.length-1;for(;o>0&&a[o].t>n;)o--;let l=a[o],c=a[o+1]||l,h=c===l?0:Math.max(0,Math.min(1,(n-l.t)/(c.t-l.t)));if(r.x=l.x+(c.x-l.x)*h,r.y=l.y+(c.y-l.y)*h,c===l&&o>0&&n>l.t){let u=a[o-1],d=l.t-u.t,m=Math.min(.09,n-l.t),b=(l.x-u.x)/d,g=(l.y-u.y)/d;d>0&&b*b+g*g<90&&(r.x+=b*m,r.y+=g*m)}let f=c.a-l.a;f=Math.atan2(Math.sin(f),Math.cos(f)),r.ang=l.a+f*h};for(let r of this.heroes)s(r);for(let r of this.units.values())s(r);this.step!==7&&(this.left=Math.max(0,this.p[2]-(t-this.at)))}};var we=Math.random,Jt=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y),Bd=i=>Math.atan2(Math.sin(i),Math.cos(i)),Vl=i=>i[we()*i.length|0],ma={x:0,y:0},Wl=i=>({x:i?Vn-5:5-Vn,y:0}),zd=[[],[]];for(let i=1;i<34;i++)for(let t=6;t<44;t++){let e=-50+t*2+1,n=-34+i*2+1,s=Sd(n);s<0||je[i*50+t]||zd[s].push({x:e,y:n})}var xe=i=>i.cls!==void 0,ga=class i{constructor(t){this.t=0,this.units=new Map,this.next=10,this.evs=[],this.evId=1,this.shots=[],this.zones=[],this.later=[],this.stage=0,this.step=rt.COUNT,this.left=ha.COUNT,this.winner=-1,this.spawnT=0,this.bossCame=!1,this.teams=[0,1].map(()=>({up:[0,0,0,0],wins:0,boss:0})),this.gone=[];let e=[0,0];this.heroes=t.map((n,s)=>{let r=e[n.team]++,a={id:s,pid:n.pid,team:n.team,slot:r,cls:0,has:1,lvl:1,xp:0,x:Wl(n.team).x,y:r?2:-2,ang:n.team?Math.PI:0,an:0,sup:0,cdA:0,cdS:0,cdR:0,roll:0,stun:0,slow:0,frog:0,guard:0,titan:0,invul:0,hid:0,dead:0,out:0,tp:1,k:0,d:0,dmgOut:0,gold:0,goldOut:0,hurt:-9,seen:-9,inp:null,casts:new Set,br:{t:we(),goal:null,str:1},mx:0,my:0,r:.6};return a.mhp=a.hp=this.hpMax(a),a.r=Ft[a.cls].r,this.units.set(s,a),a}),this.hearts=[0,1].map(n=>this.mk("coeur",n,n?Vn:-Vn,0,{id:4+n}));for(let n of[0,1])for(let s=0;s<4;s++)for(let r=0;r<En[0].q[s];r++)this.spawnWild(n,s)}mk(t,e,n,s,r={}){let a=ee[t],o={id:r.id??this.next++,key:t,team:e,x:n,y:s,r:a.r,ang:e===1?Math.PI:0,an:0,mhp:Math.round(a.hp*(r.mh||1)),mul:r.md||1,cd:we(),sp:3+we()*3,stun:0,slow:0,frog:0,wind:0,think:we()*.3,tgt:null,hx:n,hy:s,own:r.own??-1,life:a.life||0,wx:n,wy:s,hurt:-9,mx:0,my:0,side:n<0?-1:1};return o.hp=o.mhp,this.units.set(o.id,o),o}spawnWild(t,e){let n=Wn.filter(l=>ee[l].b===t&&ee[l].rk===e&&!ee[l].extra),s=Vl(n),r=0,a=0;for(let l of this.units.values())l.key&&ee[l.key].b===t&&ee[l.key].rk===e&&(l.side<0?r++:a++);let o=r===a?we()<.5?-1:1:r<a?-1:1;for(let l=0;l<40;l++){let c=Vl(zd[t]),h=Math.abs(c.y);if(!(e<3&&c.x*o<0)&&!(e===0?h>28:e===3?Math.abs(c.x)>14||h<20:h<15+e*3)&&!this.heroes.some(f=>!f.dead&&Jt(f,c)<10))return this.mk(s,2,c.x,c.y)}}ev(...t){this.evs.push([this.evId++,...t])}say(...t){this.ev("m",...t)}hpMax(t){return Math.round(Ft[t.cls].hp*(1+.05*(t.lvl-1))*(1+.08*(this.teams?.[t.team].up[1]||0)))}mult(t){return(1+.05*(t.lvl-1))*(1+.08*this.teams[t.team].up[0])*(t.titan>0?1.5:1)*(t.rage>0?1.3:1)}refresh(t){let e=t.hp/t.mhp;t.mhp=this.hpMax(t),t.hp=Math.round(t.mhp*e),t.r=Ft[t.cls].r}get frozen(){return this.step>=rt.INTRO&&this.step<=rt.RESULT}get playing(){return this.step===rt.FARM||this.step===rt.FIGHT||this.step===rt.ASSAULT}hittable(t){return t.hp<=0?!1:xe(t)?!t.dead&&!t.out&&t.invul<=0&&!(t.roll>0):!this.frozen||t.own>=0}foe(t,e){return t.team!==e.team&&this.hittable(e)}hidden(t,e){return xe(t)&&(t.hid>0||Fl(t.x,t.y))&&Jt(t,e)>(t.hid>0?1.8:4)&&this.t-(t.lastFire||-9)>1}hurt(t,e,n){if(!this.hittable(t)||e<=0)return 0;if(t.guard>0&&(e*=.5),this.step===rt.FIGHT&&(e*=kh),n&&this.teams[n.team]?.boss>0&&(e*=1+ci.bonus),t.key==="coeur"){let a=n&&n.own<0&&!xe(n);e*=a?1:.55}e=Math.max(1,Math.round(e));let s=Math.min(e,t.hp);t.hp-=e,t.hurt=this.t;let r=n?xe(n)?n:n.own>=0?this.heroes[n.own]:null:null;return r&&t.team===2&&((t.by||(t.by={}))[r.id]=this.t),r&&(r.dmgOut+=s,r.sup=Math.min(100,r.sup+e/(Ft[r.cls].atk.dmg*this.mult(r))*(xe(n)?5:1.6)),t.team===2&&(!t.tgt||we()<.15)&&(t.tgt=n)),this.ev("d",t.id,e,r?r.id:-1),t.hp<=0&&(t.phx>0?this.rebirth(t):this.die(t,n,r)),s}rebirth(t){let e=Ft[t.cls].u;t.phx=0,t.hp=Math.round(t.mhp*e.back),t.invul=1,t.stun=t.slow=t.pois=0,this.ev("h",t.id,t.hp),this.ev("a",4,+t.x.toFixed(1),+t.y.toFixed(1),e.r),this.area(t,t.x,t.y,e.r,e.dmg*this.mult(t))}heal(t,e,n){t.hp<=0||t.dead||(this.step===rt.FIGHT&&xe(t)&&!n&&(e*=kh),e=Math.min(Math.round(e),t.mhp-t.hp),e>0&&(t.hp+=e,this.ev("h",t.id,e)))}area(t,e,n,s,r,a={}){for(let o of[...this.units.values()])this.foe(t,o)&&Math.hypot(o.x-e,o.y-n)<s+o.r*.7&&(this.hurt(o,r,t),a.stun&&this.stun(o,a.stun,a.frog),a.slow&&(o.slow=Math.max(o.slow||0,a.slow)))}stun(t,e,n){t.key==="coeur"||t.key==="cheval"||t.guard>0||t.titan>0||(t.key&&ee[t.key].rk===3&&(e*=.4),t.stun=Math.max(t.stun,e),t.wind=0,t.act=null,n&&(t.frog=e))}die(t,e,n){if(t.hp=0,this.ev("k",t.id,xe(t)?200+t.cls:ee[t.key].i,+t.x.toFixed(1),+t.y.toFixed(1),n?n.id:-1),xe(t)){t.d++;for(let r of[...this.units.values()])r.own===t.id&&this.drop(r);n&&(n.k++,this.gain(n,Ed)),this.step===rt.FIGHT?t.out=1:t.dead=En[this.stage].respawn;return}if(this.drop(t),t.key==="boss"){if(!n)return;this.teams[n.team].boss=ci.time,this.say("bossDead",n.team);return}if(t.key==="coeur")return this.winner=1-t.team,this.go(rt.END);let s=ee[t.key];if(s.split)for(let r of[-1,1]){let a=this.mk(s.split,2,t.x+r,t.y);a.tgt=t.tgt}if(n&&t.team===2){if(!s.extra||s.rk){let a=this.heroes.filter(l=>l===n||l.team===n.team&&this.t-(t.by?.[l.id]??-9)<6),o=Math.round(Td[s.rk]/a.length);for(let l of a)l.gold+=o,l.goldOut+=o,this.ev("g",+t.x.toFixed(1),+t.y.toFixed(1),o,l.id)}let r=s.extra?6:Oh[s.rk];this.gain(n,r);for(let a of this.heroes)a!==n&&a.team===n.team&&!a.dead&&Jt(a,t)<14&&this.gain(a,r*.8)}else n&&ee[t.key].army&&this.gain(n,t.key==="cheval"?150:30)}drop(t){this.units.delete(t.id),this.gone.push([t.id,this.t])}gain(t,e){if(!(t.lvl>=15)){for(t.xp+=e;t.lvl<15&&t.xp>=ca(t.lvl);)t.xp-=ca(t.lvl),t.lvl++,this.refresh(t),t.dead||(t.hp=Math.min(t.mhp,t.hp+t.mhp*.25|0)),this.ev("u",t.id,t.lvl);t.lvl>=15&&(t.xp=0)}}go(t){this.step=t,this.left=ha[L1[t]]||0,this.shots=[],this.later=[];let e=En[this.stage],n=()=>{for(let s of[...this.units.values()])s.own>=0&&this.drop(s);this.zones=[]};if(t===rt.FARM&&this.say("farm",this.stage),t===rt.PREP){n();for(let s of[...this.units.values()])s.key&&ee[s.key].army&&s.team<2&&s.key!=="coeur"&&this.drop(s);for(let s of this.heroes)this.home(s);this.say("prep",this.stage)}if(t===rt.INTRO){n();for(let s of this.heroes)s.dead=s.out=0,s.cdS=s.cdA=0,this.cure(s),s.hp=s.mhp,this.warp(s,ps.x+(s.team?12:-12),ps.y+(s.slot?3:-3)),s.ang=s.team?Math.PI:0;this.winner=-1,this.say("battle",this.stage)}t===rt.FIGHT&&this.say("fight"),t===rt.RESULT&&(this.winner>=0&&this.teams[this.winner].wins++,this.say("won",this.winner)),t===rt.ASSAULT&&(this.say("assault"),this.waveT=0),t===rt.END&&this.say("end",this.winner)}cure(t){t.stun=t.slow=t.frog=t.pois=t.hid=t.phx=t.guard=t.titan=t.rage=t.whirl=0,t.pend=null}home(t){t.dead=t.out=0,this.cure(t),t.hp=t.mhp;let e=Wl(t.team);this.warp(t,e.x,t.slot?2.5:-2.5)}warp(t,e,n){t.x=e,t.y=n,t.tp=(t.tp+1)%1e3,t.dash=null,t.past=[],t.br.goal=null,t.inp&&(t.inp.fire=0)}army(t,e,n=4){let s=t?1:-1;this.mk("cheval",t,s*36,0,{mh:e,md:e});for(let r=0;r<n;r++)this.mk("soldat",t,s*(34-(r>>1)*1.6),r%2?2.2:-2.2,{mh:e,md:e});this.say("horse",t)}phases(t){if(this.step!==rt.END){if(this.left-=t,this.step===rt.COUNT&&this.left<=0)this.go(rt.FARM);else if(this.step===rt.FARM&&this.left<=0)this.go(rt.PREP);else if(this.step===rt.PREP&&this.left<=0)this.go(rt.INTRO);else if(this.step===rt.INTRO&&this.left<=0)this.go(rt.FIGHT);else if(this.step===rt.FIGHT){let e=[0,0],n=[0,0];for(let s of this.heroes)s.out||(e[s.team]++,n[s.team]+=s.hp/s.mhp);(!e[0]||!e[1]||this.left<=0)&&(this.winner=!e[0]&&!e[1]?-1:e[0]?e[1]?Math.abs(n[0]-n[1])<.02?-1:n[0]>n[1]?0:1:0:1,this.go(rt.RESULT))}else if(this.step===rt.RESULT&&this.left<=0){let e=this.winner,n=En[this.stage].horse;this.winner=-1;for(let s of this.heroes)this.home(s);this.stage<En.length-1?(this.stage++,this.cull(),this.go(rt.FARM)):this.go(rt.ASSAULT),e>=0&&this.army(e,n)}else if(this.step===rt.ASSAULT){if((this.waveT-=t)<=0){this.waveT=20;for(let e of[0,1])for(let n=0;n<3;n++)this.mk("soldat",e,(e?1:-1)*36,(n-1)*2,{mh:1.8,md:1.8})}if(this.left<=0){let e=this.hearts.map(s=>s.hp/s.mhp),n=this.teams.map(s=>s.wins);this.winner=Math.abs(e[0]-e[1])>.001?e[0]>e[1]?0:1:n[0]!==n[1]?n[0]>n[1]?0:1:-1,this.go(rt.END)}}}}cull(){}wildSpawn(t){if(!this.bossCame&&this.step===rt.FARM&&this.stage>=ci.stage&&this.left<ha.FARM-ci.after&&(this.bossCame=!0,this.mk("boss",2,0,0),this.say("boss")),this.step!==rt.FARM||(this.spawnT-=t)>0)return;this.spawnT=1.1;let e=[[0,0,0,0],[0,0,0,0]];for(let n of this.units.values())n.team===2&&n.key&&!ee[n.key].extra&&e[ee[n.key].b][ee[n.key].rk]++;for(let n of[0,1]){let s=-1,r=0;En[this.stage].q.forEach((a,o)=>{a&&1-e[n][o]/a>r&&(r=1-e[n][o]/a,s=o)}),s>=0&&this.spawnWild(n,s)}}atHome(t){return this.step===rt.PREP||this.step!==rt.END&&!this.frozen&&!t.dead&&Math.abs(t.x-(t.team?1:-1)*Vn)<10&&Math.abs(t.y)<8}buy(t,e){let n=this.teams[t.team],s=sr[e]?.cost[n.up[e]];if(!s||t.gold<s||!this.atHome(t)||e===3&&this.step!==rt.FARM&&this.step!==rt.ASSAULT)return!1;if(t.gold-=s,n.up[e]++,this.ev("b",t.id,e,n.up[e]),e===1)for(let r of this.heroes)r.team===t.team&&this.refresh(r);if(e===2){let r=this.hearts[t.team];r.mhp=Math.round(ee.coeur.hp*(1+.15*n.up[2])),r.hp=Math.min(r.mhp,r.hp+r.mhp*.35|0)}return e===3&&this.army(t.team,En[this.stage].horse*.8,2),!0}become(t,e){let n=Ft[e],s=!(t.has>>e&1);if(!n||e===t.cls||!this.atHome(t)||s&&t.gold<n.cost)return!1;s&&(t.gold-=n.cost,t.has|=1<<e),t.cls=e,t.whirl=t.rage=t.titan=t.hid=t.phx=0;for(let r of[...this.units.values()])r.own===t.id&&r.key&&this.drop(r);return this.refresh(t),this.ev("c",t.id,e,s?1:0),!0}aim(t,e,n,s){if(n||s)return{a:Math.atan2(s,n),d:Math.min(1,Math.hypot(n,s))*e};let r=null,a=e+1.2;for(let o of this.units.values())if(this.foe(t,o)&&!this.hidden(o,t)){let l=Jt(t,o)-o.r-(xe(o)?1:0);l<a&&ir(t.x,t.y,o.x,o.y)&&(a=l,r=o)}return r?{a:Math.atan2(r.y-t.y,r.x-t.x),d:Math.min(e,Jt(t,r)),u:r}:{a:t.ang,d:e*.7}}attack(t,e,n){if(t.cdA>0||t.stun>0||t.dash||t.whirl>0)return;let s=Ft[t.cls].atk,r=this.aim(t,s.range,e,n),a=this.mult(t);if(t.cdA=s.cd*(t.rage>0?.75:1),t.ang=r.a,t.an=(t.an+1)%100,t.lastFire=this.t,t.fireAng=r.a,t.hid>0&&(a*=Ft[t.cls].u.mul||1,t.hid=0),s.k==="melee"){s.fire?this.ev("f",+t.x.toFixed(1),+t.y.toFixed(1),+r.a.toFixed(2),s.range,t.id):this.ev("v",t.id,s.range*(t.titan>0?1.25:1));let o=s.range*(t.titan>0?1.25:1);for(let l of[...this.units.values()])if(this.foe(t,l)&&Jt(t,l)<o+l.r&&(Jt(t,l)<l.r+.8||Math.abs(Bd(Math.atan2(l.y-t.y,l.x-t.x)-r.a))<s.arc)){let c=this.hurt(l,s.dmg*a,t);s.steal&&this.heal(t,c*s.steal,1)}}else this.shoot(t,s,r.a,s.dmg*a)}shoot(t,e,n,s,r=null){let a=e.count||1;for(let o=0;o<a;o++){let l=n+(o-(a-1)/2)*(e.fan||0),c={id:this.next++,x:t.x+Math.cos(l)*t.r,y:t.y+Math.sin(l)*t.r,dx:Math.cos(l),dy:Math.sin(l),v:e.v,left:e.range+(xe(t)?0:2),dmg:s,splash:e.splash||0,src:t,team:t.team,pierce:e.pierce,stun:e.stun||0,r:e.r>.4&&xe(t)?e.r:.32,look:e.look,slow:e.slow||0,poison:e.poison?e.poison*t.mul:0,hit:new Set,home:r,tp:r?.tp};r&&(c.left=60),this.shots.push(c),this.ev("s",c.id,+c.x.toFixed(1),+c.y.toFixed(1),+l.toFixed(3),c.v,c.left,c.look,xe(t)?t.id:-1,r?r.id:-1)}}cast(t,e,n=0,s=0){let r=e===1?Ft[t.cls].s:Ft[t.cls].u;if(t.stun>0||t.dead||t.out||t.dash||(e===1?t.cdS>0:t.sup<100))return!1;e===1?t.cdS=r.cd:t.sup=0;let a=this.aim(t,r.range||r.dist||8,n,s),o=this.mult(t),l=t.x+Math.cos(a.a)*a.d,c=t.y+Math.sin(a.a)*a.d;t.ang=t.fireAng=a.a,t.an=(t.an+1)%100,t.lastFire=r.k==="stealth"?-9:this.t,this.ev("p",t.id,e,+a.a.toFixed(2));let h=(f,u,d,m)=>this.ev("a",f,+u.toFixed(1),+d.toFixed(1),m);switch(r.k){case"shot":this.shoot(t,r,a.a,r.dmg*o);break;case"dash":t.dash={a:a.a,v:22,t:r.dist/22,dmg:r.dmg*o,stun:r.stun,steal:r.steal,hit:new Set};break;case"jump":{t.dash={a:a.a,v:a.d/.5,t:.5,jump:1},t.invul=Math.max(t.invul,.5),this.later.push({t:.5,f:()=>{if(t.hp<=0)return;let f=this.free(l,c);t.inp||(t.x=f.x,t.y=f.y),h(1,l,c,r.r),this.area(t,l,c,r.r,r.dmg*o,r),r.burn&&this.zones.push({id:this.next++,look:4,x:l,y:c,r:r.r,t:r.burn,dps:r.dps*o,src:t,tick:.5})}});break}case"guard":t.guard=r.t,this.heal(t,t.mhp*r.heal);break;case"titan":t.titan=r.t,this.heal(t,t.mhp*r.heal);break;case"rebirth":t.phx=r.t,this.heal(t,t.mhp*r.heal),h(4,t.x,t.y,2.5);break;case"rewind":{let f=t.past?.[0]||{x:t.x,y:t.y,hp:t.hp},u=()=>{h(8,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*o,{slow:1.5})};u(),this.warp(t,f.x,f.y),t.invul=Math.max(t.invul,.4),this.heal(t,f.hp-t.hp,1),u();break}case"rage":t.rage=r.t,this.heal(t,t.mhp*r.heal);break;case"whirl":t.whirl=r.t,t.whT=0;break;case"drain":{h(6,t.x,t.y,r.r);let f=0;for(let u of[...this.units.values()])this.foe(t,u)&&Jt(u,t)<r.r+u.r*.7&&(this.hurt(u,r.dmg*o,t),f++);this.heal(t,t.mhp*Math.min(.6,f*r.heal));break}case"dome":this.zones.push({id:this.next++,look:3,x:t.x,y:t.y,r:r.r,t:r.t,dps:r.dps*o,src:t,tick:0,ally:1}),h(3,t.x,t.y,r.r);break;case"barrage":for(let f=0;f<r.bombs;f++){let u=we()*6.28,d=f?Math.sqrt(we())*(r.r-1):0,m=l+Math.cos(u)*d,b=c+Math.sin(u)*d,g=r.wait+f*.13;this.ev("w",0,+m.toFixed(1),+b.toFixed(1),r.rad,+g.toFixed(2),0,t.team),this.later.push({t:g,f:()=>{h(7,m,b,r.rad),this.area(t,m,b,r.rad,r.dmg*o,r)}})}break;case"judge":for(let f of[...this.units.values()].filter(u=>this.foe(t,u)&&u.key!=="coeur"&&Jt(u,t)<r.r).sort((u,d)=>xe(d)-xe(u)||d.hp-u.hp).slice(0,r.max)){let u=f.x,d=f.y;this.ev("w",0,+u.toFixed(1),+d.toFixed(1),1.6,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{this.ev("j",+u.toFixed(1),+d.toFixed(1)),this.units.has(f.id)&&this.foe(t,f)&&Math.hypot(f.x-u,f.y-d)<1.7+f.r&&this.hurt(f,r.dmg*o,t)}})}break;case"stealth":t.hid=r.t;for(let f of this.units.values())f.tgt===t&&(f.tgt=null);h(5,t.x,t.y,1.5);break;case"nova":h(r.look??2,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*o,r);break;case"taunt":h(1,t.x,t.y,r.r),t.guard=Math.max(t.guard,r.t),this.area(t,t.x,t.y,r.r,r.dmg*o,r);for(let f of this.units.values())!xe(f)&&this.foe(t,f)&&Jt(f,t)<r.r+3&&(f.tgt=t);break;case"wall":h(3,t.x,t.y,r.r);for(let f of this.heroes)f.team===t.team&&!f.dead&&!f.out&&Jt(f,t)<r.r&&(f.guard=Math.max(f.guard,r.t),this.heal(f,f.mhp*r.heal));break;case"zone":this.zones.push({id:this.next++,look:r.look,x:l,y:c,r:r.r,t:r.t,dps:r.dps*o,src:t,tick:0});break;case"meteor":this.ev("w",0,+l.toFixed(1),+c.toFixed(1),r.r,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{h(4,l,c,r.r),this.area(t,l,c,r.r,r.dmg*o,r)}});break;case"chain":{let f=t,u=[+t.x.toFixed(1),+t.y.toFixed(1)],d=new Set;for(let m=0;m<r.hops;m++){let b=null,g=m?5.5:r.range+1;for(let x of this.units.values())if(this.foe(t,x)&&!d.has(x)&&!this.hidden(x,f)){let v=Jt(f,x);v<g&&(m||!(n||s)||Math.abs(Bd(Math.atan2(x.y-t.y,x.x-t.x)-a.a))<.5)&&(g=v,b=x)}if(!b)break;d.add(b),u.push(+b.x.toFixed(1),+b.y.toFixed(1)),this.hurt(b,r.dmg*o*(1-m*.12),t),f=b}u.length<4&&u.push(+l.toFixed(1),+c.toFixed(1)),this.ev("l",...u);break}case"sum":{let f=[...this.units.values()].filter(u=>u.own===t.id);if(r.count===1)for(let u of f.splice(0))this.drop(u);for(;f.length+r.count>9;)this.drop(f.shift());for(let u=0;u<r.count;u++){let d=a.a+(u-(r.count-1)/2)*.7,m=this.free(t.x+Math.cos(d)*1.8,t.y+Math.sin(d)*1.8);this.mk(r.pet,t.team,m.x,m.y,{own:t.id,mh:o,md:o}),h(5,m.x,m.y,1.2)}}}return!0}roll(t,e,n){if(t.cdR>.3||t.stun>0||t.dead||t.out||t.dash||this.step===rt.INTRO||this.step===rt.RESULT||this.step===rt.END)return!1;let s=e||n?Math.atan2(n,e):t.ang;return t.cdR=wn.cd,t.roll=wn.t,t.ang=s,t.dash={a:s,v:wn.v,t:wn.t},this.ev("o",t.id),!0}free(t,e){let n={x:t,y:e};for(let s=0;s<6&&(Sn(n,.6),!!li(bn(n.x,n.y)));s++);return n}tick(t){if(this.t+=t,this.phases(t),this.step===rt.END)return;for(let n of this.heroes)this.hero(n,t);if(this.playing)for(let n of[...this.units.values()])!xe(n)&&this.units.has(n.id)&&(!this.frozen||n.own>=0)&&this.unit(n,t);if(this.wildSpawn(t),this.playing)for(let n of this.teams)n.boss>0&&(n.boss=Math.max(0,n.boss-t));for(let n of this.later.splice(0))n.t-=t,n.t<=0?n.f():this.later.push(n);let e=this.shots;for(let n=e.length-1;n>=0;n--)this.fly(e[n],t)&&e.splice(n,1);if(this.step!==rt.END){for(let n of this.zones){n.t-=t,n.tick-=t;let s=n.tick<=0;s&&(n.tick=.5);for(let r of[...this.units.values()])this.foe(n.src,r)&&Jt(r,n)<n.r+r.r*.5&&(r.slow=.4,s&&this.hurt(r,n.dps*.5,n.src));if(n.ally)for(let r of this.heroes)r.team===n.src.team&&!r.dead&&!r.out&&Jt(r,n)<n.r&&(r.guard=Math.max(r.guard,.3))}this.zones=this.zones.filter(n=>n.t>0),this.push(),this.gone=this.gone.filter(n=>this.t-n[1]<1.2)}}fly(t,e){if(t.home){let r=t.home,a=Math.hypot(r.x-t.x,r.y-t.y),o=t.v*e;if(t.left-=o,t.left<=0||!this.units.has(r.id)||r.hp<=0||r.dead||r.out||r.tp!==t.tp)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0;if(a<=o+r.r+t.r)return t.x=r.x,t.y=r.y,this.hittable(r)?(this.hurt(r,t.dmg,t.src),this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0):void 0;t.x+=(r.x-t.x)/a*o,t.y+=(r.y-t.y)/a*o;return}let n=t.v*e,s=Math.ceil(n/.5);for(;s--;){let r=n/Math.ceil(n/.5);t.x+=t.dx*r,t.y+=t.dy*r,t.left-=r;let a=bn(t.x,t.y),o=t.left<=0||a===1||a===9;if(!o){for(let l of this.units.values())if(l.team!==t.team&&!t.hit.has(l.id)&&this.hittable(l)&&Math.hypot(l.x-t.x,l.y-t.y)<l.r+t.r&&(t.hit.add(l.id),t.splash||(this.hurt(l,t.dmg,t.src),t.stun&&this.stun(l,t.stun),t.poison&&(l.pois=4,l.poisN=t.poison,l.poisS=t.src)),!t.pierce)){o=!0;break}}if(o)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),t.splash),t.splash&&this.area(t.src,t.x,t.y,t.splash,t.dmg,{slow:t.slow}),!0}}push(){let t=[...this.units.values()].filter(e=>e.key!=="coeur"&&!(e.dead||e.out)&&(!this.frozen||xe(e)||e.own>=0));for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=r.x-s.x,o=(s.r+r.r)*.9;if(a>o||a<-o)continue;let l=r.y-s.y,c=Math.hypot(a,l);if(c>=o||c<.001)continue;let h=(o-c)*.5,f=xe(s)||s.key==="cheval",u=xe(r)||r.key==="cheval",d=a/c,m=l/c;f&&u||(f||(s.x-=d*h,s.y-=m*h,Sn(s,Math.min(s.r,.9))),u||(r.x+=d*h,r.y+=m*h,Sn(r,Math.min(r.r,.9))))}}status(t,e){for(let n of["stun","slow","frog","guard","titan","invul","hid","cdA","cdS","cdR","roll","whirl","rage","phx"])t[n]>0&&(t[n]=Math.max(0,t[n]-e));if(t.pois>0){let n=Math.ceil(t.pois);t.pois-=e,Math.ceil(t.pois)<n&&this.hurt(t,t.poisN,t.poisS)}}hero(t,e){if(t.dead){t.dead-=e,t.dead<=0&&(t.dead=0,this.home(t),t.invul=1.5);return}if(t.out)return;let n=t.x,s=t.y;if(this.status(t,e),t.hp<=0)return;this.playing&&(t.sup=Math.min(100,t.sup+e*1.2)),Ft[t.cls].s.k==="rewind"&&(t.pastT=(t.pastT||0)-e)<=0&&(t.pastT=.25,(t.past||(t.past=[])).push({x:t.x,y:t.y,hp:t.hp}),t.past.length>12&&t.past.shift());let r=this.atHome(t)&&this.step!==rt.PREP;this.t-t.hurt>(r?1.5:4)&&this.step!==rt.FIGHT&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*(r?.22:.07)*e));let a=!!t.inp&&this.t-t.seen<3;if(a&&t.human===!1&&(t.tp=(t.tp+1)%1e3),t.human=a,t.pend&&(this.t>t.pend.t||t.pend.f())&&(t.pend=null),a){if(t.inp.tp===t.tp){let o=t.inp,l=Math.hypot(o.x-t.x,o.y-t.y);if(t.loc||t.dash||l>1.6){let c=1.2+26*e,h=l>c?c/l:1;t.x+=(o.x-t.x)*h,t.y+=(o.y-t.y)*h}else{let c=Ft[t.cls].spd*(t.slow>0||t.pois>0?.6:1)*(t.rage>0?1.25:1),h=Math.max(-.04,Math.min(.12,this.t-t.at)),f=this.t-t.at<.25?e:0,u=Math.min(1,e*7);t.x+=o.mx*c*f,t.y+=o.my*c*f,t.x+=(o.x+o.mx*c*h-t.x)*u,t.y+=(o.y+o.my*c*h-t.y)*u}t.dash?.jump||Sn(t,.5)}t.inp.mx||t.inp.my?(this.t-(t.lastFire||-9)>.35&&(t.ang=Math.atan2(t.inp.my,t.inp.mx)),t.mv=1):t.mv=0,t.inp.fire&&this.playing&&this.t-t.seen<.6&&this.attack(t,t.inp.ax,t.inp.ay)}else this.bot(t,e);if(t.whirl>0&&this.playing&&(t.whT-=e)<=0){t.whT=.25;let o=Ft[t.cls].s;this.area(t,t.x,t.y,o.r,o.dps*.25*this.mult(t)),t.lastFire=this.t,t.fireAng=t.ang}if(this.step===rt.PREP||this.step===rt.COUNT){let o=Wl(t.team);a||(t.x=Math.max(o.x-7,Math.min(o.x+7,t.x)),t.y=Math.max(-7,Math.min(7,t.y)))}if(t.dash){let o=t.dash;if(o.t-=e,!a)for(let c=0;c<3;c++)t.x+=Math.cos(o.a)*o.v*e/3,t.y+=Math.sin(o.a)*o.v*e/3,o.jump||Sn(t,.5);if(o.dmg){for(let l of[...this.units.values()])if(this.foe(t,l)&&!o.hit.has(l.id)&&Jt(t,l)<t.r+l.r+.7){o.hit.add(l.id);let c=this.hurt(l,o.dmg,t);o.steal&&this.heal(t,c*o.steal,1),o.stun&&this.stun(l,o.stun)}}o.t<=(a?-.12:0)&&(t.dash=null,a||Object.assign(t,this.free(t.x,t.y)))}a||(t.mv=Math.hypot(t.x-n,t.y-s)>.02?1:0)}walk(t,e,n,s,r){if(t.stun>0)return;wd(t.x,t.y,e,n,ma);let a=s*(t.slow>0?.6:1)*r,o=Math.hypot(e-t.x,n-t.y),l=Math.min(a,o);t.x+=ma.x*l,t.y+=ma.y*l,Sn(t,Math.min(t.r,.8)),this.t-(t.lastFire||-9)<.35||(t.ang=Math.atan2(ma.y,ma.x)),t.mv=1}unit(t,e){let n=ee[t.key];if(this.status(t,e),t.hp<=0)return;if(t.mv=0,t.cd-=e,t.sp-=e,t.life&&(t.life-=e,t.life<=0))return this.drop(t);if(t.stun>0)return;if(t.act){if(t.act.t-=e,t.act.go){let r=t.act;for(let a=0;a<2;a++)t.x+=Math.cos(r.a)*15*e/2,t.y+=Math.sin(r.a)*15*e/2,Sn(t,Math.min(t.r,.9));for(let a of[...this.units.values()])this.foe(t,a)&&!r.hit.has(a.id)&&Jt(t,a)<t.r+a.r+.3&&(r.hit.add(a.id),this.hurt(a,r.dmg,t),this.stun(a,.35))}if(t.act.t<=0){let r=t.act.f;t.act=null,r?.()}return}if(t.key==="coeur")return this.tower(t,n);t.think-=e,t.think<=0&&(t.think=.25+we()*.1,this.retarget(t,n));let s=t.tgt;if(t.key==="cheval"){let r=this.hearts[1-t.team];Jt(t,r)<t.r+r.r+1?this.swing(t,n,r):this.walk(t,r.x,0,n.spd,e);return}if(s){let r=Jt(t,s)-t.r-s.r,a=n.range||n.reach,o=n.sp2&&t.alt?n.sp2:n.sp;if(o&&t.sp<=0&&r<(o.k==="charge"?o.dist-1:o.k==="sum"?9:o.k==="line"?o.len-2:o.rad-.8))return this.special(t,o,s);if(r<=a&&(!n.range||ir(t.x,t.y,s.x,s.y))){if(this.swing(t,n,s),n.range&&r<2.5&&n.spd&&t.own<0){let l=Math.atan2(t.y-s.y,t.x-s.x);this.walk(t,t.x+Math.cos(l)*2,t.y+Math.sin(l)*2,n.spd*.6,e)}}else n.spd&&this.walk(t,s.x,s.y,n.spd,e);return}if(!(t.own>=0&&!n.spd)){if(t.own>=0){let r=this.heroes[t.own],a=t.id*2.4,o=r.x+Math.cos(a)*2,l=r.y+Math.sin(a)*2;if(Math.hypot(o-t.x,l-t.y)>.8){let c=li(bn(o,l));this.walk(t,c?r.x:o,c?r.y:l,n.spd,e)}return}if(n.army&&t.team<2){let r=this.hearts[1-t.team];return this.walk(t,r.x,0,n.spd,e)}if(n.spd){if(Math.hypot(t.x-t.hx,t.y-t.hy)>5)this.walk(t,t.hx,t.hy,n.spd*1.3,e);else if(Math.hypot(t.x-t.wx,t.y-t.wy)>.5)this.walk(t,t.wx,t.wy,n.spd*.4,e);else if(we()<e*.35){let r=this.free(t.hx+(we()-.5)*6,t.hy+(we()-.5)*6);t.wx=r.x,t.wy=r.y}this.t-t.hurt>5&&t.hp<t.mhp&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*.12*e))}}}tower(t,e){let n=s=>this.units.has(s.id)&&this.foe(t,s)&&!(s.team===2&&s.own<0)&&Jt(t,s)-s.r<e.range;if(!t.tgt||!n(t.tgt)){let s=null,r=1e9;for(let a of this.units.values())if(n(a)){let o=Jt(t,a)-a.r-(a.key==="cheval"?2:0);o<r&&(r=o,s=a)}t.tgt=s}t.tgt&&this.swing(t,e,t.tgt)}retarget(t,e){let n=t.team===2,s=t.tgt;if(s&&(!this.units.has(s.id)||!this.foe(t,s)||this.hidden(s,t)||Jt(t,s)>(e.ag||8)+6||n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)&&(t.tgt=null,n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)){t.think=2;return}if(t.own>=0&&e.spd){let o=this.heroes[t.own];if(Jt(t,o)>13){t.tgt=null,Jt(t,o)>22&&Object.assign(t,this.free(o.x+we()-.5,o.y+we()-.5));return}}if(t.tgt&&we()<.7)return;let r=null,a=e.ag;for(let o of this.units.values())if(this.foe(t,o)&&!this.hidden(o,t)){if(o.team===2&&t.own<0||n&&o.own<0&&!xe(o))continue;let l=Jt(t,o)-o.r;l<a&&(a=l,r=o)}t.tgt=r||t.tgt}swing(t,e,n){t.cd>0||(t.cd=e.cd*(t.slow>0?1.4:1),t.an=(t.an+1)%100,t.ang=Math.atan2(n.y-t.y,n.x-t.x),t.lastFire=this.t,t.act={t:e.range?.18:.22,f:()=>{let s=t.mul;e.range?this.shoot(t,e,Math.atan2(n.y-t.y,n.x-t.x),e.dmg*s,t.key==="coeur"?n:null):this.units.has(n.id)&&Jt(t,n)<e.reach+t.r+n.r+.7&&this.hurt(n,e.dmg*s,t)}})}special(t,e,n){t.alt=!t.alt;let s=Math.atan2(n.y-t.y,n.x-t.x);t.sp=e.cd,t.ang=s,t.lastFire=this.t,t.an=(t.an+1)%100;let r=+t.x.toFixed(1),a=+t.y.toFixed(1);e.k==="charge"&&(this.ev("w",1,r,a,e.dist,e.w,+s.toFixed(2),2,t.r),t.act={t:e.w,f:()=>{t.act={t:e.dist/15,go:1,a:s,dmg:e.dmg*t.mul,hit:new Set}}}),e.k==="line"&&(this.ev("w",1,r,a,e.len,e.w,+s.toFixed(2),2,e.wd),t.act={t:e.w,f:()=>{this.ev("r",r,a,+s.toFixed(2),e.len);for(let o of[...this.units.values()])if(this.foe(t,o)){let l=o.x-t.x,c=o.y-t.y,h=l*Math.cos(s)+c*Math.sin(s),f=Math.abs(c*Math.cos(s)-l*Math.sin(s));h>0&&h<e.len&&f<e.wd+o.r*.6&&this.hurt(o,e.dmg,t)}}}),e.k==="slam"&&(this.ev("w",0,r,a,e.rad,e.w,0,2),t.act={t:e.w,f:()=>{this.ev("a",t.key==="golave"?4:1,r,a,e.rad),this.area(t,t.x,t.y,e.rad,e.dmg)}}),e.k==="sum"&&(t.act={t:e.w,f:()=>{for(let o=0;o<e.count;o++){let l=this.free(t.x+Math.cos(o*1.6)*2,t.y+Math.sin(o*1.6)*2),c=this.mk(e.pet,2,l.x,l.y);c.tgt=n,this.ev("a",5,+l.x.toFixed(1),+l.y.toFixed(1),1.2)}}})}bot(t,e){let n=Ft[t.cls],s=t.br;if(t.dash||(s.t-=e,s.t<=0&&(s.t=.3+we()*.2,we()<.2&&(s.str*=-1),this.plan(t,n,s)),!this.playing||t.stun>0))return;let r=s.goal;if(!r)return;let a=n.spd*(t.rage>0?1.2:.95);if(r.k==="go"){Math.hypot(r.x-t.x,r.y-t.y)>.6&&this.walk(t,r.x,r.y,a,e);let u=this.aim(t,n.atk.range,0,0);u.u&&Jt(t,u.u)-u.u.r<n.atk.range&&this.attack(t,0,0);return}let o=r.u;if(!this.units.has(o.id)||!this.foe(t,o)){s.goal=null,s.t=0;return}let l=Jt(t,o)-o.r,c=n.atk.k==="melee",h=c?n.atk.range*.55:n.atk.range*.75,f=ir(t.x,t.y,o.x,o.y);if(l>h+.6||!f)this.walk(t,o.x,o.y,a,e);else{let u=Math.atan2(t.y-o.y,t.x-o.x)+s.str*.9,d=l<h*.6&&!c?1:.35;(!c||this.step===rt.FIGHT)&&this.walk(t,t.x+Math.cos(u)*2*d,t.y+Math.sin(u)*2*d,a*(d<1?.55:.9),e)}if(l<n.atk.range&&f&&!this.hidden(o,t)){let u=o.x-t.x+(o.mvx||0),d=o.y-t.y,m=(we()-.5)*.22,b=Math.hypot(u,d)||1,g=Math.cos(m),x=Math.sin(m),v=(u*g-d*x)/b,_=(u*x+d*g)/b;this.attack(t,v,_);let M=xe(o)||o.hp>n.atk.dmg*this.mult(t)*4,R=y=>y.k==="rewind"?t.past?.length>8&&t.past[0].hp-t.hp>t.mhp*.22:y.k==="rebirth"?t.hp<t.mhp*.55:y.k==="guard"||y.k==="wall"?t.hp<t.mhp*.6||this.heroes.some(E=>E.team===t.team&&!E.dead&&!E.out&&Jt(E,t)<7&&E.hp<E.mhp*.5):["nova","taunt","whirl","drain","dome"].includes(y.k)?l<y.r-.5:y.k==="dash"?l<y.dist&&t.hp>t.mhp*.35:M;if(xe(o)&&t.cdR<=0&&we()<.01)return void this.roll(t,-_*s.str,v*s.str);let A=y=>y.range||8,p=y=>Math.min(1,(l+o.r)/A(y));t.cdS<=0&&we()<.04&&R(n.s)?this.cast(t,1,v*p(n.s),_*p(n.s)):t.sup>=100&&we()<.03&&M&&R(n.u)&&this.cast(t,2,v*p(n.u),_*p(n.u))}}plan(t,e,n){let s=this.teams[t.team],r=this.stage===3&&this.step===rt.FARM&&Tn(t.cls)<3;if((this.step===rt.PREP||this.step===rt.FARM&&this.atHome(t))&&this.t-(n.buy||0)>2){let v=Ft.map((M,R)=>R).filter(M=>Ft[M].rk>Tn(t.cls)&&Ft[M].cost<=t.gold),_=Math.max(...v.map(Tn));if(v.length)return n.buy=this.t,this.become(t,Vl(v.filter(M=>Tn(M)===_))),void(n.t=0)}if((this.step===rt.PREP||this.step===rt.FARM&&this.atHome(t))&&!r&&this.t-(n.buy||0)>2){n.buy=this.t;let v=[0,1,2,3].filter(M=>sr[M].cost[s.up[M]]<=t.gold),_=this.hearts[t.team];v.length&&this.buy(t,_.hp<_.mhp*.5&&v.includes(2)?2:Vl(v))}if(this.step===rt.FIGHT){let v=null,_=1e9;for(let M of this.units.values())if(this.foe(t,M)&&!(this.hidden(M,t)&&Jt(M,t)>9)){let R=Jt(t,M)+(xe(M)?M.hp/M.mhp*4:3);R<_&&(_=R,v=M)}n.goal=v?{u:v}:null;return}if(!this.playing)return void(n.goal=null);let a=t.hp/t.mhp,o=Wl(t.team),l=this.hearts[t.team];if(n.flee&&a<.85){n.goal={k:"go",x:o.x,y:t.slot*2-1};return}if(n.flee=0,a<.28){n.flee=1,n.goal={k:"go",x:o.x,y:t.slot*2-1};return}let c=null,h=9;for(let v of this.heroes)this.foe(t,v)&&!this.hidden(v,t)&&Jt(t,v)<h&&v.hp/v.mhp<a+.25&&v.lvl<=t.lvl+3&&(h=Jt(t,v),c=v);if(c)return void(n.goal={u:c});let f=null,u=1e9;for(let v of this.units.values())if(v.key&&ee[v.key].army&&v.team!==t.team&&Jt(v,l)<40){let _=Jt(v,t)-(v.key==="cheval"?6:0);_<u&&(u=_,f=v)}if(f&&(this.step===rt.ASSAULT||t.slot===0||Jt(f,l)<14))return void(n.goal={u:f});if(this.step===rt.ASSAULT){let v=this.hearts[1-t.team],_=[...this.units.values()].find(M=>M.team===t.team&&M.key==="cheval");return _&&Jt(_,v)>12?void(n.goal={k:"go",x:_.x+(t.team?-2:2),y:_.y+(t.slot?2.5:-2.5)}):void(n.goal={u:v})}if(t.gold>(r?5e3:1800)&&this.left>25)return void(n.goal={k:"go",x:o.x,y:0});let d=this.step===rt.FARM&&[...this.units.values()].find(v=>v.key==="boss");if(d&&a>.5&&(this.left<70||d.hp<d.mhp*.35||this.heroes.some(v=>v!==t&&v.team===t.team&&!v.dead&&Jt(v,d)<9)))return void(n.goal={u:d});let m=null,b=-1e9,g=e.atk.dmg/e.atk.cd*this.mult(t),x=[...this.units.values()].filter(v=>{let _=ee[v.key];return v.team===2&&v.key!=="boss"&&!_.extra&&_.dmg/_.cd*v.hp/g>t.mhp*.8});if(x.some(v=>v.tgt===t||v.tgt?.id===t.id))return void(n.goal={k:"go",x:o.x,y:0});for(let v of this.units.values())if(v.team===2&&v.key!=="boss"){let _=ee[v.key],M=v.hp/g;if(M>24+t.lvl||x.includes(v))continue;let R=(_.extra?15:Oh[_.rk])*(_.rk===En[this.stage].focus?1.6:1)/(M+Jt(t,v)/4.5+1.2)+(n.goal?.u===v?3:0)-(Math.sign(v.y)!==(t.slot?1:-1)?.8:0)-(v.x*(t.team?-1:1)>8?3:0);R>b&&(b=R,m=v)}n.goal=m?{u:m}:{k:"go",x:o.x*.3,y:t.slot?16:-16}}packHero(t){return[t.cls,t.lvl,t.lvl>=15?100:t.xp/ca(t.lvl)*100|0,Math.ceil(t.hp),t.mhp,Math.round(t.x*50),Math.round(t.y*50),Math.round((this.t-(t.lastFire||-9)<.35?t.fireAng??t.ang:t.ang)*50),t.an,Math.ceil(t.cdS*10),t.sup|0,kd(t)|(t.human?256:0),Math.ceil(t.dead*10),t.tp,t.k,t.d,t.dmgOut|0,t.goldOut,t.has,t.gold]}packUnit(t){return[t.id,ee[t.key].i,t.team,Math.round(t.x*20),Math.round(t.y*20),Math.ceil(t.hp),t.mhp,Math.round(t.ang*20),t.an,kd(t),t.own]}snap(t,e=[],n=null){let s=[];for(let r of this.units.values())if(!xe(r)){let a=this.packUnit(r);if(n){let o=a.join();if(!t&&n.get(r.id)===o)continue;n.set(r.id,o)}s.push(a)}if(n)for(let r of this.gone)n.delete(r[0]);return{t:+this.t.toFixed(3),F:t?1:0,p:[this.stage,this.step,+this.left.toFixed(1),this.winner],g:this.teams.map(r=>[r.wins,...r.up,Math.ceil(r.boss)]),h:this.heroes.map(r=>this.packHero(r)),u:s,x:this.gone.map(r=>r[0]),z:this.zones.map(r=>[r.id,r.look,+r.x.toFixed(1),+r.y.toFixed(1),r.r,r.src.team]),v:e}}static restore(t,e){let n=new i(t);for(let s of[...n.units.keys()])s>5&&n.units.delete(s);n.t=e.t,n.evId=e.lastEv+50,[n.stage,n.step,n.left,n.winner]=e.p,n.waveT=10,e.g.forEach((s,r)=>{n.teams[r]={wins:s[0],up:s.slice(1,5),boss:s[5]}}),e.heroes.forEach((s,r)=>{let a=n.heroes[r];Object.assign(a,{cls:s.cls,has:s.has,lvl:s.lvl,x:s.x,y:s.y,tp:s.tp,k:s.k,d:s.d,dmgOut:s.dmgOut,gold:s.purse,goldOut:s.gold,sup:s.sup,cdS:s.cdS,dead:s.dead,out:s.fl&128?1:0,r:Ft[s.cls].r}),a.mhp=n.hpMax(a),a.hp=a.dead||a.out?0:Math.min(a.mhp,Math.max(1,s.hp)),a.xp=s.xp/100*ca(s.lvl)});for(let s of e.units.values()){let r=Wn[s.kind];if(r==="coeur"){let o=n.hearts[s.team];o.hp=s.hp,o.mhp=s.mhp;continue}let a=n.mk(r,s.team,s.x,s.y,{id:s.id,own:s.own,mh:s.mhp/ee[r].hp,md:s.own>=0||ee[r].army?s.mhp/ee[r].hp:1});a.hp=s.hp,n.next=Math.max(n.next,s.id+1e3)}return n.bossCame=n.stage>ci.stage||n.teams.some(s=>s.boss>0)||[...n.units.values()].some(s=>s.key==="boss")||n.stage===ci.stage&&(n.step!==rt.FARM||n.left<ha.FARM-ci.after),n}},L1=["COUNT","FARM","PREP","INTRO","FIGHT","RESULT","ASSAULT","END"],kd=i=>(i.stun>0?1:0)|(i.slow>0||i.pois>0?2:0)|(i.frog>0?4:0)|(i.guard>0?8:0)|(i.titan>0?16:0)|(i.invul>0?32:0)|(i.hid>0?64:0)|(i.out?128:0)|(i.mv?512:0)|(i.act?1024:0)|(i.whirl>0?2048:0)|(i.rage>0?4096:0)|(i.phx>0?8192:0);var D1=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],N1=["localhost","127.0.0.1"].includes(location.hostname),Hd=N1&&new URLSearchParams(location.search).get("relay"),Gd=new TextEncoder,U1=new TextDecoder,Yl=i=>{let t=Gd.encode(i);return[t.length>>8,t.length&255,...t]};function Zl(i,t){let e=[],n=t.length;do{let r=n%128;n=n>>7,n&&(r|=128),e.push(r)}while(n);let s=new Uint8Array(1+e.length+t.length);return s[0]=i,s.set(e,1),s.set(t,1+e.length),s}var Vh=class{constructor(t,e,n,s){Object.assign(this,{url:t,topic:e,onText:n,onState:s,ready:!1,wait:500,closed:!1}),this.open()}open(){if(this.closed)return;this.buf=new Uint8Array(0),this.lastIn=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.retry()}t.binaryType="arraybuffer",t.onopen=()=>t.send(Zl(16,[...Yl("MQTT"),4,2,0,30,...Yl("rd"+Math.random().toString(36).slice(2,14))])),t.onmessage=e=>{this.ws===t&&this.read(new Uint8Array(e.data))},t.onclose=()=>{this.ws===t&&this.retry()},clearInterval(this.beat),this.beat=setInterval(()=>{if(Date.now()-this.lastIn>16e3)return this.kick();this.ready&&t.readyState===1&&t.send(Zl(192,[]))},5e3)}retry(){clearInterval(this.beat),clearTimeout(this.timer),this.ready=!1,this.onState(),!this.closed&&(this.timer=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,8e3))}kick(){let t=this.ws;this.ws=null;try{t?.close()}catch{}this.wait=500,clearTimeout(this.timer),clearInterval(this.beat),this.ready=!1,this.onState(),this.open()}read(t){this.lastIn=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n+2<=e.length;){let s=n+1,r=0,a=1,o;do{if(s>=e.length){this.buf=e.slice(n);return}o=e[s++],r+=(o&127)*a,a*=128}while(o&128&&a<3e8);if(s+r>e.length)break;let l=e[n]>>4,c=e.subarray(s,s+r);if(l===2){if(c[1]!==0){this.ws.close();return}this.ws.send(Zl(130,[0,1,...Yl(this.topic),0]))}else if(l===9)this.ready=!0,this.wait=500,this.onState();else if(l===3){let h=c[0]<<8|c[1];this.onText(U1.decode(c.subarray(2+h)))}n=s+r}this.buf=e.slice(n)}send(t){this.ready&&this.ws?.readyState===1&&this.ws.bufferedAmount<6e4&&this.ws.send(Zl(48,[...Yl(this.topic),...Gd.encode(t)]))}close(){this.closed=!0,clearInterval(this.beat),clearTimeout(this.timer);try{this.ws?.close()}catch{}}},$l=class{constructor(t,e,n,s){this.me=e,this.seq=0,this.run=Math.random().toString(36).slice(2,6),this.seen=new Set;let r=o=>{let l;try{l=JSON.parse(o)}catch{return}if(!l||typeof l!="object"||typeof l.f!="string"||l.f===e||l.f.length>20)return;let c=l.f+l.r+l.q;this.seen.has(c)||(this.seen.add(c),this.seen.size>1500&&(this.seen=new Set([...this.seen].slice(-500))),n(l))},a=()=>s(this.connected);this.relays=[],this.relays=(Hd?Hd.split(","):D1).map(o=>new Vh(o,"rdd-mini/v6/"+t,r,a)),this.wake=()=>{document.hidden||this.relays.forEach(o=>{(!o.ready||Date.now()-o.lastIn>7e3)&&o.kick()})},document.addEventListener("visibilitychange",this.wake),addEventListener("online",this.wake)}get connected(){return this.relays.some(t=>t.ready)}send(t){let e=JSON.stringify({...t,f:this.me,r:this.run,q:this.seq++});this.relays.forEach(n=>n.send(e))}close(){document.removeEventListener("visibilitychange",this.wake),removeEventListener("online",this.wake),this.relays.forEach(t=>t.close())}},F1={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]},Jl=class{constructor(t,e,n,s){Object.assign(this,{id:t,host:e,signal:n,onMessage:s,tries:0,last:0,asked:0}),e&&this.offer()}get open(){return this.dc?.readyState==="open"&&performance.now()-this.last<1200}check(){this.host&&!this.ended&&!this.open&&performance.now()-this.asked>(this.tries<4?7e3:2e4)&&this.offer()}fresh(){this.close();let t=this.pc=new RTCPeerConnection(F1);return t.ondatachannel=e=>this.use(e.channel),t}use(t){this.dc=t,t.onopen=()=>{this.last=performance.now(),this.tries=0},t.readyState==="open"&&t.onopen(),t.onmessage=e=>{this.last=performance.now();try{this.onMessage(JSON.parse(e.data))}catch{}}}async full(t){return t.iceGatheringState!=="complete"&&await new Promise(e=>{let n=setTimeout(e,1500);t.onicegatheringstatechange=()=>{t.iceGatheringState==="complete"&&(clearTimeout(n),e())}}),t.localDescription.sdp}async offer(){if(this.asked=performance.now(),this.tries++,!(typeof RTCPeerConnection>"u"))try{let t=this.fresh();this.use(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer());let e=await this.full(t);this.pc===t&&this.signal({k:"o",sdp:e})}catch{}}async got(t){try{if(t.k==="o"&&!this.host){let e=this.fresh();await e.setRemoteDescription({type:"offer",sdp:String(t.sdp)}),await e.setLocalDescription(await e.createAnswer());let n=await this.full(e);this.pc===e&&this.signal({k:"a",sdp:n})}else t.k==="a"&&this.host&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:String(t.sdp)})}catch{}}send(t){if(this.dc?.readyState!=="open"||this.dc.bufferedAmount>6e4)return!1;try{return this.dc.send(t),this.open}catch{return!1}}close(){try{this.dc?.close(),this.pc?.close()}catch{}this.dc=this.pc=null}end(){this.ended=!0,this.close()}};var lr=function(i,t){let s=i,r=xa[t],a=null,o=0,l=null,c=[],h={},f=function(p,y){o=s*4+17,a=(function(E){let S=new Array(E);for(let C=0;C<E;C+=1){S[C]=new Array(E);for(let L=0;L<E;L+=1)S[C][L]=null}return S})(o),u(0,0),u(o-7,0),u(0,o-7),b(),m(),x(p,y),s>=7&&g(p),l==null&&(l=M(s,r,c)),v(l,y)},u=function(p,y){for(let E=-1;E<=7;E+=1)if(!(p+E<=-1||o<=p+E))for(let S=-1;S<=7;S+=1)y+S<=-1||o<=y+S||(0<=E&&E<=6&&(S==0||S==6)||0<=S&&S<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=S&&S<=4?a[p+E][y+S]=!0:a[p+E][y+S]=!1)},d=function(){let p=0,y=0;for(let E=0;E<8;E+=1){f(!0,E);let S=qi.getLostPoint(h);(E==0||p>S)&&(p=S,y=E)}return y},m=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},b=function(){let p=qi.getPatternPosition(s);for(let y=0;y<p.length;y+=1)for(let E=0;E<p.length;E+=1){let S=p[y],C=p[E];if(a[S][C]==null)for(let L=-2;L<=2;L+=1)for(let P=-2;P<=2;P+=1)L==-2||L==2||P==-2||P==2||L==0&&P==0?a[S+L][C+P]=!0:a[S+L][C+P]=!1}},g=function(p){let y=qi.getBCHTypeNumber(s);for(let E=0;E<18;E+=1){let S=!p&&(y>>E&1)==1;a[Math.floor(E/3)][E%3+o-8-3]=S}for(let E=0;E<18;E+=1){let S=!p&&(y>>E&1)==1;a[E%3+o-8-3][Math.floor(E/3)]=S}},x=function(p,y){let E=r<<3|y,S=qi.getBCHTypeInfo(E);for(let C=0;C<15;C+=1){let L=!p&&(S>>C&1)==1;C<6?a[C][8]=L:C<8?a[C+1][8]=L:a[o-15+C][8]=L}for(let C=0;C<15;C+=1){let L=!p&&(S>>C&1)==1;C<8?a[8][o-C-1]=L:C<9?a[8][15-C-1+1]=L:a[8][15-C-1]=L}a[o-8][8]=!p},v=function(p,y){let E=-1,S=o-1,C=7,L=0,P=qi.getMaskFunction(y);for(let U=o-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let k=0;k<2;k+=1)if(a[S][U-k]==null){let q=!1;L<p.length&&(q=(p[L]>>>C&1)==1),P(S,U-k)&&(q=!q),a[S][U-k]=q,C-=1,C==-1&&(L+=1,C=7)}if(S+=E,S<0||o<=S){S-=E,E=-E;break}}},_=function(p,y){let E=0,S=0,C=0,L=new Array(y.length),P=new Array(y.length);for(let O=0;O<y.length;O+=1){let Y=y[O].dataCount,W=y[O].totalCount-Y;S=Math.max(S,Y),C=Math.max(C,W),L[O]=new Array(Y);for(let kt=0;kt<L[O].length;kt+=1)L[O][kt]=255&p.getBuffer()[kt+E];E+=Y;let Q=qi.getErrorCorrectPolynomial(W),bt=_a(L[O],Q.getLength()-1).mod(Q);P[O]=new Array(Q.getLength()-1);for(let kt=0;kt<P[O].length;kt+=1){let K=kt+bt.getLength()-P[O].length;P[O][kt]=K>=0?bt.getAt(K):0}}let U=0;for(let O=0;O<y.length;O+=1)U+=y[O].totalCount;let k=new Array(U),q=0;for(let O=0;O<S;O+=1)for(let Y=0;Y<y.length;Y+=1)O<L[Y].length&&(k[q]=L[Y][O],q+=1);for(let O=0;O<C;O+=1)for(let Y=0;Y<y.length;Y+=1)O<P[Y].length&&(k[q]=P[Y][O],q+=1);return k},M=function(p,y,E){let S=Vd.getRSBlocks(p,y),C=Wd();for(let P=0;P<E.length;P+=1){let U=E[P];C.put(U.getMode(),4),C.put(U.getLength(),qi.getLengthInBits(U.getMode(),p)),U.write(C)}let L=0;for(let P=0;P<S.length;P+=1)L+=S[P].dataCount;if(C.getLengthInBits()>L*8)throw"code length overflow. ("+C.getLengthInBits()+">"+L*8+")";for(C.getLengthInBits()+4<=L*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=L*8||(C.put(236,8),C.getLengthInBits()>=L*8));)C.put(17,8);return _(C,S)};h.addData=function(p,y){y=y||"Byte";let E=null;switch(y){case"Numeric":E=O1(p);break;case"Alphanumeric":E=B1(p);break;case"Byte":E=k1(p);break;case"Kanji":E=z1(p);break;default:throw"mode:"+y}c.push(E),l=null},h.isDark=function(p,y){if(p<0||o<=p||y<0||o<=y)throw p+","+y;return a[p][y]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let y=Vd.getRSBlocks(p,r),E=Wd();for(let C=0;C<c.length;C++){let L=c[C];E.put(L.getMode(),4),E.put(L.getLength(),qi.getLengthInBits(L.getMode(),p)),L.write(E)}let S=0;for(let C=0;C<y.length;C++)S+=y[C].dataCount;if(E.getLengthInBits()<=S*8)break}s=p}f(!1,d())},h.createTableTag=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+y+"px;",E+='">',E+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){E+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+p+"px;",E+=" height: "+p+"px;",E+=" background-color: ",E+=h.isDark(S,C)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},h.createSvgTag=function(p,y,E,S){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,y=C.margin,E=C.alt,S=C.title),p=p||2,y=typeof y>"u"?p*4:y,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let L=h.getModuleCount()*p+y*2,P,U,k,q,O="",Y;for(Y="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=C.scalable?"":' width="'+L+'px" height="'+L+'px"',O+=' viewBox="0 0 '+L+" "+L+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=S.text||E.text?' role="img" aria-labelledby="'+R([S.id,E.id].join(" ").trim())+'"':"",O+=">",O+=S.text?'<title id="'+R(S.id)+'">'+R(S.text)+"</title>":"",O+=E.text?'<description id="'+R(E.id)+'">'+R(E.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',k=0;k<h.getModuleCount();k+=1)for(q=k*p+y,P=0;P<h.getModuleCount();P+=1)h.isDark(k,P)&&(U=P*p+y,O+="M"+U+","+q+Y);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},h.createDataURL=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let E=h.getModuleCount()*p+y*2,S=y,C=E-y;return W1(E,E,function(L,P){if(S<=L&&L<C&&S<=P&&P<C){let U=Math.floor((L-S)/p),k=Math.floor((P-S)/p);return h.isDark(k,U)?0:1}else return 1})},h.createImgTag=function(p,y,E){p=p||2,y=typeof y>"u"?p*4:y;let S=h.getModuleCount()*p+y*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,y),C+='"',C+=' width="',C+=S,C+='"',C+=' height="',C+=S,C+='"',E&&(C+=' alt="',C+=R(E),C+='"'),C+="/>",C};let R=function(p){let y="";for(let E=0;E<p.length;E+=1){let S=p.charAt(E);switch(S){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=S;break}}return y},A=function(p){p=typeof p>"u"?2:p;let E=h.getModuleCount()*1+p*2,S=p,C=E-p,L,P,U,k,q,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},W="";for(L=0;L<E;L+=2){for(U=Math.floor((L-S)/1),k=Math.floor((L+1-S)/1),P=0;P<E;P+=1)q="\u2588",S<=P&&P<C&&S<=L&&L<C&&h.isDark(U,Math.floor((P-S)/1))&&(q=" "),S<=P&&P<C&&S<=L+1&&L+1<C&&h.isDark(k,Math.floor((P-S)/1))?q+=" ":q+="\u2588",W+=p<1&&L+1>=C?Y[q]:O[q];W+=`
`}return E%2&&p>0?W.substring(0,W.length-E-1)+Array(E+1).join("\u2580"):W.substring(0,W.length-1)};return h.createASCII=function(p,y){if(p=p||1,p<2)return A(y);p-=1,y=typeof y>"u"?p*2:y;let E=h.getModuleCount()*p+y*2,S=y,C=E-y,L,P,U,k,q=Array(p+1).join("\u2588\u2588"),O=Array(p+1).join("  "),Y="",W="";for(L=0;L<E;L+=1){for(U=Math.floor((L-S)/p),W="",P=0;P<E;P+=1)k=1,S<=P&&P<C&&S<=L&&L<C&&h.isDark(U,Math.floor((P-S)/p))&&(k=0),W+=k?q:O;for(U=0;U<p;U+=1)Y+=W+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(p,y){y=y||2;let E=h.getModuleCount();for(let S=0;S<E;S++)for(let C=0;C<E;C++)p.fillStyle=h.isDark(S,C)?"black":"white",p.fillRect(C*y,S*y,y,y)},h};lr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};lr.createStringToBytes=function(i,t){let e=(function(){let s=G1(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),d=h<<8|f;o[u]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Ze={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},xa={L:1,M:0,Q:3,H:2},Xi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},qi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Xi.PATTERN000:return function(o,l){return(o+l)%2==0};case Xi.PATTERN001:return function(o,l){return o%2==0};case Xi.PATTERN010:return function(o,l){return l%3==0};case Xi.PATTERN011:return function(o,l){return(o+l)%3==0};case Xi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Xi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Xi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Xi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=_a([1],0);for(let l=0;l<a;l+=1)o=o.multiply(_a([1,Yi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Ze.MODE_NUMBER:return 10;case Ze.MODE_ALPHA_NUM:return 9;case Ze.MODE_8BIT_BYTE:return 8;case Ze.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Ze.MODE_NUMBER:return 12;case Ze.MODE_ALPHA_NUM:return 11;case Ze.MODE_8BIT_BYTE:return 16;case Ze.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Ze.MODE_NUMBER:return 14;case Ze.MODE_ALPHA_NUM:return 13;case Ze.MODE_8BIT_BYTE:return 16;case Ze.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let d=0,m=a.isDark(f,u);for(let b=-1;b<=1;b+=1)if(!(f+b<0||o<=f+b))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||b==0&&g==0||m==a.isDark(f+b,u+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let d=0;a.isDark(f,u)&&(d+=1),a.isDark(f+1,u)&&(d+=1),a.isDark(f,u+1)&&(d+=1),a.isDark(f+1,u+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Yi=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),_a=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Yi.gexp(Yi.glog(n.getAt(a))+Yi.glog(s.getAt(o)));return _a(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Yi.glog(n.getAt(0))-Yi.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Yi.gexp(Yi.glog(s.getAt(o))+r);return _a(a,0).mod(s)},n},Vd=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case xa.L:return i[(s-1)*4+0];case xa.M:return i[(s-1)*4+1];case xa.Q:return i[(s-1)*4+2];case xa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let d=0;d<h;d+=1)l.push(t(f,u))}return l},e})(),Wd=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},O1=function(i){let t=Ze.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},B1=function(i){let t=Ze.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},k1=function(i){let t=Ze.MODE_8BIT_BYTE,e=i,n=lr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},z1=function(i){let t=Ze.MODE_KANJI,e=i,n=lr.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Xd=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},H1=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},G1=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},V1=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,d={};return d.write=function(m,b){if(m>>>b)throw"length over";for(;f+b>=8;)h.writeByte(255&(m<<f|u)),b-=8-f,m>>>=8-f,u=0,f=0;u=m<<f|u,f=f+b},d.flush=function(){f>0&&h.writeByte(u)},d},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,d=l();for(let v=0;v<h;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let m=Xd(),b=a(m);b.write(h,u);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let v=String.fromCharCode(s[g]);g+=1,d.contains(x+v)?x=x+v:(b.write(d.indexOf(x),u),d.size()<4095&&(d.size()==1<<u&&(u+=1),d.add(x+v)),x=v)}return b.write(d.indexOf(x),u),b.write(f,u),b.flush(),m.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},W1=function(i,t,e){let n=V1(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Xd();n.write(s);let r=H1(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},qd=lr,Db=lr.stringToBytes;var ya={feather:'<path d="M22 2c-9 0-16 5-17 13l-3 7 3-1 2-4c8 0 14-6 15-15zM8 15l8-8-6 9z"/>',wing:'<path d="M2 3c9-1 17 3 20 10-2-1-4-1-5 0 1 1 2 3 2 5-2-1-4-1-5 0 0 1 0 2-1 4C7 20 2 12 2 3z"/>',phoenix:'<path d="M12 1l2.500 5C18 5 21 3 23 1c0 8-3 12-7 13l3 8-7-5-7 5 3-8C4 13 1 9 1 1c2 2 5 4 8.500 5z"/>',clock:'<path fill-rule="evenodd" d="M12 1a11 11 0 100 22 11 11 0 000-22zm-1.500 5h3v5.500l4 2.500-1.500 2.500-5.500-3.500z"/>',rewind:'<path d="M12 4v16L1 12zM23 4v16l-11-8z"/>',hourglass:'<path d="M4 1h16v3h-2c0 4-2 6-4 8 2 2 4 4 4 8h2v3H4v-3h2c0-4 2-6 4-8-2-2-4-4-4-8H4z"/>',axe:'<path d="M4 22l-2-2L13 9l-3-3c3-4 8-5 12-4 1 4 0 9-4 12l-3-3z"/>',spin:'<path d="M12 2a10 10 0 019.500 7l-3 1A7 7 0 0012 5V9L6 4.500 12 0zM12 22a10 10 0 01-9.500-7l3-1A7 7 0 0012 19v-4l6 4.500L12 24z"/>',bomb:'<path d="M10 8a7.500 7.500 0 107 7c0-2-.7-3.500-1.700-4.700l2-2 1.200 1.200 3-3-4-4-3 3 1 1-2 2A7.500 7.500 0 0010 8z"/>',turret:'<path d="M2 7h11V4h4v3a5 5 0 013 9l3 6h-4l-3-5h-4l-3 5H5l3-6a5 5 0 01-1-5H2z"/>',claw:'<path d="M3 2c3 6 3 12 1 20C9 16 9 8 3 2zM10 2c3 6 3 12 1 20 5-6 5-14-1-20zM17 2c3 6 3 12 1 20 5-6 5-14-1-20z"/>',drop:'<path d="M12 1c4 6 7 10 7 14a7 7 0 01-14 0c0-4 3-8 7-14z"/>',roll:'<path d="M12 3a9 9 0 11-8.500 6l3 1A6 6 0 1012 6v3.500L5.500 5 12 .5z"/>',sword:'<path d="M20 2l2 2-10 11 2 2-2 2-2.500-2.500L5 21l-2-2 4.500-4.500L5 12l2-2 2 2z"/>',bow:'<path d="M4 20L20 4M20 4h-6M20 4v6M5 6c6 0 13 7 13 13l-3-1C14 13 11 10 6 9z"/>',bolt:'<path d="M14 1L4 14h6l-2 9 12-14h-7z"/>',fire:'<path d="M12 1c1 5 7 7 7 14a7 7 0 01-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-10z"/>',shield:'<path d="M12 1l9 3v8c0 6-4 9-9 11-5-2-9-5-9-11V4z"/>',dash:'<path d="M2 6h9v-4l11 10-11 10v-4H2l5-6z"/>',snow:'<path d="M10.500 1h3v7l6-3.500 1.500 2.600L15 10.700v2.600l6 3.600-1.500 2.600-6-3.500v7h-3v-7l-6 3.500L3 16.900l6-3.600v-2.600L3 7.100l1.500-2.600 6 3.500z"/>',skull:'<path d="M12 2c6 0 9 4 9 9 0 3-1 5-3 6v4H6v-4c-2-1-3-3-3-6 0-5 3-9 9-9zM8 9.500a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z"/>',eye:'<path d="M1 12c4-7 18-7 22 0-4 7-18 7-22 0zm11-3.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z"/>',plus:'<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>',sun:'<circle cx="12" cy="12" r="5.500"/><path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 4.500L4.500 3l3 3L6 7.500zM16.500 18l1.500-1.500 3 3-1.500 1.500zM19.500 3L21 4.500l-3 3L16.500 6zM6 16.500L7.500 18l-3 3L3 19.500z"/>',fist:'<path d="M4 9l2-4h12l3 5v6l-4 5H8l-4-4z"/>',star:'<path d="M12 1l3.300 7.200 7.700.9-5.700 5.300 1.500 7.800L12 18.300 5.200 22.200l1.500-7.800L1 9.100l7.700-.9z"/>',dragon:'<path d="M2 14c2-8 8-11 14-10l5-3-1 6 2 4-6 1-3 4 4 5H7c3-2 3-4 1-6z"/>',rain:'<path d="M5 1l3 10H2zM12 5l3 10H9zM19 1l3 10h-6zM5 14l2 8H3zM19 14l2 8h-4z"/>',armor:'<path d="M7 2l5 3 5-3 5 4-3 5v10H5V11L2 6z"/>',castle:'<path d="M2 3h4v3h3V3h6v3h3V3h4v19h-7v-6H9v6H2z"/>',horse:'<path d="M7 22c0-6 2-8 4-9l-6 2-3-4 8-8 1-2 3 3c5 2 7 8 6 18z"/>'},Wh=[["sword","dash","shield"],["fire","fire","snow"],["bow","bow","rain"],["skull","skull","skull"],["sword","dash","eye"],["sword","fist","shield"],["fist","fist","star"],["bolt","bolt","fire"],["fire","dash","dragon"],["axe","spin","fist"],["bomb","turret","rain"],["claw","dash","drop"],["sword","castle","sun"],["feather","wing","phoenix"],["clock","rewind","hourglass"]];var it=i=>document.getElementById(i),Kt=()=>performance.now()/1e3,Kh=i=>Array.from({length:i},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),tp={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},xs={get(i){try{return sessionStorage.getItem(i)}catch{return null}},set(i,t){try{sessionStorage.setItem(i,t)}catch{}}},jl=i=>String(i??"").replace(/[<>&"]/g,"").trim().slice(0,12)||"Joueur",ep=["Chatounette","Baby Jo","Testo","JawLine","Giga Chad","Poire"],Vt={id:xs.get("rddId")||Kh(8),name:jl(tp.get("rddName")||"Joueur "+(Math.random()*90+10|0)),j:null,want:null};xs.set("rddId",Vt.id);var ze,$i=[],he=null,np="",Ne=new Map,V=null;var pi,X1=()=>{try{pi||(pi=new(window.AudioContext||window.webkitAudioContext)),pi.state!=="running"&&pi.resume()}catch{}},Yd={};function Rn(i,t,e="square",n=.05,s=i,r=e+i){if(!pi||pi.state!=="running")return;let a=pi.currentTime;if(a-(Yd[r]||0)<.06)return;Yd[r]=a;let o=pi.createOscillator(),l=pi.createGain();o.type=e,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(30,s),a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(8e-4,a+t),o.connect(l).connect(pi.destination),o.start(),o.stop(a+t)}var Zi=(i,t=.11)=>i.forEach((e,n)=>setTimeout(()=>Rn(e,.22,"triangle",.12,e,"t"+n),n*t*1e3));addEventListener("pointerdown",X1,!0);var Yh=class{constructor(t,e){Object.assign(this,{id:e.id,seats:t,host:e.host,ep:e.ep||1,hostId:e.hostId,solo:!!e.solo,view:new pa,sim:null,acc:0,ch:[{per:.05,keep:.18},{per:.1,keep:.36}],log:[],links:new Map,casts:[],castId:Date.now()%1e6*100,inT:0,heard:Kt(),over:!1}),this.me=t.findIndex(n=>n.pid===Vt.id),this.my={x:0,y:0,tp:-1,dash:null,ang:0},this.host&&(this.sim=new ga(t),this.view.auto=!1),this.connect()}connect(){if(!this.solo){for(let t of this.links.values())t.end();if(this.links.clear(),this.host)for(let t of this.seats)t.human&&t.pid!==Vt.id&&this.link(t.pid);this.host||this.link(this.hostId)}}link(t){this.links.has(t)||this.links.set(t,new Jl(t,this.host,e=>he?.send({t:"rtc",to:t,g:this.id,...e}),e=>this.got(e,t)))}got(t,e){if(t.g===this.id&&(t.t==="s"&&!this.host&&e===this.hostId&&t.ep===this.ep&&(this.heard=Kt(),this.view.apply(t.s,Kt())),t.t==="i"&&this.host)){let n=this.seats.findIndex(r=>r.pid===e),s=this.sim.heroes[n];s&&t.n>(s.inN||0)&&(s.inN=t.n,this.input(s,t.i,t.c),s.loc=0)}}input(t,e,n){if(!Array.isArray(e)||e.some(u=>typeof u!="number"||!isFinite(u)))return;t.seen=this.sim.t,t.at=this.sim.t+this.acc+Math.min(.1,Kt()-(this.tickT||Kt()));let[s,r,a,o,l,c,h,f]=e;if(t.inp={x:s/50,y:r/50,tp:a,mx:o,my:l,fire:c,ax:h,ay:f},Array.isArray(n))for(let u of n.slice(0,8))Array.isArray(u)&&!t.casts.has(u[0])&&(t.casts.add(u[0]),t.casts.size>60&&(t.casts=new Set([...t.casts].slice(-30))),u[1]===1||u[1]===2?this.soon(t,()=>this.sim.playing&&this.sim.cast(t,u[1],+u[2]||0,+u[3]||0)):u[1]===3?this.sim.buy(t,u[2]|0):u[1]===4?this.sim.become(t,u[2]|0):u[1]===5&&this.soon(t,()=>this.sim.roll(t,+u[2]||0,+u[3]||0)))}soon(t,e){e()||(t.pend={f:e,t:this.sim.t+.3})}order(...t){let e=[this.castId++,...t];this.casts.push({c:e,t:Kt()}),this.inT=0,this.host&&this.input(this.sim.heroes[this.me],this.packIn(),[e])}packIn(){let t=this.my,e=Mt;return[Math.round(t.x*50),Math.round(t.y*50),t.tp,+e.mx.toFixed(2),+e.my.toFixed(2),Zd()?1:0,+e.ax.toFixed(2),+e.ay.toFixed(2)]}tick(t){let e=Kt();if(this.tickT=e,this.host){let n=this.sim,s=n.heroes[this.me];for(this.acc=Math.min(this.acc+t,.2);this.acc>=1/30;){this.acc-=1/30,this.my.tp>=0&&(this.input(s,this.packIn(),null),s.loc=1),n.tick(1/30);let r=n.evs;if(n.evs=[],!this.solo)for(let a of r)this.log.push([e,a]);this.view.apply(n.snap(!0,r),e)}this.view.off=n.t+this.acc-e,this.view.delay=1/30,this.solo||this.broadcast(e)}else{this.casts=this.casts.filter(o=>e-o.t<.8);let n=this.links.get(this.hostId),s=n?.open;if(e-this.inT>(s?.05:.085)){this.inT=e;let o={t:"i",g:this.id,n:this.inN=Math.max((this.inN||0)+1,Date.now()%1e9),i:this.packIn(),c:this.casts.map(l=>l.c)};n?.send(JSON.stringify(o))||he?.send(o)}let r=Ne.get(this.hostId),a=e-this.heard;this.view.t>0&&(a>12||a>3.5&&!(r&&e-r.seen<2.5))&&this.takeOver(e)}this.view.update(e),this.move(t),this.host||this.strike(t)}broadcast(t){let e=this.sim;for(;this.log.length&&t-this.log[0][0]>.4;)this.log.shift();let n=[[],[]];for(let s of this.seats)if(s.human&&s.pid!==Vt.id&&Ne.has(s.pid)){let r=this.links.get(s.pid);r?.check(),n[r?.open?0:1].push(r)}this.ch.forEach((s,r)=>{if(!n[r].length)return void(s.fullT=0);if(t-(s.t||0)<s.per)return;s.t=t-(s.t||0)<s.per*2?s.t+s.per:t;let a=t-(s.fullT||0)>1;a&&(s.fullT=t);let o={t:"s",g:this.id,ep:this.ep,s:e.snap(a,this.log.filter(c=>t-c[0]<s.keep).map(c=>c[1]),s.sent||(s.sent=new Map))};r&&he?.send(o);let l=JSON.stringify(o);for(let c of n[r])c?.send(l)})}strike(t){let e=this.my,n=this.view.heroes[this.me];if(!n)return;e.cdA=Math.max(0,(e.cdA||0)-t);let s=this.view.step;if(!Zd()||e.stop||e.dash||e.cdA>0||n.fl&2048||!(s===rt.FARM||s===rt.FIGHT||s===rt.ASSAULT))return;let r=Ft[n.cls],a=r.atk,o=Mt.ax||Mt.ay?Math.atan2(Mt.ay,Mt.ax):this.auto(a.range).a;e.cdA=Math.ceil(a.cd*(n.fl&4096?.75:1)*30)/30+.01,this.pose(n,o),n.r0=r.r,a.k==="melee"?(ze.mineHit(n,a,o,n.fl&16),Rn(220,.1,"triangle",.1,90)):(ze.mineShot(n,a,o),Rn(520+a.look*30,.09,"square",.022,260,"shot"))}pose(t,e){let n=this.my;n.shotN=(n.shotN||0)+1,t.anL=n.shotN%100,n.fireA=n.ang=e,n.fire=Kt()+.35,t.ang=e}takeOver(t){if([Vt,...Ne.values()].filter(s=>s.id!==this.hostId&&this.seats.some(r=>r.pid===s.id)&&(s===Vt||t-s.seen<3.2)).sort((s,r)=>s.j-r.j)[0]!==Vt||!he?.connected)return;let n=this.seats.find(s=>s.pid===this.hostId);n&&(n.away=!0),this.host=!0,this.ep++,this.hostId=Vt.id,this.sim=ga.restore(this.seats,this.view),this.view.auto=!1;for(let s of this.view.heroes)s.anL=void 0;this.log=[],this.connect(),Ei(),va("Tu h\xE9berges maintenant la partie")}adopt(t,e){if(t.ep<this.ep||t.ep===this.ep&&e>this.hostId)return;let n=e!==this.hostId||t.ep!==this.ep;if(this.ep=t.ep,this.hostId=e,this.seats=t.s,this.me=t.s.findIndex(s=>s.pid===Vt.id),n){this.heard=Kt(),this.host=!1,this.sim=null;let s=new pa;s.lastEv=this.view.lastEv,this.view=s,this.my.tp=-1,this.connect()}}move(t){let e=this.view.heroes[this.me],n=this.my;if(!e)return;let s=Ft[e.cls],r=this.view.step;e.tp!==n.tp&&(n.tp=e.tp,n.x=e.tx,n.y=e.ty,n.dash=null,n.ang=e.ang);let a=!(e.dead>0||e.fl&1||e.fl&128)&&r!==rt.INTRO&&r!==rt.RESULT&&r!==rt.END;if(e.air=0,n.stop=!a,n.cdR=Math.max(0,(n.cdR||0)-t),n.dash){let l=n.dash;l.t-=t;for(let c=0;c<3;c++)n.x+=Math.cos(l.a)*l.v*t/3,n.y+=Math.sin(l.a)*l.v*t/3,l.jump||Sn(n,.5);if(l.jump&&(e.air=Math.sin(Math.max(0,1-l.t/l.T)*Math.PI)*2.6),l.t<=0){n.dash=null;for(let c=0;c<6&&(c===0||li(bn(n.x,n.y)));c++)Sn(n,.55)}}else if(a&&(Mt.mx||Mt.my)){let l=s.spd*(e.fl&2?.6:1)*(e.fl&4096?1.25:1)*t;n.x+=Mt.mx*l,n.y+=Mt.my*l,Sn(n,.5),n.ang=Math.atan2(Mt.my,Mt.mx)}if(r===rt.PREP||r===rt.COUNT){let l=this.seats[this.me].team?Vn-5:5-Vn;n.x=Math.max(l-7,Math.min(l+7,n.x)),n.y=Math.max(-7,Math.min(7,n.y))}e.moving=a&&!!(Mt.mx||Mt.my||n.dash),e.x=n.x,e.y=n.y,this.host?(e.pan!==e.an&&(e.pan=e.an,n.fire=Kt()+.35,n.ang=this.sim.heroes[this.me].ang),n.fire>Kt()||(e.ang=n.ang)):n.fire>Kt()?e.ang=n.fireA:e.ang=n.ang,n.lock?.[1]>Kt()&&(e.cdS=Math.max(e.cdS,s.s.cd-.8)),n.lock?.[2]>Kt()&&(e.sup=Math.min(e.sup,20));let o=n.want;o&&(n.want=null,Kt()<o.t&&o.f(o.t))}cast(t,e,n,s=Kt()+.3){var h;let r=this.view.heroes[this.me];if(!r)return;let a=t===1?Ft[r.cls].s:Ft[r.cls].u,o=(h=this.my).lock||(h.lock={});if(Kt()<s&&!this.my.stop&&!(o[t]>Kt())&&(t===1?r.cdS<.3:r.sup>=100)&&(this.my.dash||t===1&&r.cdS>0))return void(this.my.want={t:s,f:f=>this.cast(t,e,n,f)});if(this.my.stop||o[t]>Kt()||this.my.dash||(t===1?r.cdS>0:r.sup<100)||!(this.view.step===rt.FARM||this.view.step===rt.FIGHT||this.view.step===rt.ASSAULT))return Rn(140,.1,"sine",.06);if(!e&&!n){let f=a.range||a.dist||8,u=this.auto(f);e=Math.cos(u.a)*u.d/f,n=Math.sin(u.a)*u.d/f}let l=Math.atan2(n,e),c=this.my;if(c.ang=l,a.k==="dash"&&(c.dash={a:l,v:22,t:a.dist/22}),a.k==="jump"){let f=Math.min(1,Math.hypot(e,n))*a.range;c.dash={a:l,v:f/.5,t:.5,T:.5,jump:1}}t===1?r.cdS=a.cd:r.sup=0,o[t]=Kt()+.8,this.host||(this.pose(r,l),a.k==="shot"&&(r.r0=Ft[r.cls].r,ze.mineShot(r,a,l))),this.order(t,+e.toFixed(3),+n.toFixed(3)),Rn(t===1?420:260,.3,"sawtooth",.06,t===1?900:1200)}roll(t=Kt()+.3){let e=this.view.heroes[this.me],n=this.my,s=this.view.step;if(e&&!n.stop&&Kt()<t&&(n.dash||n.cdR>0)&&n.cdR<.3)return void(n.want={t,f:a=>this.roll(a)});if(!e||n.stop||n.dash||n.cdR>0||s===rt.INTRO||s===rt.RESULT||s===rt.END)return;let r=Mt.mx||Mt.my?Math.atan2(Mt.my,Mt.mx):n.ang;n.ang=r,n.fire=0,n.cdR=wn.cd,n.dash={a:r,v:wn.v,t:wn.t},ze.roll(e),this.order(5,+Math.cos(r).toFixed(3),+Math.sin(r).toFixed(3)),Rn(300,.18,"triangle",.07,620)}auto(t){let e=this.my,n=this.seats[this.me].team,s=null,r=t+1,a=this.view,o=(l,c,h)=>{let f=Math.hypot(l.x-e.x,l.y-e.y)-c-(h?1:0);f<r&&ir(e.x,e.y,l.x,l.y)&&(r=f,s=l)};a.heroes.forEach((l,c)=>{this.seats[c].team!==n&&l.vis&&o(l,.6,1)});for(let l of a.units.values())l.team!==n&&l.hp>0&&!(a.step===rt.FIGHT&&l.own<0)&&o(l,ee[l.key].r);return s?{a:Math.atan2(s.y-e.y,s.x-e.x),d:Math.min(t,Math.hypot(s.x-e.x,s.y-e.y))}:{a:e.ang,d:t*.7}}end(){for(let t of this.links.values())t.end()}},Mt={mx:0,my:0,fire:!1,tap:0,ax:0,ay:0,aim:null},Ql=new Set,Zd=()=>Mt.fire||Kt()<Mt.tap,Zh=i=>{try{navigator.vibrate?.(i)}catch{}};function q1(){let i=it("stickZone"),t=it("stick"),e=t.firstElementChild,n=null,s,r,a,o=()=>{t.style.left=t.style.top="",t.style.bottom="",e.style.transform=""};i.onpointerdown=c=>{n===null&&(n=c.pointerId,i.setPointerCapture(n),a=t.offsetWidth/2,s=Math.max(a*.9,c.clientX),r=Math.min(innerHeight-a*.7,c.clientY),t.style.left=s-a+"px",t.style.top=r-a+"px",t.style.bottom="auto")},i.onpointermove=c=>{if(c.pointerId!==n)return;let h=c.clientX-s,f=c.clientY-r,u=Math.hypot(h,f),d=a*.75;u>d&&(h*=d/u,f*=d/u,u>d*1.6&&(s+=(c.clientX-s)*(1-d*1.6/u),r+=(c.clientY-r)*(1-d*1.6/u),t.style.left=s-a+"px",t.style.top=r-a+"px")),e.style.transform=`translate(${h}px,${f}px)`;let m=Math.min(1,u/d);if(m<.18)Mt.mx=Mt.my=0;else{let b=Math.min(1,m*1.25);Mt.mx=h/(u>d?d:u)*b,Mt.my=f/(u>d?d:u)*b}};let l=c=>{c.pointerId===n&&(n=null,Mt.mx=Mt.my=0,o())};i.onpointerup=i.onpointercancel=i.onlostpointercapture=l}function jh(i,t){let e=null,n,s,r=0,a=()=>innerHeight*.2;i.onpointerdown=o=>{e===null&&(e=o.pointerId,i.setPointerCapture(e),n=o.clientX,s=o.clientY,t?Mt.aim={slot:t,x:0,y:0}:(Mt.fire=!0,Mt.tap=0,r=Kt(),Mt.ax=Mt.ay=0,V&&(V.inT=0)),o.preventDefault())},i.onpointermove=o=>{var f;if(o.pointerId!==e)return;let l=(o.clientX-n)/a(),c=(o.clientY-s)/a(),h=Math.hypot(l,c);h>1&&(l/=h,c/=h),h<.22&&(l=c=0),t?Mt.aim&&(Mt.aim.x=l,Mt.aim.y=c,(f=Mt.aim).moved||(f.moved=h>.3)):(Mt.ax=l,Mt.ay=c)},i.onpointerup=o=>{if(o.pointerId===e){if(e=null,t){let l=Mt.aim;Mt.aim=null,l&&!(l.moved&&!l.x&&!l.y)&&V?.cast(t,l.x,l.y)}else if(Mt.fire=!1,Kt()-r<.2){let l=V?.host?V.sim.heroes[V.me].cdA:V?.my.cdA||0;Mt.tap=r+.24+(l<.4?l:0)}}},i.onpointercancel=()=>{e=null,t?Mt.aim=null:Mt.fire=!1}}q1();jh(it("bA"),0);jh(it("bS"),1);jh(it("bU"),2);it("bR").querySelector("svg").innerHTML=ya.roll;it("bR").onpointerdown=i=>{V?.roll(),Zh(8),i.preventDefault()};var ip=()=>{let i=s=>Ql.has(s),t=(i("KeyD")||i("ArrowRight")?1:0)-(i("KeyA")||i("ArrowLeft")?1:0),e=(i("KeyS")||i("ArrowDown")?1:0)-(i("KeyW")||i("ArrowUp")?1:0),n=Math.hypot(t,e)||1;Mt.mx=t/n,Mt.my=e/n};addEventListener("keydown",i=>{!V||i.repeat||i.target.tagName==="INPUT"||(Ql.add(i.code),ip(),i.code==="Space"&&(Mt.fire=!0,Mt.ax=Mt.ay=0,i.preventDefault()),i.code==="KeyE"&&V.cast(1,0,0),i.code==="KeyR"&&V.cast(2,0,0),i.code.startsWith("Shift")&&V.roll(),i.code==="KeyF"&&!it("act").hidden&&it("act").click())});addEventListener("keyup",i=>{Ql.delete(i.code)&&(ip(),i.code==="Space"&&(Mt.fire=!1))});addEventListener("blur",()=>{Ql.clear(),Mt.mx=Mt.my=0,Mt.fire=!1});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Ki=i=>{it("info").hidden=!0;for(let t of["home","lobby","end"])it(t).hidden=t!==i;it("hud").hidden=i!=="play",it("labels").hidden=i!=="play",document.body.classList.toggle("play",i==="play"),_s=i},_s="home",$d,di=(i,t="",e=3)=>{let n=it("banner");n.firstElementChild.textContent=i,n.lastElementChild.textContent=t,n.classList.add("on"),clearTimeout($d),$d=setTimeout(()=>n.classList.remove("on"),e*1e3)},va=i=>di("",i,3),Jd=i=>(i=Math.max(0,Math.ceil(i)),(i/60|0)+":"+String(i%60).padStart(2,"0"));async function Qh(){try{matchMedia("(pointer:coarse)").matches&&!document.fullscreenElement&&await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}try{sp=await navigator.wakeLock?.request("screen")}catch{}}var sp;document.addEventListener("visibilitychange",async()=>{if(ze.pace.calm(),!document.hidden&&V&&!V.over)try{sp=await navigator.wakeLock?.request("screen")}catch{}});function tu(i,t){V?.end(),ze.clear(),Mt.aim=null,Mt.tap=0,it("banner").classList.remove("on"),it("shop").hidden=it("info").hidden=!0,V=new Yh(i,t),hr={},Ki("play"),ze.pace.calm(4),ze.resize()}var Y1={farm:i=>di(En[i].farm,`\xC9tape ${i+1} sur 4 : chasse, puis ach\xE8te une classe au ch\xE2teau`,4),prep:()=>{di("Pr\xE9paration","D\xE9pense ton or au ch\xE2teau",1.5),V.view.heroes[V.me]?.purse>=500&&it("info").hidden&&(it("shop").hidden=!1,hr.shop=null)},battle:i=>{it("info").hidden=it("shop").hidden=!0,di(En[i].battle,"Combat 2 contre 2, sans retour en jeu",3.2)},fight:()=>di("Combattez !","",1.2),won:i=>{let t=V.seats[V.me].team;di(i<0?"\xC9galit\xE9":i===t?"Bataille gagn\xE9e !":"Bataille perdue",i<0?"":i===t?"Votre cheval de bois part \xE0 l'attaque":"Un cheval de bois arrive : d\xE9fendez votre C\u0153ur",3.6),Zi(i===t?[523,659,784,1046]:[392,330,262])},horse:i=>{V.view.step!==rt.RESULT&&va(i===V.seats[V.me].team?"Votre cheval de bois avance sur la route":"Un cheval de bois ennemi arrive !")},assault:()=>di("Assaut final","Le C\u0153ur le plus ab\xEEm\xE9 perd",3.5),end:()=>{},boss:()=>{di(ee.boss.n+" est l\xE0 !","Au centre de la carte : l'\xE9quipe qui le tue gagne +25 % de d\xE9g\xE2ts pendant 2 min",4.5),Zi([196,185,175,165],.16)},bossDead:i=>{let t=i===V.seats[V.me].team;di(t?"Colosse vaincu !":"Les "+Fh[i]+" ont tu\xE9 le Colosse",(t?"Ton \xE9quipe a":"Ils ont")+" +25 % de d\xE9g\xE2ts pendant 2 min",4),Zi(t?[523,659,784,1046]:[392,330,262])}},hr={},Fe=(i,t,e)=>{hr[i]!==t&&(hr[i]=t,e(t))};function Z1(){let i=V.view;for(let t of i.events.splice(0)){let[,e,n,s]=t;ze.event(t,i,V.me)||(e==="k"&&n===V.me?Zh([60,40,90]):e==="d"&&n===V.me&&s>i.heroes[n]?.mhp*.1&&Zh(25),e==="m"?(Y1[n]?.(s),(n==="farm"||n==="battle")&&Zi([392,523])):e==="v"&&n===V.me?Rn(220,.1,"triangle",.1,90):e==="s"?Math.hypot(t[3]-ze.look.x,t[4]-ze.look.z)<11&&Rn(520+t[8]*30,.09,"square",.022,260,"shot"):e==="d"&&n===V.me?Rn(150,.12,"sawtooth",.07,70):e==="d"&&t[4]===V.me?Rn(300,.05,"square",.025,180,"hit"):e==="g"&&t[5]===V.me?Rn(880,.1,"square",.03,1320):e==="u"&&n===V.me?Zi([659,880],.08):e==="c"&&n===V.me?(Zi([523,659,784],.08),di(Ft[s].n+" !",Ft[s].role,2.4),it("info").hidden=it("shop").hidden=!0):e==="c"&&V.seats[n].team===V.seats[V.me].team?va(`${V.seats[n].name} devient ${Ft[s].n}`+(t[4]?` : ${Ft[s].cost} or`:"")):e==="b"&&V.seats[n].team===V.seats[V.me].team&&(Zi([600,900],.07),va(`${n===V.me?"":V.seats[n].name+" : "}${sr[s].n} niveau ${t[4]} pour l'\xE9quipe`),hr.shop=null))}}function $1(){let i=V.view,t=i.heroes[V.me];if(!t)return;let e=Ft[t.cls],n=V.seats[V.me],s=i.g[n.team],r=i.step;Fe("pic",t.cls,h=>{it("mePic").src=$i[n.team][h],it("hud").style.setProperty("--team",Qe[n.team]),it("mePic").style.borderColor=wi[Tn(h)],it("meName").textContent=e.n,["bA","bS","bU"].forEach((f,u)=>it(f).querySelector("svg").innerHTML=ya[Wh[h][u]])}),Fe("xp",t.lvl+"|"+t.xp,()=>{it("xp").firstElementChild.style.width=t.xp+"%",it("xp").lastElementChild.textContent=t.lvl>=15?"Niveau max":"Niveau "+t.lvl}),Fe("gold",t.purse,h=>it("purse").querySelector("b").textContent=h);for(let h of[0,1]){let f=i.units.get(4+h),u=f?Math.ceil(f.hp/f.mhp*100):0;Fe("h"+h,u+"|"+i.g[h][0],()=>{let d=document.querySelector(".h"+h);d.firstElementChild.style.width=u+"%",d.lastElementChild.textContent=u+" %"+(i.g[h][0]?" \xB7 "+"\u2605".repeat(i.g[h][0]):"")})}Fe("clk",Jd(i.left),h=>{it("clock").firstElementChild.textContent=h,it("clock").classList.toggle("hurry",i.left<10)}),Fe("stg",i.stage+"|"+r,()=>it("clock").lastElementChild.textContent=["Pr\xEAts ?",`Farm ${i.stage+1}/4`,"Pr\xE9paration","Combat 2v2","Combat 2v2","Combat 2v2","Assaut final","Fin"][r]),t.cdS=Math.max(0,t.cdS),Fe("cd",Math.ceil(t.cdS),h=>{it("bS").lastElementChild.textContent=h||"",it("bS").classList.toggle("wait",h>0)}),Fe("cdf",Math.round((1-t.cdS/e.s.cd)*25)*4,h=>it("bS").firstElementChild.style.setProperty("--f",h>=100?0:h)),Fe("sup",t.sup,h=>{it("bU").firstElementChild.style.setProperty("--f",h),it("bU").classList.toggle("on",h>=100)});let a=V.my.cdR||0;Fe("cr",Math.ceil(a),h=>{it("bR").lastElementChild.textContent=h||"",it("bR").classList.toggle("wait",h>0)}),Fe("crf",Math.round((1-a/wn.cd)*25)*4,h=>it("bR").firstElementChild.style.setProperty("--f",h>=100?0:h)),Fe("buff",s[5],h=>{it("buff").hidden=!h,it("buff").textContent="+25 % d\xE9g\xE2ts "+Jd(h)}),Fe("dead",t.dead>0?"Retour dans "+Math.ceil(t.dead):t.fl&128&&r===rt.FIGHT?"\xC9limin\xE9 : ton \xE9quipe continue":"",h=>it("deadMsg").textContent=h);let o=r===rt.PREP||r!==rt.END&&(r<rt.INTRO||r>rt.RESULT)&&!t.dead&&Math.abs(t.x-(n.team?Vn:-Vn))<10&&Math.abs(t.y)<8,l=!it("shop").hidden;l&&!o&&(it("shop").hidden=!0),dp=o,Fe("act",o&&!l,h=>{let f=it("act");f.hidden=!h,f.innerHTML="Boutique<small>Classes et am\xE9liorations</small>",f.onclick=()=>{it("shop").hidden=!1,hr.shop=null}}),it("info").hidden||Fe("sheet",[Jh,t.purse,s[1],s[5]>0,t.cls,t.has,t.lvl,o].join(),()=>ur(Jh)),it("shop").hidden||Fe("shop",s.slice(0,5).join()+"|"+t.purse+"|"+r+"|"+t.cls,()=>{let h=Ft.map((d,m)=>m).filter(d=>Ft[d].rk>Tn(t.cls)&&!(t.has>>d&1)&&Ft[d].cost<=t.purse).sort((d,m)=>Ft[m].cost-Ft[d].cost)[0],f=it("shop");f.innerHTML=`<h2><span><i class="coin"></i> ${t.purse} or pour toi</span><button class="x">Fermer</button></h2><div class="two">${h===void 0?"":`<button class="it up"><img src="${$i[n.team][h]}" alt=""><div>Devenir ${Ft[h].n}<small>Rang ${Ol[Ft[h].rk]} \xB7 ${Ft[h].cost} or</small></div></button>`}<button class="it cl"><img src="${$i[n.team][t.cls]}" alt=""><div>${h===void 0?"Changer de classe":"Autres classes"}<small>${Ft.length-1} classes, du rang C au rang S</small></div></button></div><div class="two">`+sr.map((d,m)=>{let b=s[1+m],g=d.cost[b],x=!g||t.purse<g||m===3&&r!==rt.FARM&&r!==rt.ASSAULT;return`<button class="it" data-i="${m}" ${x?"disabled":""}><svg viewBox="0 0 24 24">${ya[d.ic]}</svg><div>${d.n}${b?" "+b:""}<small>${m===3&&r===rt.PREP?"Pendant le farm seulement":d.d}</small></div><b>${g?g+" or":"Max"}</b></button>`}).join("")+"</div>",f.querySelector(".x").onclick=()=>{f.hidden=!0};let u=f.querySelector(".up");u&&(u.onclick=()=>{u.disabled=!0,V.order(4,h)}),f.querySelector(".cl").onclick=()=>{f.hidden=!0,ur(t.cls)};for(let d of f.querySelectorAll(".it[data-i]"))d.onclick=()=>V.order(3,+d.dataset.i)});let c=V.links.get(V.hostId);Fe("net",V.solo?"":V.host?"H\xF4te":Kt()-V.heard>1.5?"Connexion\u2026":c?.open?"Direct":"Relais",h=>Xh=h),Fe("fps",Xh+(Xh&&" \xB7 ")+Math.round(1e3/ze.pace.ft/5)*5+" i/s \xB7 \xD7"+ze.pace.pr.toFixed(1),h=>it("net").textContent=h)}var Xh="",cr;function J1(){let i=it("map"),t=V.view.step>=rt.INTRO&&V.view.step<=rt.RESULT;if(i.style.visibility=t?"hidden":"",t)return;let e=i.getContext("2d");if(e.setTransform(2,0,0,2,0,0),e.imageSmoothingEnabled=!1,!cr){cr=document.createElement("canvas"),cr.width=200,cr.height=136;let r=cr.getContext("2d");for(let a=0;a<34;a++)for(let o=0;o<50;o++){let l=je[a*50+o],c=a<12,h=a>21;r.fillStyle=l===1?c?"#237a45":h?"#3b2a38":"#8d8577":l===3?h?"#ff8a1f":"#4fc8f0":c?"#6fcf6a":h?"#8f6a72":a>15&&a<18?"#e9c98f":"#a4e066",r.fillRect(o*4,a*4,4,4)}}e.drawImage(cr,0,0);let n=V.view,s=(r,a,o,l="#1b1330")=>{e.fillStyle=l,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a+1.6,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a,0,7),e.fill()};for(let r of n.units.values()){let a=ee[r.key];r.key==="boss"?s(r,7,"#ff2f3f","#fff"):r.team===2?a.rk&&!a.extra&&s(r,1.6+a.rk,wi[a.rk]):r.key==="coeur"?s(r,6,Qe[r.team]):a.army&&s(r,r.key==="cheval"?6:2,Qe[r.team])}n.heroes.forEach((r,a)=>{let o=V.seats[a].team===V.seats[V.me].team;!r.dead&&(o||r.vis)&&s(r,4.5,Qe[V.seats[a].team],a===V.me?"#fff":void 0)})}function K1(){V.over=!0,V.overT=Kt(),Mt.fire=!1,it("info").hidden=it("shop").hidden=!0;let i=V.view,t=i.p[3],e=V.seats[V.me].team;Zi(t===e?[523,659,784,1046,1318]:[440,392,330,262]),it("endTitle").textContent=t<0?"\xC9galit\xE9":t===e?"Victoire !":"D\xE9faite";let n=[0,1].map(o=>{let l=i.units.get(4+o);return l?Math.ceil(l.hp/l.mhp*100):0});it("endWhy").textContent=`C\u0153ur des Bleus : ${n[0]} %. C\u0153ur des Rouges : ${n[1]} %.`;let s=(o,l=1)=>{let c=-1,h=l-1;return i.heroes.forEach((f,u)=>{f[o]>h&&(h=f[o],c=u)}),c},r=["","","",""];[[s("gold"),"Roi du Butin"],[s("dmgOut"),"D\xE9molisseur"],[s("k"),"Terreur de l'ar\xE8ne"]].forEach(([o,l])=>{o>=0&&(r[o]||(r[o]=l))});let a=it("endTable");a.innerHTML='<div class="hd"><span></span><span>Joueur</span><span>Niveau</span><span>K.-O.</span><span>D\xE9g\xE2ts</span><span>Or</span></div>',[...i.heroes].sort((o,l)=>V.seats[o.id].team-V.seats[l.id].team||l.dmgOut-o.dmgOut).forEach(o=>{let l=document.createElement("div");V.seats[o.id].team&&(l.className="r"),l.innerHTML=`<img src="${$i[V.seats[o.id].team][o.cls]}" alt=""><span></span><span>${o.lvl}</span><span>${o.k}/${o.d}</span><span>${Math.round(o.dmgOut/1e3)}k</span><span>${o.gold}</span>`;let c=l.children[1];if(c.textContent=V.seats[o.id].name,r[o.id]){let h=document.createElement("small");h.textContent=r[o.id],c.append(h)}a.append(l)}),setTimeout(()=>{V?.over&&(Ki("end"),rp())},1800)}var rp=()=>{let i=V?.solo||he&&ap();it("again").hidden=!i},tc=()=>[...Vt.j===null?[]:[Vt],...Ne.values()].sort((i,t)=>i.j-t.j||(i.id<t.id?-1:1)),ap=()=>tc()[0]===Vt;function eu(){let i=[[],[]];return tc().slice(0,4).forEach((t,e)=>{let n=t.want===0||t.want===1?t.want:i[0].length<=i[1].length?0:1;i[n].length>1&&(n=1-n),i[n].push(t)}),i}function j1(){let i=eu(),t=ep.slice().sort(()=>Math.random()-.5),e=[];for(let n of[0,1])for(let s=0;s<2;s++){let r=i[n][s];e.push(r?{pid:r.id,name:r.name,team:n,human:1}:{pid:"bot"+e.length,name:t.pop(),team:n,human:0})}return e}var gs,op=0;function nu(i,t){Ma(),np=i,Ne=new Map,Vt.want=null,Vt.j=t?0:null,xs.set("rddRoom",i);let e=Kt();he=new $l(i,Vt.id,ty,r=>{r&&(he.send({t:"q"}),Vt.j!==null?Ei():gs||(gs=setTimeout(n,1500))),Ji()});let n=()=>{if(gs=null,!(!he||Vt.j!==null)){if(!he.connected)return void(gs=setTimeout(n,800));if(!Ne.size&&Kt()-e<6)return he.send({t:"q"}),void(gs=setTimeout(n,1e3));Vt.j=Math.max(-1,...[...Ne.values()].map(r=>r.j))+1,Ei(),Ji()}};try{history.replaceState(null,"","#"+i)}catch{}it("codeBig").textContent=i;let s=qd(0,"M");s.addData($h()),s.make(),it("qr").innerHTML=s.createSvgTag({cellSize:4,margin:8,scalable:!0}),Ki("lobby"),Ji()}var $h=()=>location.href.split("#")[0].split("?")[0]+"#"+np;function Ma(){if(clearTimeout(gs),gs=null,he){he.send({t:"bye"});let i=he;setTimeout(()=>i.close(),200),he=null}V?.end(),V=null,Ne=new Map,Vt.j=null}function Ei(){if(!he||Vt.j===null)return;op=Kt();let i={t:"p",n:Vt.name,j:Vt.j,w:Vt.want};V&&V.host&&!V.over&&(i.go={g:V.id,ep:V.ep,s:V.seats}),he.send(i)}var Q1=i=>Array.isArray(i)&&i.length===4&&i.every(t=>t&&typeof t.pid=="string"&&(t.team===0||t.team===1))?i.map(t=>({pid:t.pid.slice(0,20),name:jl(t.name),team:t.team,human:t.human?1:0})):null;function ty(i){let t=i.f;if(i.t==="q")return Ei();if(i.t==="bye"||i.t==="away"){if(i.t==="bye"?Ne.delete(t):Ne.has(t)&&(Ne.get(t).seen=Kt()-4),V?.host){let n=V.sim.heroes[V.seats.findIndex(s=>s.pid===t)];n&&(n.seen=-9)}return V?.hostId===t&&!V.host&&(V.heard=Math.min(V.heard,Kt()-5)),Ji()}let e=Ne.get(t);if(e&&(e.seen=Kt()),i.t==="p")return!e&&Ne.size>10?void 0:(Ne.set(t,{id:t,name:jl(i.n),j:Math.max(0,+i.j||0),want:i.w,seen:Kt()}),e||(Ei(),_s==="lobby"&&Rn(520,.12,"triangle",.1,780),V?.host&&!V.over&&cp(t)),i.go&&Kd(i.go,t),Ji());if(i.t==="go")return Kd(i,t);if(i.t==="rtc"){if(i.to===Vt.id&&V&&i.g===V.id){if(V.host&&!V.links.has(t))return;V.links.get(t)?.got(i)}return}V&&V.got(i,t)}function Kd(i,t){let e=Q1(i.s);if(!(!e||typeof i.g!="string")){if(V&&V.id===i.g){JSON.stringify(e)!==JSON.stringify(V.seats)&&t===V.hostId&&(V.seats=e,V.me=e.findIndex(s=>s.pid===Vt.id)),V.adopt({ep:+i.ep||1,s:e},t),V.me<0&&(V.end(),V=null,Ki("lobby"),Ji());return}V&&V.host&&!V.over||lp===i.g||!e.some(n=>n.pid===Vt.id)||(tu(e,{id:i.g,ep:+i.ep||1,host:!1,hostId:t}),Qh())}}var lp;function cp(i){let t=Ne.get(i),e=V.seats.find(s=>s.pid===i);if(!e){if(e=V.seats.find(s=>!s.human)||V.seats.find(s=>s.human&&s.pid!==Vt.id&&!Ne.has(s.pid)),!e)return;e.pid=i,e.name=t.name,e.human=1}let n=V.sim.heroes[V.seats.indexOf(e)];n.inp=null,n.inN=0,n.tp=(n.tp+1)%1e3,V.links.get(i)?.end(),V.links.delete(i),V.link(i),Ei()}function hp(){let i=j1(),t=Kh(6),e={id:t,ep:1,host:!0,hostId:Vt.id};he.send({t:"go",g:t,ep:1,s:i}),setTimeout(()=>he?.send({t:"go",g:t,ep:1,s:i}),350),tu(i,e),Ei(),Qh()}function up(){Ma();let i=ep.slice().sort(()=>Math.random()-.5);tu([{pid:Vt.id,name:Vt.name,team:0,human:1},...[0,1,1].map((t,e)=>({pid:"b"+e,name:i[e],team:t}))],{id:Kh(6),host:!0,hostId:Vt.id,solo:!0}),Qh()}function Ji(){if(_s==="end"&&rp(),_s!=="lobby")return;let i=eu(),t=tc(),e=Vt.j!==null&&t.indexOf(Vt)>3,n=ap();for(let s of[0,1])it("t"+s).replaceChildren(...[0,1].map(r=>{let a=i[s][r],o=document.createElement("li"),l=document.createElement("img"),c=document.createElement("span"),h=document.createElement("small");return l.alt="",a?(l.src=$i[s][0],c.textContent=a.name,h.textContent=a===Vt?"Toi":Fh[s],c.append(h),o.append(l,c)):(o.className="free",c.textContent="Bot",h.textContent="Place libre",c.append(h),o.append(c)),o}));it("start").hidden=!n||e||!he?.connected,it("swap").hidden=e,it("status").textContent=he?.connected?Vt.j===null?"Recherche de la partie\u2026":e?"La partie est compl\xE8te.":n?t.length<2?Vt.j?"Personne ici : v\xE9rifie le code ou attends.":"Invite tes amis avec le code ou le QR code.":t.length+" joueurs. Lance quand vous \xEAtes pr\xEAts.":t[0].name+" lance la partie.":"Connexion en cours\u2026"}addEventListener("pagehide",()=>he?.send({t:"bye"}));document.addEventListener("visibilitychange",()=>{document.hidden?(Mt.fire=!1,Mt.tap=Mt.mx=Mt.my=0,V&&!V.solo&&!V.over&&he?.send({t:"away"})):(he?.send({t:"q"}),fp())});async function fp(){if(window.RDD_SOLO||_s!=="home"||he||document.activeElement?.tagName==="INPUT")return;let i=/game\.js\?v=(\w+)/,t=document.querySelector('script[src*="game.js"]')?.src.match(i)?.[1];try{let e=(await(await fetch(location.pathname+"?t="+Date.now(),{cache:"no-store"})).text()).match(i)?.[1];e&&t&&e!==t&&xs.get("rddMaj")!==e&&_s==="home"&&!he&&document.activeElement?.tagName!=="INPUT"&&(xs.set("rddMaj",e),location.replace(location.pathname+"?maj="+e+location.hash))}catch{}}it("upright").onclick=()=>document.body.classList.add("up");var iu=()=>{Vt.name=jl(it("name").value),tp.set("rddName",Vt.name)};it("create").onclick=()=>{iu(),nu(Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random()*23|0]).join(""),!0)};it("join").onclick=()=>{iu();let i=it("code").value.toUpperCase().replace(/[^A-Z]/g,"");if(i.length!==4)return void(it("homeMsg").textContent="Le code a 4 lettres.");it("homeMsg").textContent="",nu(i,!1)};it("solo").onclick=()=>{iu(),up()};it("back").onclick=()=>{Ma(),su(),Ki("home")};it("swap").onclick=()=>{let i=eu();Vt.want=i[0].includes(Vt)?1:0,Ei(),Ji()};it("start").onclick=hp;it("share").onclick=async()=>{try{navigator.share?await navigator.share({title:"Royaumes des D\xF4mes Mini",url:$h()}):(await navigator.clipboard.writeText($h()),it("share").textContent="Lien copi\xE9")}catch{}};it("again").onclick=()=>{V?.solo?up():hp()};it("endHome").onclick=()=>{Ma(),su(),Ki("home")};var jd=0;it("quit").onclick=()=>{Kt()-jd<3?(Ma(),su(),Ki("home")):(jd=Kt(),va("Touche encore \u2715 pour quitter la partie"))};var su=()=>{xs.set("rddRoom","");try{history.replaceState(null,"",location.pathname+location.search)}catch{}},Kl=i=>String(i).replace(".",",")+" s";function ey(i,t,e){let n=[];i.dmg&&n.push(Math.round(i.dmg*t)+" d\xE9g\xE2ts"+(i.count?" par "+(i.unit||"fl\xE8che"):i.bombs?" par bombe":"")),i.back&&n.push("rena\xEEt avec "+Math.round(i.back*100)+" % de la vie"),i.dps&&n.push(Math.round(i.dps*t)+" d\xE9g\xE2ts par seconde pendant "+Kl(i.t)),i.heal&&n.push("soin de "+Math.round(i.heal*100)+" % de la vie"+(i.k==="drain"?" par ennemi touch\xE9":"")),i.steal&&n.push("rend "+Math.round(i.steal*100)+" % des d\xE9g\xE2ts en vie"),i.stun&&n.push("\xE9tourdit "+Kl(i.stun)),n.push(e===0?"toutes les "+Kl(i.cd):e===1?"recharge : "+Kl(i.cd):"se charge en touchant les ennemis");let s=n.join(" \xB7 ");return s[0].toUpperCase()+s.slice(1)}var Jh=0,dp=!1;function ur(i){let t=V&&_s==="play"?V:null,e=t?.view.heroes[t.me],n=e?.cls===i,s=e?t.seats[t.me].team:0,r=e&&t.view.g[s],a=n?(1+.05*(e.lvl-1))*(1+.08*r[1])*(r[5]?1+ci.bonus:1):1,o=Ft[i],l=it("info");Jh=i;let c=d=>e?e.has>>d&1:d===0,h=d=>c(d)?"\u2713":Ft[d].cost,f=e?n?'<button class="buy" disabled>Ta classe</button>':dp?c(i)?'<button class="buy">Choisir<small>D\xE9j\xE0 pay\xE9e</small></button>':e.purse<o.cost?`<button class="buy" disabled>${o.cost} or<small>Il manque ${o.cost-e.purse} or</small></button>`:`<button class="buy">Acheter<small>${o.cost} or</small></button>`:`<button class="buy" disabled>${c(i)?"D\xE9j\xE0 \xE0 toi":o.cost+" or"}<small>\xC0 choisir au ch\xE2teau</small></button>`:"";l.innerHTML=`<div class="box"><h2><span>${o.n} <small>Rang ${Ol[o.rk]} \xB7 ${o.role} \xB7 ${o.hp} de vie au niveau 1</small></span>${e?`<span class="gold"><i class="coin"></i> ${e.purse}</span>`:""}<button class="x">Fermer</button></h2><div class="side"><div class="all">`+Bh.map((d,m)=>`<span style="color:${wi[m]}">${Ol[m]}</span>`+d.map(b=>`<button data-i="${b}" aria-label="${Ft[b].n}" class="${b===i?"on":""}${e&&!c(b)&&e.purse<Ft[b].cost?" far":""}"><img src="${$i[s][b]}" alt=""><b>${h(b)}</b></button>`).join("")).join("")+`</div>${f}</div><div>`+[["Attaque",o.atk,"#ff5340"],["Sort",o.s,"#3f8fff"],["Super",o.u,"#6b5a9a"]].map(([d,m,b],g)=>`<div class="mv"><i style="background:${b}"><svg viewBox="0 0 24 24">${ya[Wh[i][g]]}</svg></i><div><b>${d} : ${m.n}</b><small>${m.d}</small><em>${ey(m,a,g)}</em></div></div>`).join("")+"</div></div>",l.hidden=!1,l.querySelector(".x").onclick=()=>{l.hidden=!0};for(let d of l.querySelectorAll(".all button"))d.onclick=()=>ur(+d.dataset.i);let u=l.querySelector(".buy:not(:disabled)");u&&(u.onclick=()=>{u.disabled=!0,V.order(4,i)})}it("info").onclick=i=>{i.target===it("info")&&(it("info").hidden=!0)};it("infoBtn").onclick=()=>ur(0);it("mePicB").onclick=()=>{let i=V?.view.heroes[V.me];i&&ur(i.cls)};function ny(){it("pick").replaceChildren(...Bh.flat().map(i=>{let t=document.createElement("button");return t.innerHTML=`<img src="${$i[0][i]}" alt="${Ft[i].n}">`,t.onclick=()=>ur(i),t}))}var Qd=Kt(),qh=0;function pp(){requestAnimationFrame(pp);let i=Kt(),t=Math.min(.1,i-Qd);Qd=i,qh+=t;let e=qh>.1;if(e&&(qh=0),he&&e){if(i-op>1&&(Ei(),V?.host&&!V.over&&!V.solo))for(let a of tc())a!==Vt&&!V.seats.some(o=>o.pid===a.id)&&cp(a.id);for(let[a,o]of Ne)i-o.seen>8&&(Ne.delete(a),Ji())}if(V?.host&&V.over&&!V.solo&&i-V.overT<6&&V.broadcast(i),!V||it("hud").hidden||(V.tick(t),!V))return;let n=V.view,s=n.heroes[V.me];if(!s)return;Z1();let r=null;if(Mt.aim||Mt.fire&&(Mt.ax||Mt.ay)){let a=Ft[s.cls],o=Mt.aim?Mt.aim.slot===1?a.s:a.u:a.atk,l=o.range||o.dist||o.r||2,c=Mt.aim?Mt.aim.x:Mt.ax,h=Mt.aim?Mt.aim.y:Mt.ay;if(["guard","titan","stealth","nova","taunt","wall","sum","rage","whirl","drain","dome","judge","rebirth","rewind"].includes(o.k))r={x:s.x,y:s.y,r:o.r||1.6};else{if(!c&&!h){let m=V.auto(l);c=Math.cos(m.a)*m.d/l,h=Math.sin(m.a)*m.d/l}let u=Math.atan2(h,c),d=Math.min(1,Math.hypot(c,h))*l;r=["zone","jump","meteor","barrage"].includes(o.k)?{x:s.x+Math.cos(u)*d,y:s.y+Math.sin(u)*d,r:o.r,a:u,len:d,w:.25}:{a:u,len:l,w:o.k==="melee"?1.6:(o.count||1)>1?2.2:1}}}ze.frame(n,V.me,V.seats,t,r),e&&($1(),J1()),n.step===rt.END&&!V.over&&(lp=V.id,K1())}(async()=>{try{await document.fonts?.load("20px Lilita")}catch{}try{ze=new Gl(it("c"),it("labels")),$i=[0,1].map(t=>ze.portraits(Ft.length,t))}catch(t){it("load").textContent="Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.",console.error(t);return}it("name").value=Vt.name,ny();let i=location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g,"");i.length===4&&(it("code").value=i,it("join").classList.add("big"),it("homeMsg").textContent="\xC9cris ton pseudo, puis \xAB Rejoindre \xBB."),window.RDD_SOLO&&(it("create").hidden=it("joinRow").hidden=!0,it("solo").className="big"),it("load").remove(),Ki("home"),pp(),i.length===4&&xs.get("rddRoom")===i?nu(i,!1):fp(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__g={get G(){return V},R:ze,me:Vt,pad:Mt,get peers(){return Ne}})})();})();
