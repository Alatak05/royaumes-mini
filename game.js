(()=>{var Sa=class{constructor(t=1){this.max=Math.min(t,2.75),this.min=Math.min(t,1.25),this.pr=this.max,this.ft=16.7,this.last=[16.7,16.7],this.calm(),this.slow=this.fast=0,this.trial=null,this.hold=0,this.wait=20,this.lock=90}calm(t=3){this.rest=Math.max(this.rest||0,t)}step(t){if(this.rest>0)return this.rest-=t,this.ft=16.7,!1;let e=Math.min(t*1e3,100),[n,s]=this.last;this.last=[s,e];let r=Math.max(Math.min(n,s),Math.min(Math.max(n,s),e));if(this.ft+=(r-this.ft)*Math.min(1,t*2),this.hold-=t,this.trial){if((this.trial.t-=t)>0)return!1;let{pr:a,ft:o}=this.trial,l=this.ft>o*.9;return l&&this.pr>this.min?(this.pr=this.min,this.trial={pr:a,ft:o,t:2},!0):(this.trial=null,this.slow=this.fast=0,l?(this.hold=this.lock,this.lock*=3,this.pr=a,!0):!1)}return this.ft>21?(this.slow+=t,this.fast=0):this.ft<18.5?(this.fast+=t,this.slow=0):this.slow=this.fast=0,this.slow>1.5&&this.hold<=0&&this.pr>this.min?(this.trial={pr:this.pr,ft:this.ft,t:2.5},this.pr=Math.max(this.min,this.pr*.75),this.slow=0,this.raised&&(this.wait=Math.min(240,this.wait*3)),this.raised=!1,!0):this.fast>this.wait&&this.pr<this.max?(this.pr=Math.min(this.max,this.pr*1.2),this.fast=0,this.raised=!0,!0):!1}};var Yu=0,Bc=1,Zu=2;var Yr=1,Ju=2,Zs=3,Hi=0,Be=1,ni=2,as=0,Js=1,kc=2,zc=3,Gc=4,$u=5;var os=100,Ku=101,ju=102,Qu=103,tf=104,ef=200,nf=201,sf=202,rf=203,Hc=204,Vc=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,to=0,eo=1,no=2,Ds=3,io=4,so=5,ro=6,ao=7,zo=0,mf=1,gf=2,ii=0,Wc=1,Xc=2,qc=3,Yc=4,Zc=5,Jc=6,$c=7;var Kc=300,bi=301,Vi=302,Zr=303,Jr=304,oo=1e3,Jn=1001,lo=1002,ge=1003,Go=1004;var jc=1005;var Je=1006,xf=1007;var ls=1008;var nn=1009,Qc=1010,th=1011,$s=1012,Ho=1013,On=1014,dn=1015,Bn=1016,Vo=1017,Wo=1018,cs=1020,eh=35902,nh=35899,ih=1021,sh=1022,kn=1023,jn=1026,si=1027,Xo=1028,qo=1029,Wi=1030,Yo=1031;var Zo=1033,$r=33776,Kr=33777,jr=33778,Qr=33779,Jo=35840,$o=35841,Ko=35842,jo=35843,Qo=36196,tl=37492,el=37496,nl=37488,il=37489,ta=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,yl=36492,vl=36494,Ml=36495,bl=36283,Sl=36284,ea=36285,wl=36286;var yr=2300,co=2301,ja=2302,Rc=2303,Cc=2400,Ic=2401,Pc=2402;var _f=3200;var Tl=0,yf=1,Si="",cn="srgb",vr="srgb-linear",Mr="linear",se="srgb";var Qa=7680;var vf=519,Mf=512,bf=513,Sf=514,rh=515,wf=516,Tf=517,ah=518,oh=519,Ef=35044,lh=35048;var ch="300 es",vn=2e3,Ns=2001;function gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xp.Float16Array=Float16Array);function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){let i=br("canvas");return i.style.display="block",i}var fu={},Us=null;function hh(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function Rf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Rf(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=Rf(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in fu||(fu[t]=!0,Ut(...i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[to]:to,[no]:ro,[io]:io,[Ds]:so,[eo]:eo,[ro]:no,[ao]:ao,[so]:Ds},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,ho=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function yp(i,t){return(i%t+t)%t}function nc(i,t,e){return(1-e)*i+e*t}function El(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xh=class xh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xh.prototype.isVector2=!0;var vt=xh,$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],b=r[a+3];if(f!==b||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*b;g<0&&(u=-u,d=-d,m=-m,b=-b,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);x=Math.sin(x*y)/_,o=Math.sin(o*y)/_,l=l*x+u*o,c=c*x+d*o,h=h*x+m*o,f=f*x+b*o}else{l=l*x+u*o,c=c*x+d*o,h=h*x+m*o,f=f*x+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_h=class _h{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_h.prototype.isVector3=!0;var F=_h,ic=new F,du=new $e,yh=class yh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],b=s[0],g=s[3],x=s[6],y=s[1],_=s[4],M=s[7],C=s[2],A=s[5],p=s[8];return r[0]=a*b+o*y+l*C,r[3]=a*g+o*_+l*A,r[6]=a*x+o*M+l*p,r[1]=c*b+h*y+f*C,r[4]=c*g+h*_+f*A,r[7]=c*x+h*M+f*p,r[2]=u*b+d*y+m*C,r[5]=u*g+d*_+m*A,r[8]=u*x+d*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yh.prototype.isMatrix3=!0;var Ot=yh,sc=new Ot,pu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var jt=bp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=br("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sp=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var wp=0,ac=new F,tn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Je,a=ls,o=kn,l=nn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ks(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Kc;tn.DEFAULT_ANISOTROPY=1;var vh=class vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],b=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,C=(x+1)/2,A=(h+u)/4,p=(f+b)/4,v=(m+g)/4;return _>M&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=p/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-b)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;var le=vh,fo=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ko=class ko{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,b,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,b,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=m,x[11]=b,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ko().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,b=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,b=c*f;e[0]=u+b*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,b=c*f;e[0]=u-b*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,b=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,b=o*c;e[0]=l*h,e[4]=b-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-b*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,b=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Ep)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Ri.crossVectors(n,on),Ri.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ri.crossVectors(n,on)),Ri.normalize(),wa.crossVectors(on,Ri),s[0]=Ri.x,s[4]=wa.x,s[8]=on.x,s[1]=Ri.y,s[5]=wa.y,s[9]=on.y,s[2]=Ri.z,s[6]=wa.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],b=n[6],g=n[10],x=n[14],y=n[3],_=n[7],M=n[11],C=n[15],A=s[0],p=s[4],v=s[8],E=s[12],w=s[1],R=s[5],L=s[9],P=s[13],U=s[2],k=s[6],X=s[10],O=s[14],q=s[3],V=s[7],Q=s[11],_t=s[15];return r[0]=a*A+o*w+l*U+c*q,r[4]=a*p+o*R+l*k+c*V,r[8]=a*v+o*L+l*X+c*Q,r[12]=a*E+o*P+l*O+c*_t,r[1]=h*A+f*w+u*U+d*q,r[5]=h*p+f*R+u*k+d*V,r[9]=h*v+f*L+u*X+d*Q,r[13]=h*E+f*P+u*O+d*_t,r[2]=m*A+b*w+g*U+x*q,r[6]=m*p+b*R+g*k+x*V,r[10]=m*v+b*L+g*X+x*Q,r[14]=m*E+b*P+g*O+x*_t,r[3]=y*A+_*w+M*U+C*q,r[7]=y*p+_*R+M*k+C*V,r[11]=y*v+_*L+M*X+C*Q,r[15]=y*E+_*P+M*O+C*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],b=t[7],g=t[11],x=t[15],y=l*d-c*u,_=o*d-c*f,M=o*u-l*f,C=a*d-c*h,A=a*u-l*h,p=a*f-o*h;return e*(b*y-g*_+x*M)-n*(m*y-g*C+x*A)+s*(m*_-b*C+x*p)-r*(m*M-b*A+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],b=t[13],g=t[14],x=t[15],y=e*o-n*a,_=e*l-s*a,M=e*c-r*a,C=n*l-s*o,A=n*c-r*o,p=s*c-r*l,v=h*b-f*m,E=h*g-u*m,w=h*x-d*m,R=f*g-u*b,L=f*x-d*b,P=u*x-d*g,U=y*P-_*L+M*R+C*w-A*E+p*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(o*P-l*L+c*R)*k,t[1]=(s*L-n*P-r*R)*k,t[2]=(b*p-g*A+x*C)*k,t[3]=(u*A-f*p-d*C)*k,t[4]=(l*w-a*P-c*E)*k,t[5]=(e*P-s*w+r*E)*k,t[6]=(g*M-m*p-x*_)*k,t[7]=(h*p-u*M+d*_)*k,t[8]=(a*L-o*w+c*v)*k,t[9]=(n*w-e*L-r*v)*k,t[10]=(m*A-b*M+x*y)*k,t[11]=(f*M-h*A-d*y)*k,t[12]=(o*E-a*R-l*v)*k,t[13]=(e*R-n*E+s*v)*k,t[14]=(b*_-m*C-g*y)*k,t[15]=(h*C-f*_+u*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,b=a*h,g=a*f,x=o*f,y=l*c,_=l*h,M=l*f,C=n.x,A=n.y,p=n.z;return s[0]=(1-(b+x))*C,s[1]=(d+M)*C,s[2]=(m-_)*C,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(u+x))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+_)*p,s[9]=(g-y)*p,s[10]=(1-(u+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,f=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,b;if(l)m=r/(a-r),b=a*r/(a-r);else if(o===vn)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ns)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,b;if(l)m=1/(a-r),b=a/(a-r);else if(o===vn)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ns)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ko.prototype.isMatrix4=!0;var ne=ko,_s=new F,Cn=new ne,Tp=new F(0,0,0),Ep=new F(1,1,1),Ri=new F,wa=new F,on=new F,gu=new ne,xu=new $e,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,_u=new F,ys=new $e,mi=new ne,Ta=new F,hr=new F,Rp=new F,Cp=new $e,yu=new F(1,0,0),vu=new F(0,1,0),Mu=new F(0,0,1),bu={type:"added"},Ip={type:"removed"},vs={type:"childadded",child:null},oc={type:"childremoved",child:null},lc=!0,cc=!0,en=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Un,n=new $e,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ot}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=lc,this.matrixWorldAutoUpdate=cc,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(hr,Ta,this.up):mi.lookAt(Ta,hr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(mi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),vs.child=t,this.dispatchEvent(vs),vs.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc=t}};en.DEFAULT_UP=new F(0,1,0);var Kn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),x=this._getHandJoint(c,b);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},ji={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=yp(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return jt.workingToColorSpace(He.copy(this),t),Math.round(Zt(He.r*255,0,255))*65536+Math.round(Zt(He.g*255,0,255))*256+Math.round(Zt(He.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=cn){jt.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(ji),In.s===0&&(In.h=ji.h),ji.s===0&&(ji.h=In.h);let n=nc(In.h,ji.h,e),s=nc(In.s,ji.s,e),r=nc(In.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new zt;zt.NAMES=Pf;var Bs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new F,gi=new F,uc=new F,xi=new F,Ms=new F,bs=new F,Su=new F,fc=new F,dc=new F,pc=new F,mc=new le,gc=new le,xc=new le,Tr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),gi.subVectors(n,e),uc.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(gi),l=Pn.dot(uc),c=gi.dot(gi),h=gi.dot(uc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),gi.subVectors(t,e),Pn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Pn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),bs.subVectors(r,n),fc.subVectors(t,n);let l=Ms.dot(fc),c=bs.dot(fc);if(l<=0&&c<=0)return e.copy(n);dc.subVectors(t,s);let h=Ms.dot(dc),f=bs.dot(dc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);pc.subVectors(t,r);let d=Ms.dot(pc),m=bs.dot(pc);if(m>=0&&d<=m)return e.copy(r);let b=d*c-l*m;if(b<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(bs,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Su.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Su,o);let x=1/(g+b+u);return a=b*x,o=u*x,e.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),Aa.subVectors(this.max,ur),Ss.subVectors(t.a,ur),ws.subVectors(t.b,ur),Ts.subVectors(t.c,ur),!_c(Lp,Ss,ws,Ts,Aa)))return!1;Ci.subVectors(ws,Ss),Ii.subVectors(Ts,ws),Qi.subVectors(Ss,Ts);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-Qi.y,Qi.x,0];return _c(e,Ss,ws,Ts,Aa)?(Ra.crossVectors(Ci,Ii),e=[Ra.x,Ra.y,Ra.z],_c(e,Ss,ws,Ts,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],Ln=new F,Ea=new ti,Ss=new F,ws=new F,Ts=new F,Ci=new F,Ii=new F,Qi=new F,ur=new F,Aa=new F,Ra=new F,ts=new F,Lp=[1,0,0,0,1,0,0,0,1];function _c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ae=new F,Ca=new vt,Dp=0,Nn=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ef,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mp(t,this.array)}};var Er=class extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=new ti,fr=new F,yc=new F,Li=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(yc)),this.expandByPoint(fr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,yn=new ne,vc=new en,Es=new F,ln=new ti,dr=new ti,Yn=new F,Ia=new F,Pa=new F,Ie=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gp(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,ln.min),Pa.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ia.addVectors(ln.min,dr.min),Pa.addVectors(ln.max,dr.max),ln.expandByPoint(Ia),ln.expandByPoint(Pa)):(ln.expandByPoint(dr.min),ln.expandByPoint(dr.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Yn.add(Es)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new F,l[E]=new F;let h=new F,f=new F,u=new F,d=new vt,m=new vt,b=new vt,g=new F,x=new F;function y(E,w,R){c[E]=c[w]=c[R]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,w),b.fromBufferAttribute(r,R),f.sub(h),u.sub(h),m.sub(d),b.sub(d);let L=1/(m.x*b.y-b.x*m.y);isFinite(L)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(L),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(L),o[E].add(g),o[w].add(g),o[R].add(g),l[E].add(x),l[w].add(x),l[R].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,w=_.length;E<w;++E){let R=_[E],L=R.start,P=R.count;for(let U=L,k=Math.min(t.count,L+P);U<k;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new F,C=new F,A=new F,p=new F;function v(E){A.fromBufferAttribute(s,E),p.copy(A);let w=o[E];M.copy(w),M.sub(A.multiplyScalar(A.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),C.crossVectors(p,w);let L=C.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,w=n.count;E<w;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),b=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let x=0;x<h;x++)u[m++]=c[d++]}return new Nn(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new F,Fp=new F,Op=new Ot,Dn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,Di=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Js,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Vc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new F,bc=new F,La=new F,Da=new F,mo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bc).addScaledVector(La,u),d}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,b=e.y-a.y,g=e.z-a.z,x=n.x-a.x,y=n.y-a.y,_=n.z-a.z,M=Math.abs(l),C=Math.abs(c),A=Math.abs(h),p,v,E,w,R,L,P,U,k,X,O,q;if(M>=C&&M>=A?(E=l,L=f,k=m,q=x,l>=0?(p=c,v=h,w=u,R=d,P=b,U=g,X=y,O=_):(p=h,v=c,w=d,R=u,P=g,U=b,X=_,O=y)):C>=A?(E=c,L=u,k=b,q=y,c>=0?(p=h,v=l,w=d,R=f,P=g,U=m,X=_,O=x):(p=l,v=h,w=f,R=d,P=m,U=g,X=x,O=_)):(E=h,L=d,k=g,q=_,h>=0?(p=l,v=c,w=f,R=u,P=m,U=b,X=x,O=y):(p=c,v=l,w=u,R=f,P=b,U=m,X=y,O=x)),E===0)return null;let V=p/E,Q=v/E,_t=1/E,Mt=w-V*L,Bt=R-Q*L,$=P-V*k,gt=U-Q*k,St=X-V*q,It=O-Q*q,xt=St*gt-It*$,Gt=Mt*It-Bt*St,Te=$*Bt-gt*Mt;if(s){if(xt<0||Gt<0||Te<0)return null}else if((xt<0||Gt<0||Te<0)&&(xt>0||Gt>0||Te>0))return null;let Pt=xt+Gt+Te;if(Pt===0)return null;let re=_t*(xt*L+Gt*k+Te*q);return(Pt>0?re<0:re>0)?null:this.at(re/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new ne,es=new mo,Na=new Li,Tu=new F,Ua=new F,Fa=new F,Oa=new F,Eu=new F,Au=new F,Ru=new F,Ba=new vt,ka=new vt,za=new vt,Sc=new le,Ga=new le,Cu=new F,Ha=new F,ve=class extends en{constructor(t=new Ie,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ga.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Sc.fromBufferAttribute(a[c],e),o?Ga.addScaledVector(Sc,f):Ga.addScaledVector(Sc.sub(n),f))}n.add(Ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Na.containsPoint(es.origin)===!1&&(es.intersectSphere(Na,Tu)===null||es.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),es.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,C=_;M<C;M+=3){let A=o.getX(M),p=o.getX(M+1),v=o.getX(M+2);s=Va(this,x,t,n,c,h,f,A,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=m,x=b;g<x;g+=3){let y=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=Va(this,a,t,n,c,h,f,y,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,C=_;M<C;M+=3){let A=M,p=M+1,v=M+2;s=Va(this,x,t,n,c,h,f,A,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=m,x=b;g<x;g+=3){let y=g,_=g+1,M=g+2;s=Va(this,a,t,n,c,h,f,y,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function kp(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ha);return c<e.near||c>e.far?null:{distance:c,point:Ha.clone(),object:i}}function Va(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ua),i.getVertexAttribute("position",l,Fa),i.getVertexAttribute("position",c,Oa);let h=kp(i,t,e,n,Ua,Fa,Oa,Cu);if(h){let f=new F;Tr.getBarycoord(Cu,Ua,Fa,Oa,f),s&&(i.getVertexAttribute("uv",o,Ba),i.getVertexAttribute("uv",l,ka),i.getVertexAttribute("uv",c,za),h.uv=new vt().addScaledVector(Ba,f.x).addScaledVector(ka,f.y).addScaledVector(za,f.z)),r&&(i.getVertexAttribute("uv1",o,Ba),i.getVertexAttribute("uv1",l,ka),i.getVertexAttribute("uv1",c,za),h.uv1=new vt().addScaledVector(Ba,f.x).addScaledVector(ka,f.y).addScaledVector(za,f.z)),a&&(i.getVertexAttribute("normal",o,Eu),i.getVertexAttribute("normal",l,Au),i.getVertexAttribute("normal",c,Ru),h.normal=new F().addScaledVector(Eu,f.x).addScaledVector(Au,f.y).addScaledVector(Ru,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Tr.getNormal(Ua,Fa,Oa,u.normal),h.face=u,h.barycoord=f}return h}var Rr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new ne,Iu=new ne,Wa=[],Pu=new ti,zp=new ne,pr=new ve,mr=new Li,ks=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Pu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),mr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Iu.multiplyMatrices(n,As),pr.matrixWorld=Iu,pr.raycast(t,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Xo,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Li,Gp=new vt(.5,.5),Xa=new F,Ni=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],b=r[9],g=r[10],x=r[11],y=r[12],_=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,x-m,C-y).normalize(),s[1].setComponents(c+a,d+h,x+m,C+y).normalize(),s[2].setComponents(c+o,d+f,x+b,C+_).normalize(),s[3].setComponents(c-o,d-f,x-b,C-_).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,x-g,C-M).normalize();else if(s[4].setComponents(c-l,d-u,x-g,C-M).normalize(),e===vn)s[5].setComponents(c+l,d+u,x+g,C+M).normalize();else if(e===Ns)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Gp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new ne,go=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ir=class extends tn{constructor(t=[],e=bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends tn{constructor(t,e,n=On,s,r,a,o=ge,l=ge,c,h=jn,f=1){if(h!==jn&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends Mi{constructor(t,e=On,n=bi,s,r,a=ge,o=ge,l,c=jn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function m(b,g,x,y,_,M,C,A,p,v,E){let w=M/p,R=C/v,L=M/2,P=C/2,U=A/2,k=p+1,X=v+1,O=0,q=0,V=new F;for(let Q=0;Q<X;Q++){let _t=Q*R-P;for(let Mt=0;Mt<k;Mt++){let Bt=Mt*w-L;V[b]=Bt*y,V[g]=_t*_,V[x]=U,c.push(V.x,V.y,V.z),V[b]=0,V[g]=0,V[x]=A>0?1:-1,h.push(V.x,V.y,V.z),f.push(Mt/p),f.push(1-Q/v),O+=1}}for(let Q=0;Q<v;Q++)for(let _t=0;_t<p;_t++){let Mt=u+_t+k*Q,Bt=u+_t+k*(Q+1),$=u+(_t+1)+k*(Q+1),gt=u+(_t+1)+k*Q;l.push(Mt,Bt,gt),l.push(Bt,$,gt),q+=6}o.addGroup(d,q,E),d+=q,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zs=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},is=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,b=[],g=n/2,x=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function y(){let M=new F,C=new F,A=0,p=(e-t)/n;for(let v=0;v<=r;v++){let E=[],w=v/r,R=w*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,U=P*l+o,k=Math.sin(U),X=Math.cos(U);C.x=R*k,C.y=-w*n+g,C.z=R*X,f.push(C.x,C.y,C.z),M.set(k,p,X).normalize(),u.push(M.x,M.y,M.z),d.push(P,1-w),E.push(m++)}b.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let w=b[E][v],R=b[E+1][v],L=b[E+1][v+1],P=b[E][v+1];(t>0||E!==0)&&(h.push(w,R,P),A+=3),(e>0||E!==r-1)&&(h.push(R,L,P),A+=3)}c.addGroup(x,A,0),x+=A}function _(M){let C=m,A=new vt,p=new F,v=0,E=M===!0?t:e,w=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;let R=m;for(let L=0;L<=s;L++){let U=L/s*l+o,k=Math.cos(U),X=Math.sin(U);p.x=E*X,p.y=g*w,p.z=E*k,f.push(p.x,p.y,p.z),u.push(0,w,0),A.x=k*.5+.5,A.y=X*.5*w+.5,d.push(A.x,A.y),m++}for(let L=0;L<s;L++){let P=C+L,U=R+L;M===!0?h.push(U,U+1,P):h.push(U+1,U,P),v+=3}c.addGroup(x,v,M===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gs=class i extends is{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new F,M=new F,C=new F;for(let A=0;A<e.length;A+=3)d(e[A+0],_),d(e[A+1],M),d(e[A+2],C),l(_,M,C,y)}function l(y,_,M,C){let A=C+1,p=[];for(let v=0;v<=A;v++){p[v]=[];let E=y.clone().lerp(M,v/A),w=_.clone().lerp(M,v/A),R=A-v;for(let L=0;L<=R;L++)L===0&&v===A?p[v][L]=E:p[v][L]=E.clone().lerp(w,L/R)}for(let v=0;v<A;v++)for(let E=0;E<2*(A-v)-1;E++){let w=Math.floor(E/2);E%2===0?(u(p[v][w+1]),u(p[v+1][w]),u(p[v][w])):(u(p[v][w+1]),u(p[v+1][w+1]),u(p[v+1][w]))}}function c(y){let _=new F;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new F;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=g(y)/2/Math.PI+.5,C=x(y)/Math.PI+.5;a.push(M,1-C)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],C=a[y+4],A=Math.max(_,M,C),p=Math.min(_,M,C);A>.9&&p<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let y=new F,_=new F,M=new F,C=new F,A=new vt,p=new vt,v=new vt;for(let E=0,w=0;E<r.length;E+=9,w+=6){y.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),A.set(a[w+0],a[w+1]),p.set(a[w+2],a[w+3]),v.set(a[w+4],a[w+5]),C.copy(y).add(_).add(M).divideScalar(3);let R=g(C);b(A,w+0,y,R),b(p,w+2,_,R),b(v,w+4,M,R)}}function b(y,_,M,C){C<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ne;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends Hs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Du=new F,Nu=new F,wc=new fh,Tc=new fh,Ec=new fh,yo=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),wc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,b,g),Tc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,b,g),Ec.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Tc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ec.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(wc.calc(l),Tc.calc(l),Ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Hp(i,t){let e=1-i;return e*e*t}function Vp(i,t){return 2*(1-i)*i*t}function Wp(i,t){return i*i*t}function xr(i,t,e,n){return Hp(i,t)+Vp(i,e)+Wp(i,n)}function Xp(i,t){let e=1-i;return e*e*e*t}function qp(i,t){let e=1-i;return 3*e*e*i*t}function Yp(i,t){return 3*(1-i)*i*i*t}function Zp(i,t){return i*i*i*t}function _r(i,t,e,n,s){return Xp(i,t)+qp(i,e)+Yp(i,n)+Zp(i,s)}var Dr=class extends un{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(t,s.x,r.x,a.x,o.x),_r(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends un{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(t,s.x,r.x,a.x,o.x),_r(t,s.y,r.y,a.y,o.y),_r(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends un{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends un{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends un{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends un{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y),xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(o,l.x,c.x,h.x,f.x),Uu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Fu=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:yo,CubicBezierCurve:Dr,CubicBezierCurve3:vo,EllipseCurve:Hs,LineCurve:Nr,LineCurve3:Mo,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:bo,SplineCurve:Fr}),So=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Or=class extends So{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Nr(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ur(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Hs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vs=class extends Or{constructor(t){super(t),this.uuid=Ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Or().fromJSON(s))}return this}};function Jp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Br(r,a,e,o,l,c,0),a}function Lf(i,t,e,n,s){let r;if(s===um(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ou(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ou(a/n|0,i[a],i[a+1],r);return r&&Ws(r,r.next)&&(zr(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ws(e,e.next)||me(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):$p(i)){t.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jp(ss(i),t),Br(i,t,e,n,s,r,2)):a===2&&Qp(i,t,e,n,s,r):Br(ss(i),t,e,n,s,r,1);break}}}function $p(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&gr(s,o,r,l,a,c,m.x,m.y)&&me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(me(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),b=Math.max(o,l,c),g=Math.max(h,f,u),x=Lc(d,m,t,e,n),y=Lc(b,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=x&&M&&M.z<=y;){if(_.x>=d&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&gr(o,h,l,f,c,u,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&gr(o,h,l,f,c,u,M.x,M.y)&&me(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=d&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&gr(o,h,l,f,c,u,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&gr(o,h,l,f,c,u,M.x,M.y)&&me(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ws(n,s)&&Nf(n,e,e.next,s)&&kr(n,s)&&kr(s,n)&&(t.push(n.i,e.i,s.i),zr(e),zr(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function Qp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lm(a,o)){let l=Uf(a,o);a=ss(a,a.next),l=ss(l,l.next),Br(a,t,e,n,s,r,0),Br(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(om(c))}s.sort(em);for(let r=0;r<s.length;r++)e=nm(s[r],e);return e}function em(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nm(i,t){let e=im(i,t);if(!e)return t;let n=Uf(e,i);return ss(n,n.next),ss(e,e.next)}function im(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ws(i,e))return e;do{if(Ws(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);kr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&sm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function sm(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function rm(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,am(s)}function am(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Df(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function gr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Df(i,t,e,n,s,r,a,o)}function lm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cm(i,t)&&(kr(i,t)&&kr(t,i)&&hm(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Ws(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ws(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,n){let s=Ya(me(i,t,e)),r=Ya(me(i,t,n)),a=Ya(me(e,n,i)),o=Ya(me(e,n,t));return!!(s!==r&&a!==o||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||a===0&&qa(e,i,n)||o===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function cm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function kr(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function hm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uf(i,t){let e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(i,t,e,n){let s=Dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nc=class{static triangulate(t,e,n=2){return Jp(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bu(t),ku(n,t);let a=t.length;e.forEach(Bu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ku(n,e[l]);let o=Nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rs=class i extends xo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],b=[],g=[];for(let x=0;x<h;x++){let y=x*u-a;for(let _=0;_<c;_++){let M=_*f-r;m.push(M,-y,0),b.push(0,0,1),g.push(_/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let _=y+c*x,M=y+c*(x+1),C=y+1+c*(x+1),A=y+1+c*x;d.push(_,M,A),d.push(M,C,A)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(b,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new F,m=new vt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let x=r+g/n*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let b=0;b<s;b++){let g=b*(n+1);for(let x=0;x<n;x++){let y=x+g,_=y,M=y+n+1,C=y+n+2,A=y+1;o.push(_,M,A),o.push(M,C,A)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Gr=class i extends Ie{constructor(t=new Vs([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Ls.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=m.length;g<x;g++){let y=m[g];Ls.isClockWise(y)===!0&&(m[g]=y.reverse())}let b=Ls.triangulateShape(d,m);for(let g=0,x=m.length;g<x;g++){let y=m[g];d=d.concat(y)}for(let g=0,x=d.length;g<x;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=b.length;g<x;g++){let y=b[g],_=y[0]+f,M=y[1]+f,C=y[2]+f;n.push(_,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return fm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function fm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fn=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],m=[],b=[],g=[];for(let x=0;x<=n;x++){let y=[],_=x/n,M=a+_*o,C=t*Math.cos(M),A=Math.sqrt(t*t-C*C),p=0;x===0&&a===0?p=.5/e:x===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let E=v/e,w=s+E*r;f.x=-A*Math.cos(w),f.y=C,f.z=A*Math.sin(w),m.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),g.push(E+p,1-_),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let _=h[x][y+1],M=h[x][y],C=h[x+1][y],A=h[x+1][y+1];(x!==0||a>0)&&d.push(_,M,A),(x!==n-1||l<Math.PI)&&d.push(M,C,A)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(b,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hr=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,m=new F;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let x=(s+1)*b+g-1,y=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,M=(s+1)*b+g;l.push(x,y,M),l.push(y,_,M)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zu(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Ff={clone:hs,merge:We},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bi=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},To=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ao=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=t,l=2*n-e;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),b=m*m,g=b*m,x=-u*g+2*u*b-u*m,y=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,_=(-1-d)*g+(1.5+d)*b+.5*m,M=d*g-d*b;for(let C=0;C!==o;++C)r[C]=x*a[h+C]+y*a[c+C]+_*a[l+C]+M*a[f+C];return r}},Ro=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Co=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),b=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let b=a[c+m],g=a[l+m],x=d*u+m*2,y=f[x],_=f[x+1],M=t*u+m*2,C=h[M],A=h[M+1],p=xm(n,e,y,C,s);r[m]=Of(p,b,_,A,g)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Of(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=gm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let b=e[f+m];if(b!==e[u+m]||b!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=co;var zi=class extends fn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=yr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="color";var Lo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="number";var Do=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends fn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=yr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="vector";var Uo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Uo,Fo=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xs=class extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ac=new ne,Vu=new F,Wu=new F,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new F,$a=new $e,Zn=new F,Xr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,$a,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ja,$a,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,Xu=new vt,qu=new vt,Ve=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qr=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends Oo{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Is=1,Ys=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Cs,Is,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Cs,Is,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Cs,Is,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Cs,Is,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Cs,Is,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Cs,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bo=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",_m=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",ym="[^"+ph.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",mh),Mm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),wm=new RegExp("^"+vm+Mm+bm+Sm+"$"),Tm=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"],Fc=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(t){let e=wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(e.objectIndex)||Ka.includes(s)||Ka.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Fc;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var Mh=class Mh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mh.prototype.isMatrix2=!0;var Oc=Mh;function gh(i,t,e,n){let s=Em(n);switch(e){case ih:return i*t;case Xo:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:case jo:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case Ko:return Math.max(i,8)*Math.max(t,8)/2;case Qo:case tl:case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case ta:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yl:case vl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case nn:case Qc:return{byteLength:1,components:1};case $s:case th:case Bn:return{byteLength:2,components:1};case Vo:case Wo:return{byteLength:2,components:4};case On:case Ho:case dn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let b=u[d],g=u[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,b=u.length;m<b;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ANISOTROPY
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,E0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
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
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform float backgroundBlurriness;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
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
}`,zg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:zm,bsdfs:Gm,iridescence_fragment:Hm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:Km,common:jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:b0,lights_phong_fragment:S0,lights_phong_pars_fragment:w0,lights_physical_fragment:T0,lights_physical_pars_fragment:E0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:z0,morphinstance_vertex:G0,morphcolor_vertex:H0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:J0,normal_vertex:$0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:ag,dithering_pars_fragment:og,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:_g,specularmap_pars_fragment:yg,tonemapping_fragment:vg,tonemapping_pars_fragment:Mg,transmission_fragment:bg,transmission_pars_fragment:Sg,uv_pars_fragment:wg,uv_pars_vertex:Tg,uv_vertex:Eg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Pg,cube_vert:Lg,cube_frag:Dg,depth_vert:Ng,depth_frag:Ug,distance_vert:Fg,distance_frag:Og,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:zg,linedashed_frag:Gg,meshbasic_vert:Hg,meshbasic_frag:Vg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:$g,meshphong_frag:Kg,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ax,sprite_frag:ox},sa=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:as});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=Je),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new ve(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(i,t,e){return new sa(i,{minFilter:ls,generateMipmaps:t,type:Bn,colorSpace:vr,depthBuffer:e})}function Qs(i,t,e){return new ei({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Be,blending:as,depthTest:!1,depthWrite:!1})}function kf(i){return Qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(i){return Qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lx=256,Gf=256,cx=512,wh=class{constructor(t){this._cubeMapGenerator=new Cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(El(6/r),16),lx),o=Math.min(2*a,Gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Il(a,!1,!1),n.texture.minFilter=Je);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bi||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(El(s),Gf),cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function hx(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ai={basic:{uniforms:We([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:We([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:We([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:We([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:We([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:We([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:We([mt.points,mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:We([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:We([mt.common,mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:We([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:We([mt.sprite,mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:We([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:We([mt.lights,mt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};ai.physical={uniforms:We([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Al={r:0,b:0,g:0},ux=new ne,od=new Ot;od.set(-1,0,0,0,1,0,0,0,1);function fx(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function b(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let p=A.mapping;(p===bi||p===Vi||p===Zr||p===Jr)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(C):A=t.get(A)}return A}function g(C){let A=C.background,p=d.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(C,p));let v=C.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==v){let E=A.image;if(!(E&&(A.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new wh(i)),p.renderTarget=m.fromTexture(A,v,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function x(C){let A=!1,p=b(C);p===null?_(a,o):p&&p.isColor&&(_(p,1),A=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,A){let p=b(A);p&&p.isCubeTexture?(c===void 0&&(c=new ve(new Ui(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:hs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=jt.getTransfer(p.colorSpace)!==se,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ve(new Fi(2,2),new ei({name:"BackgroundMaterial",uniforms:hs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=jt.getTransfer(p.colorSpace)!==se,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function _(C,A){C.getRGB(Al,dh(i)),e.buffers.color.setClear(Al.r,Al.g,Al.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,_(a,o)},render:x,addToRenderList:y,dispose:M}}function dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,L,P,U,k){let X=!1,O=f(R,U,P,L);r!==O&&(r=O,c(r.object)),X=d(R,U,P,k),X&&m(R,U,P,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(R,L,P,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,L,P,U){let k=U.wireframe===!0,X=n[L.id];X===void 0&&(X={},n[L.id]=X);let O=R.isInstancedMesh===!0?R.id:0,q=X[O];q===void 0&&(q={},X[O]=q);let V=q[P.id];V===void 0&&(V={},q[P.id]=V);let Q=V[k];return Q===void 0&&(Q=u(l()),V[k]=Q),Q}function u(R){let L=[],P=[],U=[];for(let k=0;k<e;k++)L[k]=0,P[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:R,attributes:{},index:null}}function d(R,L,P,U){let k=r.attributes,X=L.attributes,O=0,q=P.getAttributes();for(let V in q)if(q[V].location>=0){let _t=k[V],Mt=X[V];if(Mt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Mt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Mt=R.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function m(R,L,P,U){let k={},X=L.attributes,O=0,q=P.getAttributes();for(let V in q)if(q[V].location>=0){let _t=X[V];_t===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor));let Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),k[V]=Mt,O++}r.attributes=k,r.attributesNum=O,r.index=U}function b(){let R=r.newAttributes;for(let L=0,P=R.length;L<P;L++)R[L]=0}function g(R){x(R,0)}function x(R,L){let P=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;P[R]=1,U[R]===0&&(i.enableVertexAttribArray(R),U[R]=1),k[R]!==L&&(i.vertexAttribDivisor(R,L),k[R]=L)}function y(){let R=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==R[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function _(R,L,P,U,k,X,O){O===!0?i.vertexAttribIPointer(R,L,P,k,X):i.vertexAttribPointer(R,L,P,U,k,X)}function M(R,L,P,U){b();let k=U.attributes,X=P.getAttributes(),O=L.defaultAttributeValues;for(let q in X){let V=X[q];if(V.location>=0){let Q=k[q];if(Q===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let _t=Q.normalized,Mt=Q.itemSize,Bt=t.get(Q);if(Bt===void 0)continue;let $=Bt.buffer,gt=Bt.type,St=Bt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===Ho;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Te=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Pt=0;Pt<V.locationSize;Pt++)x(V.location+Pt,xt.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)g(V.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pt=0;Pt<V.locationSize;Pt++)_(V.location+Pt,Mt/V.locationSize,gt,_t,Gt*St,(Te+Mt/V.locationSize*Pt)*St,It)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)x(V.location+xt,Q.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<V.locationSize;xt++)_(V.location+xt,Mt/V.locationSize,gt,_t,Mt*St,Mt/V.locationSize*xt*St,It)}}else if(O!==void 0){let _t=O[q];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(V.location,_t);break;case 3:i.vertexAttrib3fv(V.location,_t);break;case 4:i.vertexAttrib4fv(V.location,_t);break;default:i.vertexAttrib1fv(V.location,_t)}}}}y()}function C(){E();for(let R in n){let L=n[R];for(let P in L){let U=L[P];for(let k in U){let X=U[k];for(let O in X)h(X[O].object),delete X[O];delete U[k]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let P in L){let U=L[P];for(let k in U){let X=U[k];for(let O in X)h(X[O].object),delete X[O];delete U[k]}}delete n[R.id]}function p(R){for(let L in n){let P=n[L];for(let U in P){let k=P[U];if(k[R.id]===void 0)continue;let X=k[R.id];for(let O in X)h(X[O].object),delete X[O];delete k[R.id]}}}function v(R){for(let L in n){let P=n[L],U=R.isInstancedMesh===!0?R.id:0,k=P[U];if(k!==void 0){for(let X in k){let O=k[X];for(let q in O)h(O[q].object),delete O[q];delete k[X]}delete P[U],Object.keys(P).length===0&&delete n[L]}}}function E(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==nn&&p!==dn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:C,samples:A}}function gx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,M=x.clippingState||null;l.value=M,M=h(m,u,_,d);for(let C=0;C!==_;++C)M[C]=e[C];x.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let x=d+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let _=0,M=d;_!==b;++_,M+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var Hf=256,xx=3,_x=20,ld=256,cd=16,yx=3,vx=new F,Mx=new zt,Pl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Mx));let g=new Ys(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hf,El(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===Vi?this._setSize(t.image.length===0?Hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Il(t,!1,!1),n=Math.log2(t)-xx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=Sx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function bx(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function Sx(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function wx(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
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
	`)}function Tx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Zr||d===Jr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new sa(m.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Zr||d===Jr,b=d===bi||d===Vi;if(m||b){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Pl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new Pl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Zr?u.mapping=bi:d===Jr&&(u.mapping=Vi),u}function l(u){let d=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ex(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Ax(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function f(m){let b=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=b!==null?b.count:g.count-1,_=g.count>=65535?Ar:Er,M=new _(Math.ceil(y/3)*6,1),C=M.array;if(b!==null){let p=b.array;x=b.version;for(let v=0,E=0;v<y;v+=3){let w=p[v+0],R=p[v+1],L=p[v+2];C[E++]=w,C[E++]=R,C[E++]=R,C[E++]=L,C[E++]=L,C[E++]=w}}else{x=g.version;for(let p=0,v=0;p<y;p+=3){let E=p+0,w=p+1,R=p+2;C[v++]=E,C[v++]=w,C[v++]=w,C[v++]=R,C[v++]=R,C[v++]=E}}M.version=x;let A=r.get(m);A&&t.remove(A),r.set(m,M)}function u(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Rx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let g=0;g<d;g++)b+=u[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ix(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let E=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),b===!0&&(_=3);let M=o.attributes.position.count*_,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*C*4*f),p=new Sr(A,M,C,f);p.type=dn,p.needsUpdate=!0;let v=_*4;for(let w=0;w<f;w++){let R=g[w],L=x[w],P=y[w],U=M*C*4*w;for(let k=0;k<R.count;k++){let X=k*v;d===!0&&(s.fromBufferAttribute(R,k),A[U+X+0]=s.x,A[U+X+1]=s.y,A[U+X+2]=s.z,A[U+X+3]=0),m===!0&&(s.fromBufferAttribute(L,k),A[U+X+4]=s.x,A[U+X+5]=s.y,A[U+X+6]=s.z,A[U+X+7]=0),b===!0&&(s.fromBufferAttribute(P,k),A[U+X+8]=s.x,A[U+X+9]=s.y,A[U+X+10]=s.z,A[U+X+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new vt(M,C)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Px(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Lx={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function Dx(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ie;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let f=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(h,f),d=new qr(-1,1,1,-1,0,1),m=null,b=null,g=!1,x,y=null,_=[],M=!1,C=performance.now();this.setSize=function(A,p){a.setSize(A,p),o!==null&&o.setSize(A,p),l!==null&&l.setSize(A,p);for(let v=0;v<_.length;v++){let E=_[v];E.setSize&&E.setSize(A,p)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;let p=a.width,v=a.height;_.length>0&&o===null&&(o=new hn(p,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(p,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(w=>w.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Mi(p,v),r===!0&&(c.format=si,c.type=cs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let w=0;w<_.length;w++){let R=_[w];R.setSize&&R.setSize(p,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,p){if(g||A.toneMapping===ii&&_.length===0)return!1;if(y=p,p!==null){let v=p.width,E=p.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return M===!1&&A.setRenderTarget(a),x=A.toneMapping,A.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=x,g=!0;let p=performance.now(),v=(p-C)/1e3;C=p;let E=a,w=o;for(let R=0;R<_.length;R++){let L=_[R];L.enabled!==!1&&(L.render(A,w,E,v),L.needsSwap!==!1&&(E=w,w=w===o?l:o))}if(m!==A.outputColorSpace||b!==A.toneMapping){m=A.outputColorSpace,b=A.toneMapping,f.defines={},jt.getTransfer(m)===se&&(f.defines.SRGB_TRANSFER="");let R=Lx[b];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(y),A.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var hd=new tn,ud=new Mi(1,1),fd=new Pr(1),dd=new Sr,pd=new po,md=new Ir,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),Le(e,n)}}function kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),Le(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),Le(e,n)}}function Gx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Nl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(ud):r=hd,e.setTexture2D(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(fd):r=md,e.setTextureCube(t||r,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function Qx(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Gx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return jx}}function t_(i,t){i.uniform1fv(this.addr,t)}function e_(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function n_(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function i_(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function s_(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function r_(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a_(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o_(i,t){i.uniform1iv(this.addr,t)}function l_(i,t){i.uniform2iv(this.addr,t)}function c_(i,t){i.uniform3iv(this.addr,t)}function h_(i,t){i.uniform4iv(this.addr,t)}function u_(i,t){i.uniform1uiv(this.addr,t)}function f_(i,t){i.uniform2uiv(this.addr,t)}function d_(i,t){i.uniform3uiv(this.addr,t)}function p_(i,t){i.uniform4uiv(this.addr,t)}function m_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(ud):a=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function g_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function x_(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(fd):a=md;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function y_(i){switch(i){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return __}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qx(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function v_(i,t,e){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),a=bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zf(e,c===void 0?new Th(o,i,t):new Eh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ah(o),Zf(e,f)),e=f}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);v_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var M_=37297,b_=0;function S_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $f=new Ot;function w_(i){jt._getMatrix($f,jt.workingColorSpace,i);let t=`mat3( ${$f.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Mr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+S_(i.getShaderSource(t),o)}else return r}function T_(i,t){let e=w_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E_={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Yc]:"ACESFilmic",[Jc]:"AgX",[$c]:"Neutral",[Zc]:"Custom"};function A_(i,t){let e=E_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new F;function R_(){jt.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function I_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ia(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(L_,D_)}function D_(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rh(e)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(N_,U_)}function U_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var F_={[Yr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function O_(i){return F_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[Vi]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[zo]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function G_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z_[i.combine]||"ENVMAP_BLENDING_NONE"}function H_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=O_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k_(e),f=G_(e),u=C_(e),d=I_(r),m=s.createProgram(),b,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ia).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ia).join(`
`),g.length>0&&(g+=`
`)):(b=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),g=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?qt.tonemapping_pars_fragment:"",e.toneMapping!==ii?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=Rh(a),a=jf(a,e),a=Qf(a,e),o=Rh(o),o=jf(o,e),o=Qf(o,e),a=td(a),o=td(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+b+a,_=x+g+o,M=Jf(s,s.VERTEX_SHADER,y),C=Jf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(C)||"",U=R.trim(),k=L.trim(),X=P.trim(),O=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,C);else{let V=Kf(s,M,"vertex"),Q=Kf(s,C,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+V+`
`+Q)}else U!==""?Ut("WebGLProgram: Program Info Log:",U):(k===""||X==="")&&(q=!1);q&&(w.diagnostics={runnable:O,programLog:U,vertexShader:{log:k,prefix:b},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(C),p=new js(s,m),v=P_(s,m)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,M_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=C,this}var V_=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}};function W_(i){return i===Wi||i===ta||i===ea}function X_(i,t,e,n,s,r){let a=new wr,o=new Ch,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,E,w,R,L){let P=w.fog,U=R.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||k,X),q=u[p.type],V=n.precision;p.precision!==null&&(V=n.getMaxPrecision(p.precision),V!==p.precision&&Ut("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_t=Q!==void 0?Q.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let Bt,$,gt,St;if(q){let pt=ai[q];Bt=pt.vertexShader,$=pt.fragmentShader}else{Bt=p.vertexShader,$=p.fragmentShader;let pt=o.getVertexShaderStage(p),Wt=o.getFragmentShaderStage(p);o.update(p,pt,Wt),gt=pt.id,St=Wt.id}let It=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Gt=R.isInstancedMesh===!0,Te=R.isBatchedMesh===!0,Pt=!!p.map,re=!!p.matcap,ue=!!O,$t=ue&&O.isPMREMTexture===!0,Fe=!!p.aoMap,_e=!!p.lightMap,mn=!!p.bumpMap&&p.wireframe===!1,fe=!!p.normalMap,En=!!p.displacementMap,Oe=!!p.emissiveMap,an=!!p.metalnessMap,gn=!!p.roughnessMap,xn=p.anisotropy>0,B=p.clearcoat>0,_n=p.diffuseRoughness>0,de=p.dispersion>0,pe=p.retroreflectivity>0,lt=p.iridescence>0,Re=p.sheen>0,Lt=p.transmission>0,kt=xn&&!!p.anisotropyMap,I=B&&!!p.clearcoatMap,S=B&&!!p.clearcoatNormalMap,z=B&&!!p.clearcoatRoughnessMap,tt=_n&&!!p.diffuseRoughnessMap,j=lt&&!!p.iridescenceMap,rt=lt&&!!p.iridescenceThicknessMap,ct=Re&&!!p.sheenColorMap,Z=Re&&!!p.sheenRoughnessMap,J=!!p.specularMap,at=!!p.specularColorMap,bt=!!p.specularIntensityMap,D=Lt&&!!p.transmissionMap,Y=Lt&&!!p.thicknessMap,et=!!p.gradientMap,st=!!p.alphaMap,ft=p.alphaTest>0,dt=!!p.alphaHash,Dt=!!p.extensions,nt=ii;p.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Vt=$t?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,At={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:Bt,fragmentShader:$,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Te,batchingColor:Te&&R._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&R.instanceColor!==null,instancingMorph:Gt&&R.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pt,matcap:re,envMap:ue,envMapMode:ue&&O.mapping,envMapPMREM:$t,envMapMaxLod:$t?Vt.length-1:null,envMapSize:$t?Vt[0].width:null,aoMap:Fe,lightMap:_e,bumpMap:mn,normalMap:fe,displacementMap:En,emissiveMap:Oe,normalMapObjectSpace:fe&&p.normalMapType===yf,normalMapTangentSpace:fe&&p.normalMapType===Tl,packedNormalMap:fe&&p.normalMapType===Tl&&W_(p.normalMap.format),metalnessMap:an,roughnessMap:gn,anisotropy:xn,anisotropyMap:kt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:_n,diffuseRoughnessMap:tt,dispersion:de,retroreflection:pe,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:ct,sheenRoughnessMap:Z,specularMap:J,specularColorMap:at,specularIntensityMap:bt,transmission:Lt,transmissionMap:D,thicknessMap:Y,gradientMap:et,opaque:p.transparent===!1&&p.blending===Js&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:dt,combine:p.combine,mapUv:Pt&&d(p.map.channel),aoMapUv:Fe&&d(p.aoMap.channel),lightMapUv:_e&&d(p.lightMap.channel),bumpMapUv:mn&&d(p.bumpMap.channel),normalMapUv:fe&&d(p.normalMap.channel),displacementMapUv:En&&d(p.displacementMap.channel),emissiveMapUv:Oe&&d(p.emissiveMap.channel),metalnessMapUv:an&&d(p.metalnessMap.channel),roughnessMapUv:gn&&d(p.roughnessMap.channel),anisotropyMapUv:kt&&d(p.anisotropyMap.channel),clearcoatMapUv:I&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(p.sheenRoughnessMap.channel),specularMapUv:J&&d(p.specularMap.channel),specularColorMapUv:at&&d(p.specularColorMap.channel),specularIntensityMapUv:bt&&d(p.specularIntensityMap.channel),transmissionMapUv:D&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:st&&d(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(fe||xn),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Pt||st),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&fe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&p.map.isVideoTexture===!0&&jt.getTransfer(p.map.colorSpace)===se,decodeVideoTextureEmissive:Oe&&p.emissiveMap.isVideoTexture===!0&&jt.getTransfer(p.emissiveMap.colorSpace)===se,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ni,flipSided:p.side===Be,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Dt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&p.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function b(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)v.push(E),v.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(g(v,p),x(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let v=u[p.type],E;if(v){let w=ai[v];E=Ff.clone(w.uniforms)}else E=p.uniforms;return E}function _(p,v){let E=h.get(v);return E!==void 0?++E.usedTimes:(E=new H_(i,v,p,s),c.push(E),h.set(v,E)),E}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:A}}function q_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,b,g,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=g,y.group=x),t++,y}function l(u,d,m,b,g,x,y){y.reversedDepth===!0&&(g=-g);let _=o(u,d,m,b,g,x);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):e.push(_)}function c(u,d,m,b,g,x){let y=o(u,d,m,b,g,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Y_),n.length>1&&n.sort(d||nd),s.length>1&&s.sort(d||nd)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Z_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new zt};break;case"SpotLight":e={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K_=0;function j_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q_(i){let t=new J_,e=$_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ne,a=new ne;function o(c){let h=0,f=0,u=0,d=0,m=0,b=0,g=0,x=0,y=0,_=0,M=0,C=0,A=0,p=0,v=0,E=0;c.sort(j_);for(let R=0,L=c.length;R<L;R++){let P=c[R],U=P.color,k=P.intensity,X=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Wi?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=O;let _t=V.getViewportCount();for(let Mt=0;Mt<_t;Mt++)n.sunShadowMatrix[b+Mt]=V.getMatrix(Mt),n.sunShadowCascade[b+Mt]=V._cascadeData[Mt];b+=_t,m++}n.sun[d]=q,d++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=P.shadow.matrix,C++}n.directional[g]=q,g++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(U).multiplyScalar(k),q.distance=X,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[y]=q;let V=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,V.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[y]=V.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=O,p++}y++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(U).multiplyScalar(k),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=q,_++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let V=P.shadow,Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=P.shadow.matrix,A++}n.point[x]=q,x++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(k),q.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[M]=q,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==x||w.spotLength!==y||w.rectAreaLength!==_||w.hemiLength!==M||w.numSunShadows!==m||w.numDirectionalShadows!==C||w.numPointShadows!==A||w.numSpotShadows!==p||w.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,w.sunLength=d,w.directionalLength=g,w.pointLength=x,w.spotLength=y,w.rectAreaLength=_,w.hemiLength=M,w.numSunShadows=m,w.numDirectionalShadows=C,w.numPointShadows=A,w.numSpotShadows=p,w.numSpotMaps=v,n.version=K_++)}function l(c,h){let f=0,u=0,d=0,m=0,b=0,g=0,x=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let M=c[y];if(M.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),u++}else if(M.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function sd(i){let t=new Q_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sd(i),t.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,i1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],s1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],rd=new ne,na=new F,Sh=new F;function r1(i,t,e){let n=new Ni,s=new vt,r=new vt,a=new le,o=new To,l=new Eo,c={},h=e.maxTextureSize,f={[Hi]:Be,[Be]:Hi,[ni]:ni},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ve(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let x=this.type;this.render=function(A,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Ju&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let E=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(as),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=x!==this.type;P&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=A.length;U<k;U++){let X=A[U],O=X.shadow;if(O===void 0){Ut("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Zs){if(X.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new hn(s.x,s.y,{format:Wi,type:Bn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Mi(s.x,s.y,dn),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=jn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ge,O.map.depthTexture.magFilter=ge}else X.isPointLight?(O.map=new sa(s.x),O.map.depthTexture=new Pr(s.x,On)):(O.map=new hn(s.x,s.y),O.map.depthTexture=new Mi(s.x,s.y,On)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=jn,this.type===Yr?(O.map.depthTexture.compareFunction=V?ah:rh,O.map.depthTexture.minFilter=Je,O.map.depthTexture.magFilter=Je):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ge,O.map.depthTexture.magFilter=ge);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,v);let _t=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let Mt=0;Mt<Q;Mt++){let Bt=O.getCamera(Mt);if(X.isPointLight){let $=O.camera,gt=O.matrix,St=X.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),na.setFromMatrixPosition(X.matrixWorld),$.position.copy(na),Sh.copy($.position),Sh.add(i1[Mt]),$.up.copy(s1[Mt]),$.lookAt(Sh),$.updateMatrixWorld(),gt.makeTranslation(-na.x,-na.y,-na.z),rd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(rd,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(O.map),i.clear());let $=O.getViewport(Mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}n=O.getFrustum(Mt),M(p,v,Bt,X,_t,this.type)}O.isPointLightShadow!==!0&&this.type===Zs&&y(O,v),O.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(E,w,R)};function y(A,p){let v=t.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:Wi,type:Bn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,v,u,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,v,d,b,null)}function _(A,p,v,E){let w=null,R=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)w=R;else if(w=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=w.uuid,P=p.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let k=U[P];k===void 0&&(k=w.clone(),U[P]=k,p.addEventListener("dispose",C)),w=k}if(w.visible=p.visible,w.wireframe=p.wireframe,E===Zs?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:f[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=v}return w}function M(A,p,v,E,w,R){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===Zs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let U=t.update(A),k=A.material;if(Array.isArray(k)){let X=U.groups;for(let O=0,q=X.length;O<q;O++){let V=X[O],Q=k[V.materialIndex];if(Q&&Q.visible){let _t=_(A,Q,E,R);A.onBeforeShadow(i,A,p,v,U,_t,V),i.renderBufferDirect(v,null,U,_t,A,V),A.onAfterShadow(i,A,p,v,U,_t,V)}}}else if(k.visible){let X=_(A,k,E,R);A.onBeforeShadow(i,A,p,v,U,X,null),i.renderBufferDirect(v,null,U,X,A,null),A.onAfterShadow(i,A,p,v,U,X,null)}}let P=A.children;for(let U=0,k=P.length;U<k;U++)M(P[U],p,v,E,w,R)}function C(A){A.target.removeEventListener("dispose",C);for(let v in c){let E=c[v],w=A.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function a1(i,t){function e(){let D=!1,Y=new le,et=null,st=new le(0,0,0,0);return{setMask:function(ft){et!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){D=ft},setClear:function(ft,dt,Dt,nt,Vt){Vt===!0&&(ft*=nt,dt*=nt,Dt*=nt),Y.set(ft,dt,Dt,nt),st.equals(Y)===!1&&(i.clearColor(ft,dt,Dt,nt),st.copy(Y))},reset:function(){D=!1,et=null,st.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,et=null,st=null,ft=null;return{setReversed:function(dt){if(Y!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=dt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(dt){dt?xt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(dt){et!==dt&&!D&&(i.depthMask(dt),et=dt)},setFunc:function(dt){if(Y&&(dt=If[dt]),st!==dt){switch(dt){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ft!==dt&&(ft=dt,Y&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,et=null,st=null,ft=null,Y=!1}}}function s(){let D=!1,Y=null,et=null,st=null,ft=null,dt=null,Dt=null,nt=null,Vt=null;return{setTest:function(At){D||(At?xt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(At){Y!==At&&!D&&(i.stencilMask(At),Y=At)},setFunc:function(At,pt,Wt){(et!==At||st!==pt||ft!==Wt)&&(i.stencilFunc(At,pt,Wt),et=At,st=pt,ft=Wt)},setOp:function(At,pt,Wt){(dt!==At||Dt!==pt||nt!==Wt)&&(i.stencilOp(At,pt,Wt),dt=At,Dt=pt,nt=Wt)},setLocked:function(At){D=At},setClear:function(At){Vt!==At&&(i.clearStencil(At),Vt=At)},reset:function(){D=!1,Y=null,et=null,st=null,ft=null,dt=null,Dt=null,nt=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],b=null,g=!1,x=null,y=null,_=null,M=null,C=null,A=null,p=null,v=new zt(0,0,0),E=0,w=!1,R=null,L=null,P=null,U=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2);let Q=null,_t={},Mt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),$=new le().fromArray(Mt),gt=new le().fromArray(Bt);function St(D,Y,et,st){let ft=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<et;Dt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Y+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return dt}let It={};It[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Ds),fe(!1),En(Bc),xt(i.CULL_FACE),_e(as);function xt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Gt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Te(D,Y){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[D]===Y?!1:(i.bindFramebuffer(D,Y),u[D]=Y,!0)}function Pt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function re(D,Y){let et=m,st=!1;if(D){et=d.get(Y),et===void 0&&(et=[],d.set(Y,et));let ft=D.textures;if(et.length!==ft.length||et[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Dt=ft.length;dt<Dt;dt++)et[dt]=i.COLOR_ATTACHMENT0+dt;et.length=ft.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function ue(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let $t={[os]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};$t[Qu]=i.MIN,$t[tf]=i.MAX;let Fe={[ef]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(D,Y,et,st,ft,dt,Dt,nt,Vt,At){if(D===as){g===!0&&(Gt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),D!==$u){if(D!==x||At!==w){if((y!==os||C!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,C=os),At)switch(D){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",D);break}else switch(D){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",D);break}_=null,M=null,A=null,p=null,v.set(0,0,0),E=0,x=D,w=At}return}ft=ft||Y,dt=dt||et,Dt=Dt||st,(Y!==y||ft!==C)&&(i.blendEquationSeparate($t[Y],$t[ft]),y=Y,C=ft),(et!==_||st!==M||dt!==A||Dt!==p)&&(i.blendFuncSeparate(Fe[et],Fe[st],Fe[dt],Fe[Dt]),_=et,M=st,A=dt,p=Dt),(nt.equals(v)===!1||Vt!==E)&&(i.blendColor(nt.r,nt.g,nt.b,Vt),v.copy(nt),E=Vt),x=D,w=!1}function mn(D,Y){D.side===ni?Gt(i.CULL_FACE):xt(i.CULL_FACE);let et=D.side===Be;Y&&(et=!et),fe(et),D.blending===Js&&D.transparent===!1?_e(as):_e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),an(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function En(D){D!==Yu?(xt(i.CULL_FACE),D!==L&&(D===Bc?i.cullFace(i.BACK):D===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),L=D}function Oe(D){D!==P&&(O&&i.lineWidth(D),P=D)}function an(D,Y,et){D?(xt(i.POLYGON_OFFSET_FILL),(U!==Y||k!==et)&&(U=Y,k=et,a.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):Gt(i.POLYGON_OFFSET_FILL)}function gn(D){D?xt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function xn(D){D===void 0&&(D=i.TEXTURE0+X-1),Q!==D&&(i.activeTexture(D),Q=D)}function B(D,Y,et){et===void 0&&(Q===null?et=i.TEXTURE0+X-1:et=Q);let st=_t[et];st===void 0&&(st={type:void 0,texture:void 0},_t[et]=st),(st.type!==D||st.texture!==Y)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(D,Y||It[D]),st.type=D,st.texture=Y)}function _n(){let D=_t[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function lt(){try{i.texSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Re(){try{i.texSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function z(){try{i.texImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function tt(){try{i.texImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function rt(D,Y){f[D]!==Y&&(i.pixelStorei(D,Y),f[D]=Y)}function ct(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function Z(D){gt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function J(D,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let st=et.get(D);st===void 0&&(st=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,st,st),et.set(D,st))}function at(D,Y,et){let ft=c.get(Y).get(D);l[ft]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,et),l[ft]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,_t={},u={},l={},d=new WeakMap,m=[],b=null,g=!1,x=null,y=null,_=null,M=null,C=null,A=null,p=null,v=new zt(0,0,0),E=0,w=!1,R=null,L=null,P=null,U=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Te,getBoundFramebuffer:Pt,drawBuffers:re,useProgram:ue,setBlending:_e,setMaterial:mn,setFlipSided:fe,setCullFace:En,setLineWidth:Oe,setPolygonOffset:an,setScissorTest:gn,activeTexture:xn,bindTexture:B,unbindTexture:_n,compressedTexImage2D:de,compressedTexImage3D:pe,texImage2D:z,texImage3D:tt,pixelStorei:rt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:at,texStorage2D:I,texStorage3D:S,texSubImage2D:lt,texSubImage3D:Re,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ct,viewport:Z,reset:bt}}function o1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,b=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,S){return g?new OffscreenCanvas(I,S):br("canvas")}function y(I,S,z){let tt=1,j=kt(I);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let rt=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);u===void 0&&(u=x(rt,ct));let Z=S?x(rt,ct):u;return Z.width=rt,Z.height=ct,Z.getContext("2d").drawImage(I,0,0,rt,ct),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ct+")."),Z}else return"data"in I&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function _(I){return I.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,S,z,tt,j,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&ct&&(Z=ct.R16_EXT),z===i.SHORT&&ct&&(Z=ct.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&ct&&(Z=ct.RG16_EXT),z===i.SHORT&&ct&&(Z=ct.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&ct&&(Z=ct.RGB16_EXT),z===i.SHORT&&ct&&(Z=ct.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let J=rt?Mr:jt.getTransfer(j);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=J===se?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ct&&(Z=ct.RGBA16_EXT),z===i.SHORT&&ct&&(Z=ct.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function p(I,S){let z;return I?S===null||S===On||S===cs?z=i.DEPTH24_STENCIL8:S===dn?z=i.DEPTH32F_STENCIL8:S===$s&&(z=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===On||S===cs?z=i.DEPTH_COMPONENT24:S===dn?z=i.DEPTH_COMPONENT32F:S===$s&&(z=i.DEPTH_COMPONENT16),z}function v(I,S){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==ge&&I.minFilter!==Je?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=new WeakRef(I);n.get(I).__ref=S,m.add(S),b.register(I,S,S)}function w(I){let S=n.get(I).__ref;S!==void 0&&(m.delete(S),b.unregister(S))}function R(I){P(I.target)}function L(I){U(I.target)}function P(I){I.removeEventListener("dispose",R),w(I),X(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function U(I){I.removeEventListener("dispose",L),w(I),q(I)}function k(){for(let I of m){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):P(S))}m.clear(),f.clear()}function X(I){let S=n.get(I);if(S.__webglInit===void 0)return;let z=I.source,tt=d.get(z);if(tt){let j=tt[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(I),Object.keys(tt).length===0&&d.delete(z)}n.remove(I)}function O(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let z=I.source,tt=d.get(z);delete tt[S.__cacheKey],a.memory.textures--}function q(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&P(z),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let rt=0;rt<S.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let tt=I.textures;for(let j=0,rt=tt.length;j<rt;j++){let ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(I)}let V=0;function Q(){V=0}function _t(){return V}function Mt(I){V=I}function Bt(){let I=V;return I>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function $(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function gt(I,S){let z=n.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let tt=I.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(z,I,S);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function St(I,S){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){_e(z,I,S);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function It(I,S){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){_e(z,I,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function xt(I,S){let z=n.get(I);if(I.version>0&&z.__version!==I.version){mn(z,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let Gt={[oo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},Te={[ge]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[jc]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[xf]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},Pt={[Mf]:i.NEVER,[oh]:i.ALWAYS,[bf]:i.LESS,[rh]:i.LEQUAL,[Sf]:i.EQUAL,[ah]:i.GEQUAL,[wf]:i.GREATER,[Tf]:i.NOTEQUAL};function re(I,S){let z=S.magFilter,tt=S.minFilter;if(S.type===dn&&S.format!==jn&&S.format!==si&&t.has("OES_texture_float_linear")===!1&&((z!==ge||tt!==ge&&tt!==Go)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ge,tt=tt!==ge&&tt!==Je&&S.mipmaps.length>0?Go:ge),i.texParameteri(I,i.TEXTURE_WRAP_S,Gt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Gt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Gt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Te[z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Te[tt]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ge||S.minFilter!==jc&&S.minFilter!==ls||S.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ue(I,S){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",R),E(S));let tt=S.source,j=d.get(tt);j===void 0&&(j={},d.set(tt,j));let rt=$(S);if(rt!==I.__cacheKey){j[rt]===void 0&&(j[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[rt].usedTimes++;let ct=j[I.__cacheKey];ct!==void 0&&(j[I.__cacheKey].usedTimes--,ct.usedTimes===0&&O(S)),I.__cacheKey=rt,I.__webglTexture=j[rt].texture}return z}function $t(I,S,z){return Math.floor(Math.floor(I/z)/S)}function Fe(I,S,z,tt){let rt=I.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,tt,S.data);else{rt.sort((bt,D)=>bt.start-D.start);let ct=0;for(let bt=1;bt<rt.length;bt++){let D=rt[ct],Y=rt[bt],et=D.start+D.count,st=$t(Y.start,S.width,4),ft=$t(D.start,S.width,4);Y.start<=et+1&&st===ft&&$t(Y.start+Y.count-1,S.width,4)===st?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++ct,rt[ct]=Y)}rt.length=ct+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let bt=0,D=rt.length;bt<D;bt++){let Y=rt[bt],et=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ft=et%S.width,dt=Math.floor(et/S.width),Dt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,ft,dt,Dt,nt,z,tt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function _e(I,S,z){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);let j=ue(I,S),rt=S.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+z);let ct=n.get(rt);if(rt.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let nt=jt.getPrimaries(jt.workingColorSpace),Vt=S.colorSpace===Si?null:jt.getPrimaries(S.colorSpace),At=S.colorSpace===Si||nt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let J=y(S.image,!1,s.maxTextureSize);J=Lt(S,J);let at=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),D=A(S.internalFormat,at,bt,S.normalized,S.colorSpace,S.isVideoTexture);re(tt,S);let Y,et=S.mipmaps,st=S.isVideoTexture!==!0,ft=ct.__version===void 0||j===!0,dt=rt.dataReady,Dt=v(S,J);if(S.isDepthTexture)D=p(S.format===si,S.type),ft&&(st?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,at,bt,null));else if(S.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(i.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Vt=et.length;nt<Vt;nt++)Y=et[nt],st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,bt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,D,Y.width,Y.height,0,at,bt,Y.data);S.generateMipmaps=!1}else st?(ft&&e.texStorage2D(i.TEXTURE_2D,Dt,D,J.width,J.height),dt&&Fe(S,J,at,bt)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,at,bt,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,D,et[0].width,et[0].height,J.depth);for(let nt=0,Vt=et.length;nt<Vt;nt++)if(Y=et[nt],S.format!==kn)if(at!==null)if(st){if(dt)if(S.layerUpdates.size>0){let At=gh(Y.width,Y.height,S.format,S.type);for(let pt of S.layerUpdates){let Wt=Y.data.subarray(pt*At/Y.data.BYTES_PER_ELEMENT,(pt+1)*At/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,at,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,at,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,D,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,at,bt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,D,Y.width,Y.height,J.depth,0,at,bt,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(i.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Vt=et.length;nt<Vt;nt++)Y=et[nt],S.format!==kn?at!==null?st?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,D,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,bt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,D,Y.width,Y.height,0,at,bt,Y.data)}else if(S.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,D,J.width,J.height,J.depth),dt)if(S.layerUpdates.size>0){let nt=gh(J.width,J.height,S.format,S.type);for(let Vt of S.layerUpdates){let At=J.data.subarray(Vt*nt/J.data.BYTES_PER_ELEMENT,(Vt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,J.width,J.height,1,at,bt,At)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,bt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,at,bt,J.data);else if(S.isData3DTexture)st?(ft&&e.texStorage3D(i.TEXTURE_3D,Dt,D,J.width,J.height,J.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,bt,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,at,bt,J.data);else if(S.isFramebufferTexture){if(ft)if(st)e.texStorage2D(i.TEXTURE_2D,Dt,D,J.width,J.height);else{let nt=J.width,Vt=J.height;for(let At=0;At<Dt;At++)e.texImage2D(i.TEXTURE_2D,At,D,nt,Vt,0,at,bt,null),nt>>=1,Vt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),f.add(S),nt.onpaint=Wt=>{let Ee=Wt.changedElements;for(let An of f)Ee.includes(An.image)&&(An.needsUpdate=!0)},nt.requestPaint();return}let Vt;try{Vt=nt.getElementImageDefaultSize(J)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;nt.requestPaint();return}let At=Math.ceil(Vt.width),pt=Math.ceil(Vt.height);if(At===0||pt===0)return;(ft||I.__width!==At||I.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=At,I.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:At,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let nt=kt(et[0]);e.texStorage2D(i.TEXTURE_2D,Dt,D,nt.width,nt.height)}for(let nt=0,Vt=et.length;nt<Vt;nt++)Y=et[nt],st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,bt,Y):e.texImage2D(i.TEXTURE_2D,nt,D,at,bt,Y);S.generateMipmaps=!1}else if(st){if(ft){let nt=kt(J);e.texStorage2D(i.TEXTURE_2D,Dt,D,nt.width,nt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,bt,J)}else e.texImage2D(i.TEXTURE_2D,0,D,at,bt,J);_(S)&&S.mipmapsAutoUpdate===!0&&M(tt),ct.__version=rt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function mn(I,S,z){if(S.image.length!==6)return;let tt=ue(I,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let rt=n.get(j);if(j.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let ct=jt.getPrimaries(jt.workingColorSpace),Z=S.colorSpace===Si?null:jt.getPrimaries(S.colorSpace),J=S.colorSpace===Si||ct===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!at&&!bt?D[pt]=y(S.image[pt],!0,s.maxCubemapSize):D[pt]=bt?S.image[pt].image:S.image[pt],D[pt]=Lt(S,D[pt]);let Y=D[0],et=r.convert(S.format,S.colorSpace),st=r.convert(S.type),ft=A(S.internalFormat,et,st,S.normalized,S.colorSpace),dt=S.isVideoTexture!==!0,Dt=rt.__version===void 0||tt===!0,nt=j.dataReady,Vt=v(S,Y);re(i.TEXTURE_CUBE_MAP,S);let At;if(S.isDepthTexture){if(ft=p(S.format===si,S.type),Dt)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,Y.width,Y.height,0,et,st,null)}else if(at){dt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,Y.width,Y.height);for(let pt=0;pt<6;pt++){At=D[pt].mipmaps;for(let Wt=0;Wt<At.length;Wt++){let Ee=At[Wt];S.format!==kn?et!==null?dt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,0,0,Ee.width,Ee.height,et,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,ft,Ee.width,Ee.height,0,Ee.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,0,0,Ee.width,Ee.height,et,st,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt,ft,Ee.width,Ee.height,0,et,st,Ee.data)}}}else{if(At=S.mipmaps,dt&&Dt){At.length>0&&Vt++;let pt=kt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(bt){dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,et,st,D[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,D[pt].width,D[pt].height,0,et,st,D[pt].data);for(let Wt=0;Wt<At.length;Wt++){let An=At[Wt].image[pt].image;dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,0,0,An.width,An.height,et,st,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,ft,An.width,An.height,0,et,st,An.data)}}else{dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,D[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,et,st,D[pt]);for(let Wt=0;Wt<At.length;Wt++){let Ee=At[Wt];dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,0,0,et,st,Ee.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Wt+1,ft,et,st,Ee.image[pt])}}}_(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),rt.__version=j.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function fe(I,S,z,tt,j,rt){let ct=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=A(z.internalFormat,ct,Z,z.normalized,z.colorSpace),at=n.get(S),bt=n.get(z);if(bt.__renderTarget=S,!at.__hasExternalTextures){let D=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,J,D,Y,S.depth,0,ct,Z,null):e.texImage2D(j,rt,J,D,Y,0,ct,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,bt.__webglTexture,0,pe(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,bt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(I,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let tt=S.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,rt=p(S.stencilBuffer,j),ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(S),rt,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,I)}else{let tt=S.textures;for(let j=0;j<tt.length;j++){let rt=tt[j],ct=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),J=A(rt.internalFormat,ct,Z,rt.normalized,rt.colorSpace);lt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(S),J,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(S),J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(I,S,z){let tt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let rt=tt?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),tt?xt(S.depthTexture,0):gt(S.depthTexture,0);let ct=j.__webglTexture,Z=pe(S),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,at=S.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===jn)lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,ct,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,ct,0);else if(S.depthTexture.format===si)lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,ct,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(I){let S=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=tt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Oe(S.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],I,0):Oe(S.__webglFramebuffer,I,0);else if(z){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),En(S.__webglDepthbuffer[tt],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),En(S.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(I,S,z){let tt=n.get(I);S!==void 0&&fe(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&an(I)}function xn(I){let S=I.texture,z=n.get(I),tt=n.get(S);I.addEventListener("dispose",L),E(I);let j=I.textures,rt=I.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,a.memory.textures++),rt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<S.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Z=0,J=j.length;Z<J;Z++){let at=n.get(j[Z]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let at=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),D=A(J.internalFormat,at,bt,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),Y=pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),En(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),re(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)fe(z.__webglFramebuffer[Z][J],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else fe(z.__webglFramebuffer[Z],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);_(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Z=0,J=j.length;Z<J;Z++){let at=j[Z],bt=n.get(at),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,bt.__webglTexture),re(D,at),fe(z.__webglFramebuffer,I,at,i.COLOR_ATTACHMENT0+Z,D,0),_(at)&&M(D)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),re(Z,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)fe(z.__webglFramebuffer[J],I,S,i.COLOR_ATTACHMENT0,Z,J);else fe(z.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Z,0);_(S)?M(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&an(I)}function B(I){let S=I.textures;for(let z=0,tt=S.length;z<tt;z++){let j=S[z];if(_(j)&&j.mipmapsAutoUpdate===!0){let rt=C(I),ct=n.get(j).__webglTexture;e.bindTexture(rt,ct),M(rt),e.unbindTexture()}}}let _n=[];function de(I){if(I.samples>0){if(lt(I)===!1){let S=I.textures,z=I.width,tt=I.height,j=i.COLOR_BUFFER_BIT,rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(I),Z=S.length>1;if(Z)for(let at=0;at<S.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<S.length;at++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let bt=n.get(S[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,i.NEAREST),l===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+at),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_n.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<S.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let bt=n.get(S[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Lt(I,S){let z=I.colorSpace,tt=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==vr&&z!==Si&&(jt.getTransfer(z)===se?(tt!==kn||j!==nn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",z)),S}function kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=lt,this.dispose=k}function l1(i,t){function e(n,s=Si){let r,a=jt.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===th)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===kn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Xo)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===jr||n===Qr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===$o||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===tl||n===el||n===nl||n===il||n===ta||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===tl)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return r.COMPRESSED_R11_EAC;if(n===il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===vl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Sl||n===ea||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,b=typeof XRWebGLBinding<"u",g=new Ph,x={},y=e.getContextAttributes(),_=null,M=null,C=[],A=[],p=new vt,v=null,E=null,w=new Ve;w.viewport=new le;let R=new Ve;R.viewport=new le;let L=[w,R],P=new Bo,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=C[$];return gt===void 0&&(gt=new Os,C[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=C[$];return gt===void 0&&(gt=new Os,C[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=C[$];return gt===void 0&&(gt=new Os,C[$]=gt),gt.getHandSpace()};function X($){let gt=A.indexOf($.inputSource);if(gt===-1)return;let St=C[gt];St!==void 0&&(St.update($.inputSource,$.frame,c||a),St.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let $=0;$<C.length;$++){let gt=A[$];gt!==null&&(A[$]=null,C[$].disconnect(gt))}U=null,k=null,g.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),E!==null){let $=E.camera;$.fov=E.fov,$.zoom=E.zoom,$.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?si:jn,It=y.stencil?cs:On);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new hn(u.textureWidth,u.textureHeight,{format:kn,type:nn,depthTexture:new Mi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new hn(d.framebufferWidth,d.framebufferHeight,{format:kn,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q($){for(let gt=0;gt<$.removed.length;gt++){let St=$.removed[gt],It=A.indexOf(St);It>=0&&(A[It]=null,C[It].disconnect(St))}for(let gt=0;gt<$.added.length;gt++){let St=$.added[gt],It=A.indexOf(St);if(It===-1){for(let Gt=0;Gt<C.length;Gt++)if(Gt>=A.length){A.push(St),It=Gt;break}else if(A[Gt]===null){A[Gt]=St,It=Gt;break}if(It===-1)break}let xt=C[It];xt&&xt.connect(St)}}function V($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let gt=$.near,St=$.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),P.near=R.near=w.near=gt,P.far=R.far=w.far=St,(U!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,k=P.far),P.layers.mask=$.layers.mask|6,w.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let It=$.parent,xt=P.cameras;V(P,It);for(let Gt=0;Gt<xt.length;Gt++)V(xt[Gt],It);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&$.isPerspectiveCamera&&(E={camera:$,fov:$.fov,zoom:$.zoom}),Q($,P,It)};function Q($,gt,St){St===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ho*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return x[$]};let _t=null;function Mt($,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;St.length!==P.cameras.length&&(P.cameras.length=0,It=!0);for(let Pt=0;Pt<St.length;Pt++){let re=St[Pt],ue=null;if(d!==null)ue=d.getViewport(re);else{let Fe=f.getViewSubImage(u,re);ue=Fe.viewport,Pt===0&&(t.setRenderTargetTextures(M,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(M))}let $t=L[Pt];$t===void 0&&($t=new Ve,$t.layers.enable(Pt),$t.viewport=new le,L[Pt]=$t),$t.matrix.fromArray(re.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(re.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ue.x,ue.y,ue.width,ue.height),Pt===0&&(P.matrix.copy($t.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),It===!0&&P.cameras.push($t)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Pt=f.getDepthInformation(St[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(xt&&xt.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<St.length;Pt++){let re=St[Pt].camera;if(re){let ue=x[re];ue||(ue=new Lr,x[re]=ue);let $t=f.getCameraImage(re);ue.sourceTexture=$t}}}}for(let St=0;St<C.length;St++){let It=A[St],xt=C[St];It!==null&&xt!==void 0&&xt.update(It,gt,c||a)}_t&&_t($,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let Bt=new ad;Bt.setAnimationLoop(Mt),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}},u1=new ne,gd=new Ot;gd.set(-1,0,0,0,1,0,0,0,1);function f1(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,dh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,_,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),b(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,_):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Be&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Be&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),_=y.envMap,M=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,_){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=_*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Be&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function b(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d1(i,t,e,n){let s={},r={};function a(y,_){let M=_.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,_){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let C=_.program;n.updateUBOMapping(y,C);let A=t.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let _=i.createBuffer(),M=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,p=M.length;A<p;A++){let v=M[A];if(Array.isArray(v))for(let E=0,w=v.length;E<w;E++)h(v[E],A,E,C);else h(v,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,M,C){if(u(y,_,M,C)===!0){let A=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let E=0;E<p.length;E++){let w=p[E],R=b(w,!0);f(w,y.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function u(y,_,M,C){let A=y.value,p=_+"_"+M;if(Array.isArray(A)){C[p]===void 0&&(C[p]=[]);let v=C[p],E=!1;for(let w=0;w<A.length;w++)d(A[w],v,w)===!0&&(E=!0);return E}return d(A,C,p)}function d(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let C=_[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(y){let _=y.uniforms,M=0,C=16;for(let p=0,v=_.length;p<v;p++){let E=Array.isArray(_[p])?_[p]:[_[p]];for(let w=0,R=E.length;w<R;w++){let L=E[w],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(_[p])||Array.isArray(L.value),k=M;for(let O=0,q=P.length;O<q;O++){let V=P[O],Q=b(V,U),_t=M%C,Mt=_t%Q.boundary,Bt=_t+Mt;M+=Mt,Bt!==0&&C-Bt<Q.storage&&(M+=C-Bt),O===0&&(k=M),M+=Q.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let A=M%C;return A>0&&(M+=C-A),y.__size=M,y.__cache={},this}function b(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function m1(){return ri===null&&(ri=new Rr(p1,16,16,Wi,Bn),ri.name="DFG_LUT",ri.minFilter=Je,ri.magFilter=Je,ri.wrapS=Jn,ri.wrapT=Jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Ll=class{constructor(t={}){let{canvas:e=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=d,g=new Set([Zo,Yo,qo]),x=new Set([nn,On,$s,cs,Vo,Wo]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,p=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,L=null,P=null,U=null,k=null;this._outputColorSpace=cn;let X=0,O=0,q=null,V=-1,Q=null,_t=new le,Mt=new le,Bt=null,$=new zt(0),gt=0,St=e.width,It=e.height,xt=1,Gt=null,Te=null,Pt=new le(0,0,St,It),re=new le(0,0,St,It),ue=!1,$t=new Ni,Fe=new go,_e=!1,mn=!1,fe=new ne,En=new F,Oe=new le,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return q===null?xt:1}let B=n;function _n(T,N){return e.getContext(T,N)}let de,pe,lt,Re,Lt,kt,I,S,z,tt,j,rt,ct,Z,J,at,bt,D,Y,et,st,ft,dt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let N="webgl2";if(B=_n(N,T),B===null)throw _n(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(T){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+T.message),T}function Dt(){de=new Ex(B),de.init(),st=new l1(B,de),pe=new mx(B,de,t,st),lt=new a1(B,de),pe.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),P=B.createFramebuffer(),U=B.createFramebuffer(),k=B.createFramebuffer(),Re=new Cx(B),Lt=new q_,kt=new o1(B,de,lt,Lt,pe,st,Re),I=new Tx(w),S=new Rm(B),ft=new dx(B,S),z=new Ax(B,S,Re,ft),tt=new Px(B,z,S,ft,Re),D=new Ix(B,pe,kt),J=new gx(Lt),j=new X_(w,I,de,pe,ft,J),rt=new f1(w,Lt),ct=new Z_,Z=new t1(de),bt=new fx(w,I,lt,tt,m,l),at=new r1(w,tt,pe),dt=new d1(B,Re,pe,lt),Y=new px(B,de,Re),et=new Rx(B,de,Re),Re.programs=j.programs,w.capabilities=pe,w.extensions=de,w.properties=Lt,w.renderLists=ct,w.shadowMap=at,w.state=lt,w.info=Re}b!==nn&&(E=new Dx(b,e.width,e.height,o,s,r));let nt=new Lh(w,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=de.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=de.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(St,It,!1))},this.getSize=function(T){return T.set(St,It)},this.setSize=function(T,N,W=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,It=N,e.width=Math.floor(T*xt),e.height=Math.floor(N*xt),W===!0&&(e.style.width=T+"px",e.style.height=N+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(St*xt,It*xt).floor()},this.setDrawingBufferSize=function(T,N,W){St=T,It=N,xt=W,e.width=Math.floor(T*W),e.height=Math.floor(N*W),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(b===nn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,N,W,G){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,N,W,G),lt.viewport(_t.copy(Pt).multiplyScalar(xn()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,N,W,G){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,N,W,G),lt.scissor(Mt.copy(re).multiplyScalar(xn()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){lt.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Gt=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let G=0;if(T){let H=!1;if(q!==null){let ht=q.texture.format;H=g.has(ht)}if(H){let ht=q.texture.type,wt=x.has(ht),ut=bt.getClearColor(),yt=bt.getClearAlpha(),Ct=ut.r,Ft=ut.g,Kt=ut.b;wt?(y[0]=Ct,y[1]=Ft,y[2]=Kt,y[3]=yt,B.clearBufferuiv(B.COLOR,0,y)):(_[0]=Ct,_[1]=Ft,_[2]=Kt,_[3]=yt,B.clearBufferiv(B.COLOR,0,_))}else G|=B.COLOR_BUFFER_BIT}N&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),E!==null&&E.dispose(),bt.dispose(),ct.dispose(),Z.dispose(),kt.dispose(),Lt.dispose(),I.dispose(),tt.dispose(),z.dispose(),ft.dispose(),dt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",nu),nt.removeEventListener("sessionend",iu),Ji.stop()};function Vt(T){T.preventDefault(),hh("WebGLRenderer: Context Lost."),R=!0}function At(){hh("WebGLRenderer: Context Restored."),R=!1;let T=Re.autoReset,N=at.enabled,W=at.autoUpdate,G=at.needsUpdate,H=at.type;Dt(),Re.autoReset=T,at.enabled=N,at.autoUpdate=W,at.needsUpdate=G,at.type=H}function pt(T){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Wt(T){let N=T.target;N.removeEventListener("dispose",Wt),Ee(N)}function Ee(T){An(T),Lt.remove(T)}function An(T){let N=Lt.get(T).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,G,H,ht){N===null&&(N=an);let wt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=dp(T,N,W,G,H);lt.setMaterial(G,wt);let yt=W.index,Ct=1;if(G.wireframe===!0){if(yt=z.getWireframeAttribute(W),yt===void 0)return;Ct=2}let Ft=W.drawRange,Kt=W.attributes.position,Et=Ft.start*Ct,Yt=(Ft.start+Ft.count)*Ct;ht!==null&&(Et=Math.max(Et,ht.start*Ct),Yt=Math.min(Yt,(ht.start+ht.count)*Ct)),yt!==null?(Et=Math.max(Et,0),Yt=Math.min(Yt,yt.count)):Kt!=null&&(Et=Math.max(Et,0),Yt=Math.min(Yt,Kt.count));let ye=Yt-Et;if(ye<0||ye===1/0)return;ft.setup(H,G,ut,W,yt);let oe,ae=Y;if(yt!==null&&(oe=S.get(yt),ae=et,ae.setIndex(oe)),H.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*xn()),ae.setMode(B.LINES)):ae.setMode(B.TRIANGLES);else if(H.isLine){let ke=G.linewidth;ke===void 0&&(ke=1),lt.setLineWidth(ke*xn()),H.isLineSegments?ae.setMode(B.LINES):H.isLineLoop?ae.setMode(B.LINE_LOOP):ae.setMode(B.LINE_STRIP)}else H.isPoints?ae.setMode(B.POINTS):H.isSprite&&ae.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ke=H._multiDrawStarts,Tt=H._multiDrawCounts,Ze=H._multiDrawCount,ie=yt?S.get(yt).bytesPerElement:1,$i=Lt.get(G).currentProgram.getUniforms();for(let ze=0;ze<Ze;ze++)$i.setValue(B,"_gl_DrawID",ze),ae.render(ke[ze]/ie,Tt[ze])}else if(H.isInstancedMesh)ae.renderInstances(Et,ye,H.count);else if(W.isInstancedBufferGeometry){let ke=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,ke);ae.renderInstances(Et,ye,Tt)}else ae.render(Et,ye)};function eu(T,N,W,G){L!==null&&T.isNodeMaterial&&L.setObject(G,T),_e===!0&&J.setState(T,W,!1),T.transparent===!0&&T.side===ni&&T.forceSinglePass===!1?(T.side=Be,T.needsUpdate=!0,cr(T,N,G),T.side=Hi,T.needsUpdate=!0,cr(T,N,G),T.side=ni):cr(T,N,G)}this.compile=function(T,N,W=null){W===null&&(W=T),L!==null&&L.renderStart(T,N,W),A=Z.get(W),A.init(N),v.push(A),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),mn=this.localClippingEnabled,_e=J.init(this.clippingPlanes,mn),_e===!0&&J.setGlobalState(this.clippingPlanes,N),L!==null&&at.render(A.state.shadowsArray,W,N);let G=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){let ut=ht[wt];eu(ut,W,N,H),G.add(ut)}else eu(ht,W,N,H),G.add(ht)}),A=v.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(T,N,W=null){let G=this.compile(T,N,W);return new Promise(H=>{function ht(){if(G.forEach(function(wt){let yt=Lt.get(wt).currentProgram;(yt===void 0||yt.isReady())&&G.delete(wt)}),G.size===0){H(T);return}setTimeout(ht,10)}de.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ql=null;function up(T){Ql&&Ql(T)}function nu(){Ji.stop()}function iu(){Ji.start()}let Ji=new ad;Ji.setAnimationLoop(up),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(T){Ql=T,nt.setAnimationLoop(T),T===null?Ji.stop():Ji.start()},nt.addEventListener("sessionstart",nu),nt.addEventListener("sessionend",iu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(T,N);let W=nt.enabled===!0&&nt.isPresenting===!0,G=E!==null&&(q===null||W)&&E.begin(w,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,N,q),A=Z.get(T,v.length),A.init(N),A.state.textureUnits=kt.getTextureUnits(),v.push(A),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Fe.setFromArrayCamera(N):$t.setFromProjectionMatrix(fe,vn,N.reversedDepth),mn=this.localClippingEnabled,_e=J.init(this.clippingPlanes,mn),C=ct.get(T,p.length),C.init(),p.push(C),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let wt=w.xr.getDepthSensingMesh();wt!==null&&tc(wt,N,-1/0,w.sortObjects)}tc(T,N,0,w.sortObjects),C.finish(),L!==null&&L.updateLights(A.state.lightsArray),w.sortObjects===!0&&C.sort(Gt,Te),gn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,gn&&bt.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),_e===!0&&J.beginShadows();let H=A.state.shadowsArray;if(at.render(H,T,N),_e===!0&&J.endShadows(),(G&&E.hasRenderPass())===!1){let wt=C.opaque,ut=C.transmissive;if(A.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ut.length>0)for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++){let Kt=yt[Ct];ru(wt,ut,T,Kt)}gn&&bt.render(T);for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++){let Kt=yt[Ct];su(C,T,Kt,Kt.viewport)}}else ut.length>0&&ru(wt,ut,T,N),gn&&bt.render(T),su(C,T,N)}q!==null&&O===0&&(kt.updateMultisampleRenderTarget(q),kt.updateRenderTargetMipmap(q)),G&&E.end(w),T.isScene===!0&&T.onAfterRender(w,T,N),ft.resetDefaultState(),V=-1,Q=null,v.pop(),v.length>0?(A=v[v.length-1],kt.setTextureUnits(A.state.textureUnits),_e===!0&&J.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,L!==null&&L.renderEnd()};function tc(T,N,W,G){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let wt=N.isArrayCamera?Fe:$t;if(!T.frustumCulled||T.intersectsFrustum(wt)){G&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);let ut=tt.update(T),yt=T.material;yt.visible&&C.push(T,ut,yt,W,Oe.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let wt=N.isArrayCamera?Fe:$t;if(!T.frustumCulled||T.intersectsFrustum(wt)){let ut=tt.update(T),yt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Oe.copy(ut.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(yt)){let Ct=ut.groups;for(let Ft=0,Kt=Ct.length;Ft<Kt;Ft++){let Et=Ct[Ft],Yt=yt[Et.materialIndex];Yt&&Yt.visible&&C.push(T,ut,Yt,W,Oe.z,Et,N)}}else yt.visible&&C.push(T,ut,yt,W,Oe.z,null,N)}}}let ht=T.children;for(let wt=0,ut=ht.length;wt<ut;wt++)tc(ht[wt],N,W,G)}function su(T,N,W,G){let{opaque:H,transmissive:ht,transparent:wt}=T;A.setupLightsView(W),_e===!0&&J.setGlobalState(w.clippingPlanes,W),G&&lt.viewport(_t.copy(G)),H.length>0&&Ma(H,N,W),ht.length>0&&Ma(ht,N,W),wt.length>0&&Ma(wt,N,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ru(T,N,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Et=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new hn(1,1,{generateMipmaps:!0,type:Et?Bn:nn,minFilter:ls,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ht=A.state.transmissionRenderTarget[G.id],wt=G.viewport||_t;ht.setSize(wt.z*w.transmissionResolutionScale,wt.w*w.transmissionResolutionScale);let ut=w.getRenderTarget(),yt=w.getActiveCubeFace(),Ct=w.getActiveMipmapLevel();w.setRenderTarget(ht),w.getClearColor($),gt=w.getClearAlpha(),gt<1&&w.setClearColor(16777215,.5),w.clear(),gn&&bt.render(W);let Ft=w.toneMapping;w.toneMapping=ii;let Kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),_e===!0&&J.setGlobalState(w.clippingPlanes,G),Ma(T,W,G),kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht),de.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Yt=0,ye=N.length;Yt<ye;Yt++){let oe=N[Yt],{object:ae,geometry:ke,material:Tt,group:Ze}=oe;if(Tt.side===ni&&ae.layers.test(G.layers)){let ie=Tt.side;Tt.side=Be,Tt.needsUpdate=!0,au(ae,W,G,ke,Tt,Ze),Tt.side=ie,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht))}w.setRenderTarget(ut,yt,Ct),w.setClearColor($,gt),Kt!==void 0&&(G.viewport=Kt),w.toneMapping=Ft}function Ma(T,N,W){let G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ht=T.length;H<ht;H++){let wt=T[H],{object:ut,geometry:yt,group:Ct}=wt,Ft=wt.material;Ft.allowOverride===!0&&G!==null&&(Ft=G),ut.layers.test(W.layers)&&au(ut,N,W,yt,Ft,Ct)}}function au(T,N,W,G,H,ht){L!==null&&H.isNodeMaterial&&L.setObject(T,H),T.onBeforeRender(w,N,W,G,H,ht),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(w,N,W,G,T,ht),H.transparent===!0&&H.side===ni&&H.forceSinglePass===!1?(H.side=Be,H.needsUpdate=!0,w.renderBufferDirect(W,N,G,H,T,ht),H.side=Hi,H.needsUpdate=!0,w.renderBufferDirect(W,N,G,H,T,ht),H.side=ni):w.renderBufferDirect(W,N,G,H,T,ht),T.onAfterRender(w,N,W,G,H,ht)}function ou(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function cr(T,N,W){N.isScene!==!0&&(N=an);let G=Lt.get(T),H=A.state.lights,ht=A.state.shadowsArray,wt=H.state.version,ut=j.getParameters(T,H.state,ht,N,W,A.state.lightProbeGridArray),yt=j.getProgramCacheKey(ut),Ct=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ft=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=I.get(T.envMap||G.environment,Ft),G.envMapRotation=G.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",Wt),Ct=new Map,G.programs=Ct,G.programVariants=new Map);let Kt=Ct.get(yt);if(Kt!==void 0){if(G.currentProgram===Kt&&G.lightsStateVersion===wt)return cu(T,ut),Kt}else ut.uniforms=j.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,W,ut),T.onBeforeCompile(ut,w),Kt=j.acquireProgram(ut,yt),Ct.set(yt,Kt),G.uniforms=ut.uniforms;let Et=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=J.uniform),cu(T,ut),G.needsLights=mp(T),G.lightsStateVersion=wt,G.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.sunLights.value=H.state.sun,Et.sunLightShadows.value=H.state.sunShadow,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.sunShadowMatrix.value=H.state.sunShadowMatrix,Et.sunShadowCascade.value=H.state.sunShadowCascade,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=ou(A.state.lightProbeGridArray),G.currentProgram=Kt,G.uniformsList=null,Kt}function fp(T,N,W,G,H){let ht=Lt.get(T),wt=ht.currentProgram.id+","+G+","+H,ut=ht.programVariants.get(wt);return ut===void 0?(ut=cr(T,N,W),ht.programVariants.set(wt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=G,ht.toneMapping=H),ut}function lu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=js.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function cu(T,N){let W=Lt.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function dp(T,N,W,G,H){N.isScene!==!0&&(N=an),kt.resetTextureUnits();let ht=N.fog,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ut=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:jt.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ct=I.get(G.envMap||wt,yt),Ft=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Et=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,ye=!!W.morphAttributes.color,oe=ii;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(oe=w.toneMapping);let ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ke=ae!==void 0?ae.length:0,Tt=Lt.get(G),Ze=A.state.lights;if(_e===!0&&(mn===!0||T!==Q)){let ce=T===Q&&G.id===V;J.setState(G,T,ce)}let ie=!1,$i=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ze.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Ct||G.fog===!0&&Tt.fog!==ht||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==Kt||Tt.morphTargets!==Et||Tt.morphNormals!==Yt||Tt.morphColors!==ye||Tt.morphTargetsCount!==ke||Tt.numLightProbeGrids!==ou(A.state.lightProbeGridArray)?ie=!0:(Tt.outputColorSpace!==ut||Tt.toneMapping!==oe)&&($i=!0):(ie=!0,Tt.__version=G.version);let ze=Tt.currentProgram;(ie===!0||$i===!0)&&(ze=$i===!0?fp(G,N,H,ut,oe):cr(G,N,H),L&&G.isNodeMaterial&&L.onUpdateProgram(G,ze,Tt));let ba=!1,Ai=!1,Ki=!1,ee=ze.getUniforms(),Ne=Tt.uniforms;if(lt.useProgram(ze.program)&&(ba=!0,Ai=!0,Ki=!0),G.id!==V&&(V=G.id,Ai=!0),ba||Q!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ee.setValue(B,"projectionMatrix",T.projectionMatrix),ee.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ce=ee.map.cameraPosition;Ce!==void 0&&Ce.setValue(B,En.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&ee.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ee.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ai=!0,Ki=!0)}if(Tt.needsLights&&(Ze.state.sunShadowMap.length>0&&ee.setValue(B,"sunShadowMap",Ze.state.sunShadowMap,kt),Ze.state.directionalShadowMap.length>0&&ee.setValue(B,"directionalShadowMap",Ze.state.directionalShadowMap,kt),Ze.state.spotShadowMap.length>0&&ee.setValue(B,"spotShadowMap",Ze.state.spotShadowMap,kt),Ze.state.pointShadowMap.length>0&&ee.setValue(B,"pointShadowMap",Ze.state.pointShadowMap,kt)),H.isSkinnedMesh){ee.setOptional(B,H,"bindMatrix"),ee.setOptional(B,H,"bindMatrixInverse");let ce=H.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),ee.setValue(B,"boneTexture",ce.boneTexture,kt))}H.isBatchedMesh&&(ee.setOptional(B,H,"batchingTexture"),ee.setValue(B,"batchingTexture",H._matricesTexture,kt),ee.setOptional(B,H,"batchingIdTexture"),ee.setValue(B,"batchingIdTexture",H._indirectTexture,kt),ee.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&ee.setValue(B,"batchingColorTexture",H._colorsTexture,kt));let Rn=W.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&D.update(H,W,ze),(Ai||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,ee.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ne.envMapIntensity.value=N.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=m1()),Ai){if(ee.setValue(B,"toneMappingExposure",w.toneMappingExposure),Tt.needsLights&&pp(Ne,Ki),ht&&G.fog===!0&&rt.refreshFogUniforms(Ne,ht),rt.refreshMaterialUniforms(Ne,G,xt,It,A.state.transmissionRenderTarget[T.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ce=M,Ce=0;for(let qn of A.state.lightProbeGridArray)qn.texture!==null&&(ce.textures[Ce]=qn.texture,ce.min[Ce]=qn.boundingBox.min,ce.max[Ce]=qn.boundingBox.max,ce.resolution[Ce]=qn.resolution,ce.intensity[Ce]=qn.intensity,Ce++);for(let qn in ce)ce[qn].length=Ce;Ne.probesSH.value=ce.textures,Ne.probesMin.value=ce.min,Ne.probesMax.value=ce.max,Ne.probesResolution.value=ce.resolution,Ne.probesIntensity.value=ce.intensity}js.upload(B,lu(Tt),Ne,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(js.upload(B,lu(Tt),Ne,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ee.setValue(B,"center",H.center),ee.setValue(B,"modelViewMatrix",H.modelViewMatrix),ee.setValue(B,"normalMatrix",H.normalMatrix),ee.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let ce=G.uniformsGroups;for(let Ce=0,qn=ce.length;Ce<qn;Ce++){let uu=ce[Ce];dt.update(uu,ze),dt.bind(uu,ze)}}return ze}function pp(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function mp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,N,W){let G=Lt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=N,Lt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=Lt.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){q=T,X=N,O=W;let G=null,H=!1,ht=!1;if(T){let ut=Lt.get(T);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),_t.copy(T.viewport),Mt.copy(T.scissor),Bt=T.scissorTest,lt.viewport(_t),lt.scissor(Mt),lt.setScissorTest(Bt),V=-1;return}else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(ut.__hasExternalTextures)kt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ft=T.depthTexture;if(ut.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let yt=T.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let Ct=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?G=Ct[N][W]:G=Ct[N],H=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?G=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?G=Ct[W]:G=Ct,_t.copy(T.viewport),Mt.copy(T.scissor),Bt=T.scissorTest}else _t.copy(Pt).multiplyScalar(xt).round(),Mt.copy(re).multiplyScalar(xt).round(),Bt=ue;if(W!==0&&(G=P),lt.bindFramebuffer(B.FRAMEBUFFER,G)&&lt.drawBuffers(T,G),lt.viewport(_t),lt.scissor(Mt),lt.setScissorTest(Bt),H){let ut=Lt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,W)}else if(ht){let ut=N;for(let yt=0;yt<T.textures.length;yt++){let Ct=Lt.get(T.textures[yt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,W,ut)}}else if(T!==null&&W!==0){let ut=Lt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,W)}V=-1};function hu(T){let N=Lt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=pe.textureFormatReadable(T.format),N.__typeReadable=pe.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,G,H,ht,wt,ut=0){if(!(T&&T.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,yt);try{let Ft=T.textures[ut],Kt=Ft.format,Et=Ft.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);let Yt=hu(Ft);if(Yt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-G&&W>=0&&W<=T.height-H&&B.readPixels(N,W,G,H,st.convert(Kt),st.convert(Et),ht)}finally{lt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,G,H,ht,wt,ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=T.width-G&&W>=0&&W<=T.height-H){let Ct=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,yt);let Ft=T.textures[ut],Kt=Ft.format,Et=Ft.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);let Yt=hu(Ft);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(N,W,G,H,st.convert(Kt),st.convert(Et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);let oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cf(B,oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ye),B.deleteSync(oe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let G=Math.pow(2,-W),H=Math.floor(T.image.width*G),ht=Math.floor(T.image.height*G),wt=N!==null?N.x:0,ut=N!==null?N.y:0;kt.setTexture2D(T,0),lt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,wt,ut,H,ht),lt.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,G=null,H=0,ht=0){let wt,ut,yt,Ct,Ft,Kt,Et,Yt,ye,oe=T.isCompressedTexture?T.mipmaps[ht]:T.image;if(W!==null)wt=W.max.x-W.min.x,ut=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ft=W.min.y,Kt=W.isBox3?W.min.z:0;else{let ee=Math.pow(2,-H);wt=Math.floor(T.width*ee),ut=Math.floor(T.height*ee),T.isDataArrayTexture?yt=oe.depth:T.isData3DTexture?yt=Math.floor(oe.depth*ee):yt=1,Ct=0,Ft=0,Kt=0}G!==null?(Et=G.x,Yt=G.y,ye=G.z):(Et=0,Yt=0,ye=0);let ae=st.convert(N.format),ke=st.convert(N.type),Tt;N.isData3DTexture?(kt.setTexture3D(N,0),Tt=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Tt=B.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Tt=B.TEXTURE_2D),lt.activeTexture(B.TEXTURE0),lt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let Ze=lt.getParameter(B.UNPACK_ROW_LENGTH),ie=lt.getParameter(B.UNPACK_IMAGE_HEIGHT),$i=lt.getParameter(B.UNPACK_SKIP_PIXELS),ze=lt.getParameter(B.UNPACK_SKIP_ROWS),ba=lt.getParameter(B.UNPACK_SKIP_IMAGES);lt.pixelStorei(B.UNPACK_ROW_LENGTH,oe.width),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe.height),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Kt);let Ai=T.isDataArrayTexture||T.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ee=Lt.get(T),Ne=Lt.get(N),Rn=Lt.get(ee.__renderTarget),ce=Lt.get(Ne.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Ce=0;Ce<yt;Ce++)Ai&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,H,Kt+Ce),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,ht,ye+Ce)),B.blitFramebuffer(Ct,Ft,Ct+wt,Ft+ut,Et,Yt,Et+wt,Yt+ut,B.DEPTH_BUFFER_BIT,B.NEAREST);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Lt.has(T)){let ee=Lt.get(T),Ne=Lt.get(N);lt.bindFramebuffer(B.READ_FRAMEBUFFER,U),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Rn=0;Rn<yt;Rn++)Ai?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.__webglTexture,H,Kt+Rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ee.__webglTexture,H),Ki?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.__webglTexture,ht,ye+Rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ne.__webglTexture,ht),H!==0?B.blitFramebuffer(Ct,Ft,Ct+wt,Ft+ut,Et,Yt,Et+wt,Yt+ut,B.COLOR_BUFFER_BIT,B.NEAREST):Ki?B.copyTexSubImage3D(Tt,ht,Et,Yt,ye+Rn,Ct,Ft,wt,ut):B.copyTexSubImage2D(Tt,ht,Et,Yt,Ct,Ft,wt,ut);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ki?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Tt,ht,Et,Yt,ye,wt,ut,yt,ae,ke,oe.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Tt,ht,Et,Yt,ye,oe.width,oe.height,yt,ae,oe.data):B.texSubImage3D(Tt,ht,Et,Yt,ye,wt,ut,yt,ae,ke,oe):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,Et,Yt,wt,ut,ae,ke,oe.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,Et,Yt,oe.width,oe.height,ae,oe.data):B.texSubImage2D(B.TEXTURE_2D,ht,Et,Yt,wt,ut,ae,ke,oe);lt.pixelStorei(B.UNPACK_ROW_LENGTH,Ze),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ie),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,$i),lt.pixelStorei(B.UNPACK_SKIP_ROWS,ze),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,ba),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&B.generateMipmap(Tt),lt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){X=0,O=0,q=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var us={x:0,y:60,hw:15,hh:11},zn=43,g1=["#########################","##.......#.......#...oo..","#...oo......oo......#oo..","#...oo...#..oo...#.......","#........##......##...#..","#..##.......##........##.","#......oo....#..oo.......","#......oo........o..oo...","#...#..........#....oo..#","#...##....oo...##.......#","#.........oo.......#...~~","#......#........oo.##..~~","#####..##..###..oo.....##","#....#...............#...","#....#......oo...........","#.....................oo.","#........................","#........................","#.....................oo.","#....#......oo...........","#....#...............#...","#####..##..###..oo.....##","#......#........oo.##....","#.....~~..oo.......#.....","#.....~~..oo...##......##","#...#..........#..~~....#","#......oo.........~~.oo..","#..##..oo....#.......oo..","#.......#...~~..oo.......","#...oo..##..~~..oo..#..~~","#...oo..............##.~~","#.....~~...##..#.........","##....~~........#....oo..","#########################"],Ke=new Uint8Array(2700).fill(9),_d={".":0,"#":1,o:2,"~":3};g1.forEach((i,t)=>{for(let e=0;e<25;e++)Ke[t*50+e]=Ke[t*50+49-e]=_d[i[e]]});{let i=(us.x-us.hw-1- -50)/2|0,t=(us.y-us.hh-1- -34)/2|0;["################","#..............#","#...o......o...#","#..oo.#..#.oo..#","#..............#","#....#....#....#","#....#....#....#","#..............#","#..oo.#..#.oo..#","#...o......o...#","#..............#","################"].forEach((n,s)=>[...n].forEach((r,a)=>{Ke[(t+s)*50+i+a]=_d[r]}))}var Gn=(i,t)=>{let e=Math.floor((i- -50)/2),n=Math.floor((t- -34)/2);return e<0||n<0||e>=50||n>=54?9:Ke[n*50+e]},oi=i=>i===1||i===3||i===9,Ul=(i,t)=>Gn(i,t)===2,yd=i=>i<-10?0:i>10?1:-1;function bn(i,t){for(let e=0;e<2;e++){let n=Math.floor((i.x-t- -50)/2),s=Math.floor((i.x+t- -50)/2),r=Math.floor((i.y-t- -34)/2),a=Math.floor((i.y+t- -34)/2),o=!1;for(let l=r;l<=a;l++)for(let c=n;c<=s;c++){let h=c<0||l<0||c>=50||l>=54?9:Ke[l*50+c];if(!oi(h))continue;let f=-50+c*2,u=-34+l*2,d=Math.max(f,Math.min(i.x,f+2)),m=Math.max(u,Math.min(i.y,u+2)),b=i.x-d,g=i.y-m,x=Math.hypot(b,g);if(x>=t)continue;if(o=!0,x>1e-4){i.x=d+b/x*t,i.y=m+g/x*t;continue}let y=i.x-f,_=f+2-i.x,M=i.y-u,C=u+2-i.y,A=Math.min(y,_,M,C);A===y?i.x=f-t:A===_?i.x=f+2+t:A===M?i.y=u-t:i.y=u+2+t}if(!o)break}return i}function x1(i,t,e,n,s=.55){let r=Math.hypot(e-i,n-t);if(r<.1)return!0;let a=(e-i)/r,o=(n-t)/r;for(let l=0;l<r;l+=.7)for(let c of[-s,s])if(oi(Gn(i+a*l-o*c,t+o*l+a*c)))return!1;return!0}var er=(i,t,e,n)=>{let s=Math.hypot(e-i,n-t);for(let r=.5;r<s;r+=.6){let a=Gn(i+(e-i)*r/s,t+(n-t)*r/s);if(a===1||a===9)return!1}return!0},ra=new Map,Dh=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function _1(i){let t=ra.get(i);if(t)return t;ra.size>160&&ra.delete(ra.keys().next().value),t=new Int16Array(2700).fill(-1),t[i]=0;let e=[i];for(let n=0;n<e.length;n++){let s=e[n],r=s%50,a=s/50|0;for(let o=0;o<4;o++){let l=r+Dh[o][0],c=a+Dh[o][1];if(l<0||c<0||l>=50||c>=54)continue;let h=c*50+l;t[h]<0&&!oi(Ke[h])&&(t[h]=t[s]+1,e.push(h))}}return ra.set(i,t),t}function vd(i,t,e,n,s){if(x1(i,t,e,n)){let d=Math.hypot(e-i,n-t)||1;return s.x=(e-i)/d,s.y=(n-t)/d,s}let r=Math.floor((n- -34)/2)*50+Math.floor((e- -50)/2),a=_1(r),o=Math.floor((i- -50)/2),l=Math.floor((t- -34)/2),c=1e9,h=e,f=n;for(let[d,m]of Dh){let b=o+d,g=l+m;if(b<0||g<0||b>=50||g>=54)continue;let x=a[g*50+b];if(x<0||d&&m&&(oi(Ke[l*50+b])||oi(Ke[g*50+o])))continue;let y=x+(d&&m?.4:0);y<c&&(c=y,h=-50+b*2+1,f=-34+g*2+1)}let u=Math.hypot(h-i,f-t)||1;return s.x=(h-i)/u,s.y=(f-t)/u,s}var Nh=["C","B","A","S"],wi=["#58d66d","#3fa9ff","#c86bff","#ffc928"],je=["#2f8dff","#ff4b4b"],Uh=["Bleus","Rouges"];var aa=i=>130+i*85,Fh=[30,120,270,750],Md=[80,160,320,800],bd=120,Jt=[{n:"Chevalier",rk:0,cost:0,role:"Solide, au contact",hp:3500,spd:5.7,r:.62,col:"#c9d3e0",atk:{n:"\xC9p\xE9e",d:"Tranche les ennemis devant toi",k:"melee",dmg:320,cd:.62,range:2.7,arc:1.15},s:{n:"Charge",d:"Fonce et assomme",cd:7,k:"dash",dist:6.5,dmg:520,stun:.8},u:{n:"Rempart",d:"D\xE9g\xE2ts re\xE7us divis\xE9s par 2, et soin",k:"guard",t:5,heal:.3}},{n:"Magicien",rk:0,cost:350,role:"Explosions \xE0 distance",hp:2200,spd:5.9,r:.55,col:"#ff7a2f",atk:{n:"\xC9tincelle",d:"Lance un projectile de feu",k:"shot",dmg:350,cd:.68,range:8.5,v:17,look:0},s:{n:"Boule de feu",d:"Explose en touchant",cd:6,k:"shot",dmg:900,range:10,v:14,look:1,splash:2.6,r:.5},u:{n:"Givre",d:"G\xE8le tout autour de toi",k:"nova",r:5,dmg:700,stun:2}},{n:"Archer",rk:0,cost:450,role:"Tire tr\xE8s loin",hp:2300,spd:6.1,r:.55,col:"#4fbf4a",atk:{n:"Fl\xE8che",d:"Tire tr\xE8s loin et tr\xE8s vite",k:"shot",dmg:290,cd:.55,range:10.5,v:24,look:5},s:{n:"Rafale",d:"6 fl\xE8ches en \xE9ventail",cd:6,k:"shot",dmg:300,range:9.5,v:23,look:5,count:6,fan:.13},u:{n:"Pluie de fl\xE8ches",d:"Une zone reste sous les fl\xE8ches",k:"zone",range:10,r:3.6,t:4,dps:640,look:1}},{n:"N\xE9cromancien",rk:1,cost:500,role:"Invoque des squelettes",hp:2900,spd:5.9,r:.55,col:"#7dff6b",atk:{n:"Cr\xE2ne maudit",d:"Lance un projectile \xE0 distance",k:"shot",dmg:390,cd:.7,range:8,v:15,look:6},s:{n:"Squelettes",d:"Appelle 3 squelettes",cd:11,k:"sum",pet:"squel",count:3},u:{n:"Arm\xE9e des morts",d:"6 squelettes d'un coup",k:"sum",pet:"squel",count:6}},{n:"Ninja",rk:1,cost:600,role:"Rapide et sournois",hp:3300,spd:6.7,r:.55,col:"#5b4bff",atk:{n:"Lames jumelles",d:"Frappe tr\xE8s vite, de tout pr\xE8s",k:"melee",dmg:260,cd:.36,range:2.4,arc:1},s:{n:"Lame \xE9clair",d:"Traverse les ennemis",cd:5,k:"dash",dist:7.5,dmg:850,stun:0},u:{n:"Ombre",d:"Invisible 5 s, prochain coup \xD74",k:"stealth",t:5,mul:4}},{n:"Tank",rk:1,cost:850,role:"Gros chevalier, encaisse tout",hp:4600,spd:5.5,r:.78,col:"#7f93b5",atk:{n:"Marteau",d:"Frappe large les ennemis devant toi",k:"melee",dmg:330,cd:.8,range:2.9,arc:1.3},s:{n:"Provocation",d:"\xC9tourdit et attire les monstres sur toi",cd:8,k:"taunt",r:4.5,dmg:350,stun:.8,t:1.2},u:{n:"Mur d'acier",d:"Soigne et prot\xE8ge toute l'\xE9quipe 5 s",k:"wall",r:9,t:5,heal:.2}},{n:"G\xE9ant",rk:2,cost:3200,role:"\xC9norme, \xE9crase tout",hp:6400,spd:5.6,r:.85,col:"#d98c4a",atk:{n:"Massue",d:"Gros coup large autour de lui",k:"melee",dmg:680,cd:.78,range:3.3,arc:1.3},s:{n:"S\xE9isme",d:"Saute et \xE9crase la zone",cd:7,k:"jump",range:7.5,r:3.3,dmg:1250,stun:.7},u:{n:"Col\xE8re du titan",d:"Grandit 8 s, d\xE9g\xE2ts +50 %",k:"titan",t:8,heal:.25}},{n:"Archimage",rk:2,cost:3e3,role:"Foudre et m\xE9t\xE9ore",hp:3500,spd:6,r:.58,col:"#5fd8ff",atk:{n:"Orbe de foudre",d:"Explose en touchant",k:"shot",dmg:640,cd:.7,range:9,v:18,look:4,splash:1.5},s:{n:"\xC9clair",d:"Saute sur 4 ennemis",cd:6,k:"chain",range:9,dmg:1050,hops:4},u:{n:"M\xE9t\xE9ore",d:"\xC9norme explosion",k:"meteor",range:9,r:4,dmg:3e3,wait:.9,stun:.5}},{n:"Dragonnier",rk:2,cost:2400,role:"Crache le feu",hp:4700,spd:5.9,r:.65,col:"#ff4d3d",atk:{n:"Souffle de feu",d:"Br\xFBle les ennemis devant toi",k:"melee",dmg:340,cd:.4,range:5,arc:.5,fire:1},s:{n:"Lance ardente",d:"Traverse et br\xFBle en ligne",cd:6,k:"shot",dmg:1200,range:11,v:20,look:1,r:.7,pierce:1},u:{n:"Dragon",d:"Ton dragon combat avec toi",k:"sum",pet:"dragon",count:1}},{n:"Barbare",rk:0,cost:300,role:"Fonce et tourbillonne",hp:3500,spd:6.1,r:.62,col:"#e8a565",atk:{n:"Hache",d:"Gros coups de hache devant toi",k:"melee",dmg:400,cd:.68,range:2.8,arc:1.2},s:{n:"Tourbillon",d:"Tourne et frappe tout autour en marchant",cd:8,k:"whirl",r:3.2,t:2,dps:780},u:{n:"Rage",d:"Plus rapide et d\xE9g\xE2ts +30 %",k:"rage",t:6,heal:.25}},{n:"Artificier",rk:1,cost:1250,role:"Bombes et tourelle",hp:2900,spd:5.8,r:.58,col:"#8b8f99",atk:{n:"Bombe",d:"Explose en touchant",k:"shot",dmg:380,cd:.85,range:8,v:13,look:12,splash:1.7},s:{n:"Tourelle",d:"Pose une tourelle qui tire toute seule 14 s",cd:12,k:"sum",pet:"tourelle",count:1},u:{n:"Tapis de bombes",d:"7 bombes tombent sur la zone",k:"barrage",range:8,r:3.6,rad:2,bombs:7,dmg:520,wait:.5}},{n:"Vampire",rk:2,cost:2600,role:"Vole la vie de ses cibles",hp:4700,spd:6.3,r:.6,col:"#a3123a",atk:{n:"Griffes",d:"Frappe vite et vole de la vie",k:"melee",dmg:470,cd:.5,range:2.8,arc:1.1,steal:.22},s:{n:"Morsure",d:"Bondit et mord les ennemis travers\xE9s",cd:6,k:"dash",dist:6.5,dmg:1e3,stun:.3,steal:.4},u:{n:"Nuit de sang",d:"Aspire la vie de tous les ennemis proches",k:"drain",r:5.5,dmg:1500,heal:.15}},{n:"Roi des D\xF4mes",rk:3,cost:5e3,role:"La l\xE9gende du royaume",hp:5600,spd:6,r:.68,col:"#ffd84f",atk:{n:"Lames de lumi\xE8re",d:"Traversent tous les ennemis",k:"shot",dmg:620,cd:.55,range:9.5,v:22,look:13,pierce:1},s:{n:"D\xF4me royal",d:"Un d\xF4me divise par 2 les d\xE9g\xE2ts re\xE7us par l'\xE9quipe et br\xFBle les ennemis",cd:10,k:"dome",r:4.2,t:4,dps:500},u:{n:"Jugement",d:"Une \xE9p\xE9e tombe sur 8 ennemis proches",k:"judge",r:10,dmg:2600,max:8,wait:.7}},{n:"Ph\xE9nix",rk:3,cost:5e3,role:"Br\xFBle tout et rena\xEEt de ses cendres",hp:4500,spd:6.2,r:.62,col:"#ff8a2a",atk:{n:"Plumes de feu",d:"3 plumes br\xFBlantes en \xE9ventail",k:"shot",dmg:260,cd:.6,range:8.5,v:19,look:14,count:3,fan:.17,unit:"plume"},s:{n:"Plongeon ardent",d:"S'envole, s'\xE9crase et laisse le sol en feu",cd:8,k:"jump",range:8.5,r:3.4,dmg:1200,stun:.4,burn:3,dps:420,t:3},u:{n:"Renaissance",d:"Pendant 10 s, si tu meurs, tu renais dans une explosion",k:"rebirth",r:5,t:10,dmg:1800,back:.45,heal:.25}},{n:"Ma\xEEtre du Temps",rk:3,cost:5e3,role:"Ralentit, revient en arri\xE8re, fige tout",hp:4300,spd:6,r:.6,col:"#5fe0c8",atk:{n:"Sph\xE8re du temps",d:"Explose et ralentit les ennemis",k:"shot",dmg:500,cd:.62,range:9.5,v:18,look:15,splash:1.7,slow:1},s:{n:"Retour en arri\xE8re",d:"Te ram\xE8ne o\xF9 tu \xE9tais il y a 3 s, avec ta vie d'alors, et frappe aux deux endroits",cd:9,k:"rewind",r:3.2,dmg:900},u:{n:"Arr\xEAt du temps",d:"Fige tous les ennemis autour de toi",k:"nova",r:7.5,dmg:1e3,stun:2,look:8}}],Sn={cd:3,v:15,t:.3},Hn=i=>Jt[i].rk,Oh=[0,1,2,3].map(i=>Jt.map((t,e)=>e).filter(t=>Jt[t].rk===i)),te={champi:{n:"Champignon",b:0,rk:0,hp:950,dmg:150,cd:1.3,reach:1.1,spd:2.9,r:.6,ag:6.5,h:1.4},gobelin:{n:"Gobelin lanceur",b:0,rk:0,hp:800,dmg:130,cd:1.7,range:7,v:9,look:8,spd:3.3,r:.5,ag:8,h:1.4},ours:{n:"Ours",b:0,rk:1,hp:3300,dmg:300,cd:1.3,reach:1.4,spd:4.1,r:.95,ag:8,h:1.9,sp:{k:"charge",cd:8,dmg:480,dist:7,w:.7}},magebois:{n:"Magicien des bois",b:0,rk:1,hp:2400,dmg:330,cd:1.9,range:8.5,v:9,look:9,spd:3,r:.55,ag:9.5,h:2},arbre:{n:"Grand arbre",b:0,rk:2,hp:8800,dmg:520,cd:1.7,reach:2.4,spd:2.5,r:1.3,ag:9,h:4,sp:{k:"line",cd:7,dmg:780,len:9,wd:1.3,w:.9}},spectre:{n:"Spectre",b:0,rk:2,hp:5600,dmg:440,cd:1.1,reach:1.4,spd:4.8,r:.6,ag:6,h:2.1},golem:{n:"Golem de pierre",b:0,rk:3,hp:19e3,dmg:640,cd:2,range:11,v:11,look:10,spd:2.6,r:1.8,ag:12,h:4.4,splash:1.8,split:"golemin",sp:{k:"slam",cd:7,dmg:1e3,rad:5,w:.9}},golemin:{n:"Petit golem",b:0,rk:1,hp:3600,dmg:330,cd:1.4,reach:1.3,spd:3.6,r:.9,ag:12,h:2,extra:1},diablotin:{n:"Diablotin",b:1,rk:0,hp:900,dmg:140,cd:1.1,reach:1.1,spd:3.8,r:.5,ag:7,h:1.3},sqarcher:{n:"Squelette archer",b:1,rk:0,hp:780,dmg:140,cd:1.7,range:7.5,v:12,look:5,spd:3,r:.5,ag:8.5,h:1.6},scorpion:{n:"Scorpion",b:1,rk:1,hp:2700,dmg:200,cd:1.9,range:7.5,v:10,look:11,poison:90,spd:3.6,r:.95,ag:8.5,h:1.3},golave:{n:"Golem de lave",b:1,rk:1,hp:3900,dmg:340,cd:1.6,reach:1.7,spd:2.6,r:1.05,ag:7.5,h:2.4,sp:{k:"slam",cd:8,dmg:460,rad:3.2,w:.8}},troll:{n:"Troll rouge",b:1,rk:2,hp:8400,dmg:540,cd:1.4,reach:1.9,spd:5,r:1.1,ag:9,h:3,sp:{k:"charge",cd:9,dmg:720,dist:8,w:.75}},necro:{n:"N\xE9cromancien",b:1,rk:2,hp:5400,dmg:420,cd:1.9,range:9,v:10,look:6,spd:3,r:.6,ag:10,h:2.1,sp:{k:"sum",cd:13,pet:"zombie",count:4,w:.8}},zombie:{n:"Zombie",b:1,rk:0,hp:600,dmg:120,cd:1.3,reach:1,spd:2.9,r:.5,ag:10,h:1.6,extra:1,life:25},chevalier:{n:"Chevalier noir",b:1,rk:3,hp:17500,dmg:620,cd:1.1,reach:2.2,spd:5.4,r:1.1,ag:11,h:3,sp:{k:"charge",cd:6,dmg:1050,dist:10,w:.65}},squel:{n:"Squelette",pet:1,hp:633,dmg:165,cd:.9,reach:1.1,spd:6.3,r:.45,ag:8,h:1.5,life:18},dragon:{n:"Dragon",pet:1,hp:6500,dmg:620,cd:1.1,range:7.5,v:15,look:1,splash:2,spd:6.3,r:1.2,ag:10,h:2.6,life:18},tourelle:{n:"Tourelle",pet:1,hp:2e3,dmg:150,cd:.55,range:8.5,v:20,look:12,spd:0,r:.7,ag:9.5,h:1.7,life:14},soldat:{n:"Soldat",army:1,hp:1600,dmg:170,cd:1,reach:1.4,spd:2.7,r:.5,ag:7,h:1.7},cheval:{n:"Cheval de bois",army:1,walls:1,hp:12500,dmg:1e3,cd:1.8,reach:1.9,spd:2.4,r:1.4,ag:0,h:3.6},boss:{n:"Le Colosse",b:2,rk:3,extra:1,hp:6e4,dmg:620,cd:1.5,reach:2.6,spd:3.4,r:2.1,ag:11,h:5.2,sp:{k:"slam",cd:5,dmg:950,rad:5.5,w:1},sp2:{k:"charge",cd:5,dmg:900,dist:12,w:.9}},coeur:{n:"C\u0153ur",hp:22e3,dmg:260,cd:.9,range:9,v:18,look:7,spd:0,r:1.5,ag:9,h:3.2}},Vn=Object.keys(te);Vn.forEach((i,t)=>{te[i].i=t,te[i].key=i});var wn=[{farm:"Baby Jo en approche",battle:"La Bataille de Baby Jo",focus:0,q:[8,4,2,1],respawn:5,horse:1},{farm:"Testo en approche",battle:"La Bataille des Hommes",focus:1,q:[8,4,2,1],respawn:7,horse:1.35},{farm:"JawLine en approche",battle:"La Bataille des Giga Chad",focus:2,q:[8,4,2,1],respawn:9,horse:1.8},{farm:"Poire au p'tit d\xE9j",battle:"La Guerre des Dieux",focus:2,q:[8,4,2,1],respawn:11,horse:2.6}],li={stage:2,after:5,bonus:.25,time:120},ot={COUNT:0,FARM:1,PREP:2,INTRO:3,FIGHT:4,RESULT:5,ASSAULT:6,END:7},oa={COUNT:4,FARM:120,PREP:5,INTRO:3.5,FIGHT:90,RESULT:4,ASSAULT:80},nr=[{n:"Armes",d:"+8 % de d\xE9g\xE2ts pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"sword"},{n:"Armures",d:"+8 % de vie pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"armor"},{n:"Ch\xE2teau",d:"C\u0153ur r\xE9par\xE9 et +15 % de vie",cost:[600,1200,1900,2800,3800],ic:"castle"},{n:"Cheval de bois",d:"Attaque le C\u0153ur ennemi",cost:[1200,1600,2100,2700,3400],ic:"horse"}],Fl=[["#ffb13b",.3,1.4],["#ff5a1f",.55,1.3],["#c04bff",.26,1.4],["#ffe27a",.62,1],["#5fd8ff",.36,1.8],["#fff0c9",.15,4.5],["#7dff6b",.32,1.4],["#8f7bff",.34,1.5],["#b9b3a6",.24,1],["#ffd23b",.38,1.2],["#8b8f99",.75,1],["#a6e22e",.3,1.3],["#4a4560",.4,1],["#fff3a8",.3,2.8],["#ff8a2a",.24,2.6],["#5fe0c8",.4,1.1]];var ir={s:new Fn(.5,12,8),q:new Fn(.5,8,6),b:new Ui(1,1,1),c:new is(.5,.5,1,10),k:new Gs(.5,1,10),p:new Gs(.5,1,4),t:new is(.32,.5,1,10),i:new rs(.5,0),o:new Hr(.4,.12,6,14),h:new Fn(.5,12,5,0,Math.PI*2,0,Math.PI/2)};for(let i in ir)ir[i]=ir[i].index?ir[i].toNonIndexed():ir[i];var la=new zt,Bh=new ne,y1=new $e,v1=new Un,M1=new F,b1=new F,Sd=new Ot,Rd="#1b1330";function kl(i,t=.045){let e=[],n=[],s=[],r=new F,a=new F,o=new zt(Rd);for(let[c,h,f=0,u=0,d=0,m=1,b=m,g=m,x=0,y=0,_=0,M]of i){let C=ir[c],A=C.attributes.position,p=C.attributes.normal;la.set(h),Bh.compose(M1.set(f,u,d),y1.setFromEuler(v1.set(x,y,_)),b1.set(m,b,g)),Sd.getNormalMatrix(Bh);let v=[],E=[],w=new Map;for(let R=0;R<A.count;R++){r.fromBufferAttribute(A,R);let L=r.toArray().map(k=>Math.round(k*500)).join();r.applyMatrix4(Bh),a.fromBufferAttribute(p,R).applyMatrix3(Sd).normalize(),v.push(r.clone()),E.push(a.clone());let P=w.get(L);P?P.add(a):w.set(L,a.clone()),v[R].key=L,e.push(r.x,r.y,r.z),n.push(a.x,a.y,a.z);let U=.86+.14*Math.max(0,a.y);s.push(la.r*U,la.g*U,la.b*U)}if(t&&!M)for(let R=0;R<v.length;R+=3)for(let L of[R,R+2,R+1]){let P=w.get(v[L].key),U=P.length()||1;e.push(v[L].x+P.x/U*t,v[L].y+P.y/U*t,v[L].z+P.z/U*t),n.push(0,-1,0),s.push(o.r,o.g,o.b)}}let l=new Ie;return l.setAttribute("position",new Xt(e,3)),l.setAttribute("normal",new Xt(n,3)),l.setAttribute("color",new Xt(s,3)),l.computeBoundingSphere(),l}var pn=(i,t,e=.17,n=.13,s="#1b1330")=>[["q","#fff",-e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q","#fff",e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q",s,-e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1],["q",s,e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1]],ci=(i,t,e,n,s)=>[["q",s,-e,i,t,n,n*.8,n*.6,0,0,0,1],["q",s,e,i,t,n,n*.8,n*.6,0,0,0,1]],Xn=(i,t,e,n=Rd)=>[["b",n,-e,i,t,.2,.06,.06,0,0,-.35,1],["b",n,e,i,t,.2,.06,.06,0,0,.35,1]],Ol="#ffc79a",xe="#ffcb2e",Bl="#cfd9e8",Ti="#9a5b2c",Xe=(i,t)=>({body:{p:[0,0,0],g:[["s",t.torso,0,.72,0,.78,.78,.62],["c",i,0,.55,0,.74,.16,.6],["s",t.skin||Ol,0,1.38,.02,.86,.8,.8],...t.noeyes?[]:pn(1.4,.4),...t.cape?[["b",i,0,.72,-.36,.74,.9,.08,.22]]:[],...t.extra]},armL:{p:[-.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||Ol,-.03,-.27,.14,.27],...t.left||[]]},armR:{p:[.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||Ol,.03,-.27,.14,.27],...t.right||[]]},legL:{p:[-.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]},legR:{p:[.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]}}),wd=(i,t=1.5)=>[["c",Ti,.05,-.1,.24,.09,t,.09],["i",i,.05,-.1+t/2+.12,.24,.36]],we=(i,t=.6)=>"#"+la.set(i).multiplyScalar(t*t).getHexString(),S1=[i=>Xe(i,{torso:Bl,sleeve:Bl,boot:"#7d8aa3",cape:1,extra:[["h",Bl,0,1.42,-.02,.98,1,.94],["b","#8a97ad",0,1.46,.44,.9,.1,.1],["k",i,0,2.05,-.05,.22,.5,.4]],right:[["b","#eef4ff",.05,.3,.2,.14,1,.05,.5],["b",xe,.05,-.12,.12,.4,.1,.12,.5]],left:[["c",i,-.12,-.22,.24,.78,.1,.78,1.57],["c",xe,-.12,-.22,.3,.3,.1,.3,1.57]]}),i=>Xe(i,{torso:i,cape:1,leg:we(i),extra:[["c",we(i),0,1.66,0,1.25,.08,1.2],["k",i,0,2.08,-.05,.8,.9,.8,-.15],["c",i,0,1.76,0,.74,.13,.74],["t",i,0,.42,0,.9,.5,.8]],right:wd("#ffd23b")}),i=>Xe(i,{torso:i,cape:1,leg:"#6b4a2b",extra:[["h",we(i,.75),0,1.42,-.05,1,1.05,1],["k",we(i,.75),0,1.72,-.45,.5,.7,.4,-1.2],["c",Ti,.2,.95,-.4,.22,.7,.22,0,0,-.4]],left:[["o",Ti,-.05,-.22,.3,.9,1.7,.5,0,1.57],["b","#f5efe0",-.05,-.22,.12,.02,1.3,.02,0,0,0,1]]}),i=>Xe(i,{torso:we(i,.42),skin:"#e9efe0",noeyes:1,hand:"#e9efe0",leg:we(i,.28),extra:[...ci(1.4,.4,.17,.22,"#7dff6b"),["h",we(i,.42),0,1.36,-.08,1.06,1.15,1.02],["t",we(i,.42),0,.42,0,.95,.6,.85],["b",i,0,.8,.32,.2,.6,.06],["b","#1b1330",0,1.14,.38,.3,.08,.08,0,0,0,1]],right:[["c","#4a3b2a",.05,-.1,.24,.09,1.5,.09],["s","#e9efe0",.05,.72,.24,.36],...ci(.74,.4,.07,.1,"#7dff6b").map(t=>(t=[...t],t[2]+=.05,t))]}),i=>Xe(i,{torso:we(i,.5),skin:we(i,.5),noeyes:1,hand:we(i,.5),leg:we(i,.5),boot:we(i,.3),extra:[["b",Ol,0,1.42,.3,.66,.24,.26],...pn(1.42,.43,.16,.11),["c",i,0,1.6,0,.92,.14,.86],["b",i,.2,1.55,-.6,.14,.06,.6,.3,.3],["b",i,-.1,1.5,-.6,.14,.06,.5,.5,-.2]],right:[["b","#eef4ff",.05,.1,.4,.07,.1,.95,-.2]],left:[["b","#eef4ff",-.05,.1,.4,.07,.1,.95,-.2]]}),i=>Xe(i,{torso:"#a9abb5",sleeve:"#a9abb5",hand:"#62646f",leg:"#62646f",boot:"#3f404a",noeyes:1,cape:1,extra:[["s","#a9abb5",0,.8,.02,1.12,.92,.86],["b",i,0,.78,.42,.3,.6,.08],["c","#c2c4cd",0,1.42,0,.96,.8,.92],["h","#c2c4cd",0,1.8,0,.98,.5,.94],["b","#1b1330",0,1.46,.44,.64,.13,.1,0,0,0,1],["b",xe,0,1.4,.48,.1,.66,.08],["s",i,-.6,1.16,0,.6,.5,.6],["s",i,.6,1.16,0,.6,.5,.6],["k",xe,-.68,1.48,0,.18,.36,.18,0,0,.3],["k",xe,.68,1.48,0,.18,.36,.18,0,0,-.3],["b",i,0,2.12,-.06,.14,.3,.7]],right:[["c",Ti,.12,.1,.26,.11,1.3,.11,.5],["b","#62646f",.12,.68,.58,.62,.4,.42,.5]],left:[["b",we(i),-.16,-.02,.32,.92,1.25,.12],["b",i,-.16,-.02,.39,.68,1,.08],["i",xe,-.16,-.02,.46,.36]]}),i=>Xe(i,{torso:"#d98c4a",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:we(i),extra:[...Xn(1.6,.42,.18),["s","#8a3d12",0,1.2,.3,.6,.4,.4],["s","#8a3d12",0,1.68,-.12,.8,.4,.7],["b",i,0,.95,.06,.95,.16,.7,0,0,.5],["s","#7a7f8c",-.5,1.06,0,.42],["s","#7a7f8c",.5,1.06,0,.42]],right:[["t",Ti,.1,.25,.34,.36,1.3,.36,2.7],["i","#8b8f99",.1,.78,.56,.5]]}),i=>Xe(i,{torso:i,cape:1,leg:we(i),extra:[["k","#fff",0,1.02,.34,.5,.7,.3,3.14],["k",i,0,2.1,-.08,.82,1,.82,-.2],["c","#ffe27a",0,1.68,0,.9,.12,.86],["i","#ffe27a",0,1.95,.3,.2],["t",i,0,.42,0,.95,.55,.85]],right:wd("#ffe27a",1.7),left:[["i","#ffe27a",-.05,.05,.2,.26]]}),i=>Xe(i,{torso:i,sleeve:i,leg:we(i),boot:we(i,.3),cape:1,extra:[["h",i,0,1.42,-.03,1,1.05,.98],["k","#ffe9c4",-.36,1.9,-.05,.18,.55,.18,0,0,.5],["k","#ffe9c4",.36,1.9,-.05,.18,.55,.18,0,0,-.5],["b",xe,0,1.52,.44,.5,.08,.1],["p","#ff7a2f",0,1.95,-.2,.14,.4,.3]],right:[["c","#3a2a20",.05,.1,.3,.09,2,.09,.9],["k","#ff9b2f",.05,.8,1.2,.3,.6,.16,.9]]}),i=>Xe(i,{torso:"#e8a565",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:"#6b4a2b",extra:[...Xn(1.58,.42,.18),["s","#f2c14e",0,1.14,.3,.56,.44,.36],["h",i,0,1.46,-.03,.98,.95,.96],["b",xe,0,1.5,.42,.84,.1,.12],["k","#fff3dc",-.56,1.86,0,.22,.6,.22,0,0,.5],["k","#fff3dc",.56,1.86,0,.22,.6,.22,0,0,-.5],["s","#8a6a4a",0,1.02,-.1,1.02,.36,.72],["b",i,0,.5,.02,.8,.3,.66]],right:[["c",Ti,.1,.15,.34,.1,1.5,.1,.5],["b","#dfe7f2",.1,.72,.66,.1,.55,.62,.5],["b",xe,.1,.7,.5,.14,.2,.2,.5]]}),i=>Xe(i,{torso:i,sleeve:i,hand:"#5a4632",leg:"#4a4560",extra:[["h","#7a5230",0,1.42,-.03,.98,.9,.96],["c","#7a5230",0,1.44,.02,1.02,.08,1],["c",xe,-.19,1.66,.4,.3,.12,.3,1.35],["c",xe,.19,1.66,.4,.3,.12,.3,1.35],["c","#9fe4ff",-.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#9fe4ff",.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#c93a2a",0,.95,-.46,.5,.8,.5],["c","#3a3550",0,1.1,-.46,.54,.1,.54],["b","#5a4632",0,.62,.3,.6,.5,.1]],left:[["s","#3a3550",-.05,-.05,.3,.56],["c",Ti,-.05,.28,.3,.12,.16,.12],["i","#ffb13b",-.05,.42,.3,.18]]}),i=>Xe(i,{torso:"#2a2433",skin:"#efe6f7",hand:"#efe6f7",sleeve:"#2a2433",leg:"#2a2433",noeyes:1,cape:1,extra:[...ci(1.42,.4,.18,.17,"#ff2f4f"),...Xn(1.58,.42,.18),["h","#1d1826",0,1.46,-.07,.98,.98,.94],["p","#1d1826",0,1.66,.3,.4,.4,.24,3.14],["b",i,-.42,1.16,-.2,.1,.8,.56,0,.5,.35],["b",i,.42,1.16,-.2,.1,.8,.56,0,-.5,-.35],["b",i,0,.55,-.42,1.05,1,.1,.2],["k","#fff",-.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["k","#fff",.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["b",i,0,.84,.3,.26,.4,.08],["i","#ff2f4f",0,1,.36,.16]],right:[["k","#fff",.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",.14,-.32,.32,.08,.34,.08,1.5]],left:[["k","#fff",-.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",-.14,-.32,.32,.08,.34,.08,1.5]]}),i=>Xe(i,{torso:i,sleeve:i,leg:"#fff6dc",boot:xe,hand:"#fff6dc",cape:1,extra:[...Xn(1.58,.42,.18,"#fff"),["s","#fff",0,1.1,.3,.62,.6,.34],["c",xe,0,1.76,0,.82,.22,.8],...[0,1,2,3,4].map(t=>["k",xe,Math.sin(t*1.257)*.34,1.98,Math.cos(t*1.257)*.33,.2,.36,.2]),["i","#5fd8ff",0,1.78,.42,.18],["s","#fff6dc",0,1,-.02,1.1,.34,.86],["b",xe,0,.66,.34,.2,.6,.08],["b","#fff6dc",0,.6,-.45,1.1,1.05,.08,.2]],right:[["b","#fff3a8",.05,.55,.3,.2,1.4,.08,.5],["b",xe,.05,-.1,.12,.5,.12,.14,.5]],left:[["s",xe,-.05,-.05,.3,.36],["b","#fff",-.05,.2,.3,.08,.2,.08]]}),i=>Xe(i,{torso:i,sleeve:i,skin:"#ff9b2f",hand:"#ffd23b",leg:"#ff7a1f",boot:"#ffd23b",extra:[...Xn(1.6,.42,.18),["k","#ffe27a",0,1.28,.5,.24,.36,.22,1.7],["h",i,0,1.46,-.06,.98,.9,.94],["p","#ff5a1f",0,2.08,-.02,.26,.75,.3,-.2],["p","#ffd23b",-.2,1.98,-.1,.2,.55,.24,-.2,0,.4],["p","#ffd23b",.2,1.98,-.1,.2,.55,.24,-.2,0,-.4],["s","#ffe27a",0,.82,.28,.5,.5,.24],...[-1,1].flatMap(t=>[["p",i,t*.72,1.18,-.36,.42,1.3,.16,0,0,t*-.95],["p","#ff7a1f",t*.74,.9,-.38,.36,1.1,.14,0,0,t*-1.45],["p","#ffd23b",t*.6,.66,-.38,.28,.8,.12,0,0,t*-1.95]]),["p","#ff7a1f",0,.42,-.55,.3,.9,.14,-2.4],["p","#ffd23b",-.2,.42,-.5,.22,.7,.12,-2.4,0,.3],["p","#ffd23b",.2,.42,-.5,.22,.7,.12,-2.4,0,-.3]]}),i=>Xe(i,{torso:i,sleeve:i,leg:we(i),hand:"#fff",extra:[...Xn(1.6,.42,.18,"#fff"),["k","#fff",0,1.04,.34,.52,.5,.3,3.14],["c","#2a2350",0,1.76,0,1.2,.08,1.15],["c","#2a2350",0,2.08,0,.74,.6,.72],["c",i,0,1.86,0,.78,.14,.76],["t",i,0,.42,0,.95,.55,.85],["b","#5fe0c8",0,.72,.33,.16,.56,.08],["c",xe,0,1.2,-.5,1.5,.1,1.5,1.57],["c","#fff6dc",0,1.2,-.57,1.2,.06,1.2,1.57,0,0,1],["b","#1b1330",0,1.4,-.62,.08,.44,.04,0,0,0,1],["b","#1b1330",.14,1.2,-.62,.32,.08,.04,0,0,0,1]],right:[["c","#2a2350",.05,.05,.24,.09,1.7,.09],["c",xe,.05,.84,.24,.4,.07,.4],["k","#5fe0c8",.05,1,.24,.34,.3,.34,3.14],["k","#5fe0c8",.05,1.24,.24,.34,.3,.34],["c",xe,.05,1.42,.24,.4,.07,.4]]})],Wn=(i,t,e,n=.3)=>({legL:{p:[-t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]},legR:{p:[t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]}}),Td=(i,t,e,n,s)=>({legL:{p:[0,e,0],g:[["c",i,-t,-e/2,n,s,e,s],["c",i,t,-e/2,-n,s,e,s]]},legR:{p:[0,e,0],g:[["c",i,t,-e/2,n,s,e,s],["c",i,-t,-e/2,-n,s,e,s]]}}),sn=(i,t,e,n,s,r=[],a=[])=>({armL:{p:[-t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...a]},armR:{p:[t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...r]}}),Ed=(i,t=[],e=[],n=[])=>({body:{p:[0,0,0],g:[["s","#f3ecd8",0,1.22,.02,.68,.64,.62],...ci(1.25,.3,.14,.19,"#2a1a30"),["b","#2a1a30",0,1.02,.28,.26,.06,.06,0,0,0,1],["c","#f3ecd8",0,.68,0,.12,.5,.12],["c","#f3ecd8",0,.8,0,.46,.1,.3],["c","#f3ecd8",0,.64,0,.4,.1,.26],...t]},...sn("#f3ecd8",.34,.86,.34,.1,e,n),...Wn("#f3ecd8",.14,.42,.1)}),w1={champi:()=>({hop:1,body:{p:[0,0,0],g:[["t","#ffeccf",0,.4,0,.8,.8,.75],...pn(.48,.33,.15),...Xn(.68,.36,.15),["h","#ff5d6c",0,.72,0,1.5,1.25,1.5],["s","#fff",.34,1.12,.3,.28,.16,.28,.6,0,-.6],["s","#fff",-.4,1.06,.15,.32,.18,.32,.2,0,.7],["s","#fff",0,1.3,-.1,.3,.12,.3]]}}),gobelin:()=>({body:{p:[0,0,0],g:[["s","#7a4b2a",0,.58,0,.6,.6,.5],["s","#6fce3f",0,1.08,.02,.74,.64,.66],...pn(1.12,.32,.16,.13,"#7a1020"),["k","#6fce3f",-.52,1.14,0,.2,.55,.16,0,0,1.35],["k","#6fce3f",.52,1.14,0,.2,.55,.16,0,0,-1.35],["k","#5ab532",0,1.02,.42,.14,.3,.14,1.5]]},...sn("#6fce3f",.36,.76,.28,.15,[["i","#b9b3a6",0,-.3,.24,.3]]),...Wn("#7a4b2a",.16,.32,.2)}),ours:()=>({body:{p:[0,0,0],g:[["s","#8a5532",0,.98,-.1,1.35,1.15,1.75],["s","#9c6440",0,1.3,.78,.96,.88,.86],["s","#d9a878",0,1.14,1.16,.5,.4,.4],["q","#1b1330",0,1.26,1.36,.2,.15,.14,0,0,0,1],...pn(1.46,1.12,.2,.11),...Xn(1.62,1.12,.2),["s","#8a5532",-.38,1.7,.66,.32],["s","#8a5532",.38,1.7,.66,.32]]},...Td("#754627",.44,.55,.5,.38)}),magebois:()=>({body:{p:[0,0,0],g:[["k","#3f7d3a",0,.8,0,1.15,1.6,1.05],["s","#e8c39a",0,1.4,.06,.64,.6,.6],...pn(1.44,.32,.14,.1),["k","#f3f0e4",0,1.02,.28,.5,.7,.25,3.14],["k","#5a3b22",0,1.98,-.04,.9,.8,.9,-.12],["c","#5a3b22",0,1.64,0,1.15,.07,1.1],["s","#ffd23b",.36,1.72,.3,.18]]},...sn("#3f7d3a",.42,1.08,.36,.2,[["c","#7a4b2a",0,-.3,.24,.09,1.7,.09],["i","#ffd23b",0,.62,.24,.36]])}),arbre:()=>({body:{p:[0,0,0],g:[["t","#7a4f2c",0,1.3,0,1.7,2.6,1.5],...ci(1.9,.56,.3,.3,"#ffd23b"),["b","#2a1810",0,1.35,.68,.7,.2,.16,0,0,0,1],...Xn(2.14,.6,.3,"#4a2d18"),["s","#3fa84a",0,3.4,0,2.5,1.7,2.3],["s","#56c25c",-.85,3,.3,1.5,1.2,1.4],["s","#56c25c",.85,3.1,.2,1.5,1.2,1.4],["s","#6fd66b",0,3.9,.3,1.4,1,1.3],["s","#ff5d6c",.5,3.3,1,.26],["s","#ff5d6c",-.6,3.6,.8,.26]]},...sn("#7a4f2c",.95,1.9,1.1,.36),...Wn("#66401f",.42,.5,.6)}),spectre:()=>({float:1,body:{p:[0,.3,0],g:[["h","#d7f5ee",0,1,0,1.15,1.7,1.05],["c","#d7f5ee",0,.78,0,1.15,.5,1.05],["k","#b2e6dc",-.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",0,.38,.2,.4,.5,.4,3.14],...ci(1.3,.42,.2,.27,"#1f6f6a"),["s","#1f6f6a",0,.98,.48,.22,.3,.1,0,0,0,1]]},...sn("#d7f5ee",.6,1.2,.5,.2)}),golem:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,2.3,0,3.1,2.5,2.3],["i","#a3a9b8",0,3.55,.5,1.5,1.35,1.35],...ci(3.62,1.12,.28,.32,"#ffd23b"),["b","#4a4f5e",0,3.2,1.08,.7,.16,.2],["s","#58b04e",-.8,3.3,-.1,1.2,.5,1.1],["s","#58b04e",.95,3.2,0,1,.45,1],["i","#747a8a",-.5,2,.85,.8],["i","#ffd23b",.35,2.2,1,.5]]},...sn("#8d93a3",1.65,2.9,1.5,.75),...Wn("#747a8a",.65,1.2,.85)}),boss:()=>({body:{p:[0,0,0],g:[["i","#7d8496",-.45,2.7,0,3,3,2.7],["i","#4a2f3d",.55,2.7,0,2.9,2.9,2.6],["s","#58b04e",-1,3.7,-.1,1.6,.7,1.5],["i","#ff7a1f",.9,2.7,1,.7],["i","#ff7a1f",1.2,1.9,.8,.5],["i","#ffb13b",.3,2.2,1.15,.45],["i","#9aa1b3",0,4.35,.5,1.9,1.6,1.7],["s","#fff",0,4.45,1.25,.8,.8,.4,0,0,0,1],["s","#ff2f3f",0,4.45,1.42,.46,.5,.24,0,0,0,1],["q","#1b1330",0,4.45,1.53,.2,.34,.12,0,0,0,1],["b","#3a3550",0,4.95,1.2,1.2,.22,.3,.2],["b","#2a1810",0,3.85,1.2,.9,.18,.2,0,0,0,1],["k","#ffe9c4",-.95,5.1,.3,.4,1.3,.4,0,0,.55],["k","#ffe9c4",.95,5.1,.3,.4,1.3,.4,0,0,-.55],["p","#ffcb2e",0,5.45,.3,.6,.8,.6]]},...sn("#7d8496",1.9,3.5,1.9,.85,[["i","#ff7a1f",0,-1.9,.3,1]],[["s","#58b04e",0,-.3,0,1.1,.7,1.1]]),...Wn("#5a5f70",.8,1.4,1)}),golemin:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,1.05,0,1.5,1.4,1.2],["i","#a3a9b8",0,1.72,.22,.85,.75,.75],...ci(1.76,.56,.16,.19,"#ffd23b"),["s","#58b04e",.2,1.62,-.25,.8,.4,.7]]},...sn("#8d93a3",.82,1.35,.6,.36),...Wn("#747a8a",.32,.5,.4)}),diablotin:()=>({body:{p:[0,0,0],g:[["s","#ff5a36",0,.56,0,.6,.6,.5],["s","#ff5a36",0,1.02,.02,.74,.66,.66],...pn(1.06,.32,.15,.13,"#5a0f00"),...Xn(1.26,.3,.15),["k","#ffd23b",-.24,1.45,0,.16,.4,.16,0,0,.35],["k","#ffd23b",.24,1.45,0,.16,.4,.16,0,0,-.35],["p","#b32814",-.5,.85,-.26,.7,.5,.08,0,0,1.2],["p","#b32814",.5,.85,-.26,.7,.5,.08,0,0,-1.2],["k","#b32814",0,.4,-.45,.14,.5,.14,-1.9]]},...sn("#ff5a36",.36,.72,.28,.14,[["c","#3a2a20",0,-.2,.3,.06,.9,.06,.6],["p","#ffd23b",0,.2,.56,.3,.3,.08,.6]]),...Wn("#b32814",.16,.32,.18)}),sqarcher:()=>Ed(0,[["h","#6b3a3a",0,1.26,-.05,.8,.8,.74]],[],[["o","#7a4b2a",0,-.3,.24,.8,1.5,.5,0,1.57]]),scorpion:()=>({body:{p:[0,0,0],g:[["s","#7b3fa0",0,.5,0,1.2,.62,1.6],["s","#8f4dbb",0,.55,.7,.85,.55,.6],...pn(.76,.88,.17,.12,"#c2003a"),["s","#7b3fa0",0,.7,-.95,.5],["s","#7b3fa0",0,1.15,-1.15,.44],["s","#7b3fa0",0,1.6,-1,.4],["k","#a6e22e",0,1.8,-.66,.32,.65,.32,1.9]]},armL:{p:[-.55,.5,.6],g:[["c","#7b3fa0",-.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",-.14,0,.66,.5,.34,.56]]},armR:{p:[.55,.5,.6],g:[["c","#7b3fa0",.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",.14,0,.66,.5,.34,.56]]},...Td("#5c2c7a",.66,.42,.28,.14)}),golave:()=>({body:{p:[0,0,0],g:[["i","#4a3440",0,1.3,0,1.8,1.7,1.4],["i","#ff7a1f",0,1.3,.1,1.5,1.5,1.35,.5,.6,0,1],["i","#5a4050",0,2.08,.25,.9,.8,.8],...ci(2.12,.62,.17,.24,"#ffe14a"),["k","#ff9b2f",0,2.55,.1,.4,.6,.4]]},...sn("#4a3440",.98,1.7,.8,.42,[["s","#ff7a1f",0,-.8,.16,.55]],[["s","#ff7a1f",0,-.8,.16,.55]]),...Wn("#4a3440",.36,.62,.5)}),troll:()=>({body:{p:[0,0,0],g:[["s","#d6362b",0,1.6,0,1.75,1.7,1.3],["s","#f0a07a",0,1.45,.32,1.15,1.1,.8],["s","#d6362b",0,2.55,.22,1,.9,.9],...pn(2.65,.62,.2,.13),...Xn(2.86,.6,.22),["k","#fff",-.22,2.36,.62,.14,.32,.14],["k","#fff",.22,2.36,.62,.14,.32,.14],["s","#d6362b",0,2.48,.7,.3,.24,.3],["k","#2a1512",0,3.1,.1,.4,.6,.8],["c","#5a3b22",0,.95,0,1.4,.3,1.05]]},...sn("#d6362b",1.02,2.1,.95,.4,[["t",Ti,0,-.7,.7,.45,1.6,.45,-1.2]]),...Wn("#a82318",.42,.85,.5)}),necro:()=>({body:{p:[0,0,0],g:[["k","#3a2358",0,.9,0,1.3,1.8,1.15],["s","#d8e8c8",0,1.62,.1,.6,.62,.56],...ci(1.66,.36,.13,.19,"#c04bff"),["h","#3a2358",0,1.58,-.04,.92,1.15,.88],["k","#c04bff",-.42,2.1,0,.14,.5,.14,0,0,.5],["k","#c04bff",.42,2.1,0,.14,.5,.14,0,0,-.5]]},...sn("#3a2358",.48,1.2,.4,.22,[["c","#2a1a30",0,-.3,.24,.09,1.9,.09],["s","#7dff6b",0,.74,.24,.4]])}),zombie:()=>({body:{p:[0,0,0],g:[["s","#5a6b7a",0,.68,0,.6,.66,.46],["s","#9bc27a",0,1.22,.04,.68,.64,.62],...pn(1.26,.32,.15,.11,"#8a1020"),["b","#4a2030",0,1.02,.32,.3,.1,.06,0,0,0,1]]},...sn("#9bc27a",.38,.9,.36,.15),...Wn("#3a4450",.16,.4,.2)}),chevalier:()=>({body:{p:[0,0,0],g:[["s","#2b2b3a",0,1.5,0,1.4,1.4,1.05],["s","#3a3a4e",0,2.35,.06,.95,.95,.92],["b","#ff2f2f",0,2.38,.5,.6,.13,.1,0,0,0,1],["k","#ff2f2f",-.55,2.8,0,.26,.85,.26,0,0,.7],["k","#ff2f2f",.55,2.8,0,.26,.85,.26,0,0,-.7],["s","#454560",-.8,1.95,0,.7],["s","#454560",.8,1.95,0,.7],["b","#8a1020",0,1.35,-.56,1.2,1.8,.1,.15],["i","#ff2f2f",0,1.6,.5,.3]]},...sn("#2b2b3a",.86,1.9,.75,.34,[["b","#6a6a86",0,-.2,.95,.1,.34,2.1,-.35],["b","#ff2f2f",0,-.62,.2,.5,.12,.14]]),...Wn("#2b2b3a",.36,.85,.42)}),squel:i=>Ed(i,[["h",i,0,1.3,-.02,.8,.66,.74],["b",i,0,.72,.02,.5,.42,.34]],[["b","#cfd9e8",0,-.1,.4,.06,.12,.8,-.3]]),dragon:i=>({float:1,body:{p:[0,.7,0],g:[["s",i,0,1,-.1,1.1,.95,1.7],["s","#ffd08a",0,.85,.15,.8,.7,1.2],["s",i,0,1.62,.95,.8,.72,.9],["s",i,0,1.5,1.4,.5,.36,.55],...pn(1.8,1.28,.22,.13),["k","#ffe9c4",-.26,2.1,.7,.16,.5,.16,-.6],["k","#ffe9c4",.26,2.1,.7,.16,.5,.16,-.6],["c","#ffe27a",0,1.36,.5,.62,.16,.6,.8],["k",i,0,.9,-1.35,.5,1.3,.45,-1.7]]},armL:{p:[-.5,1.75,-.1],wing:1,g:[["b",we(i),-.85,.1,0,1.6,.07,.9,0,.2,-.2]]},armR:{p:[.5,1.75,-.1],wing:1,g:[["b",we(i),.85,.1,0,1.6,.07,.9,0,-.2,.2]]}}),tourelle:i=>({body:{p:[0,0,0],g:[["c","#62646f",-.4,.3,.3,.16,.7,.16,.4,0,-.4],["c","#62646f",.4,.3,.3,.16,.7,.16,.4,0,.4],["c","#62646f",0,.3,-.42,.16,.7,.16,-.5],["s",i,0,.95,0,1,.8,1],["c",xe,0,.95,0,1.06,.12,1.06],["c","#3a3550",-.2,1.05,.66,.22,.8,.22,1.57],["c","#3a3550",.2,1.05,.66,.22,.8,.22,1.57],["s","#c93a2a",0,1.42,-.05,.26]]}}),soldat:i=>Xe(i,{torso:i,leg:"#6b5a4a",extra:[["h","#b9c3d3",0,1.42,-.02,.98,.9,.94],["k",i,0,1.98,0,.14,.3,.14]],right:[["c",Ti,.05,.1,.3,.07,1.9,.07,.6],["k",Bl,.05,.86,.84,.18,.4,.1,.6]]}),cheval:i=>({body:{p:[0,0,0],g:[["b",i,0,1.75,-.2,1.62,.8,1.3],["b","#b9793f",0,1.7,-.1,1.5,1.2,2.6],["b","#a5672f",0,1.7,-.1,1.56,.12,2.66],["b","#b9793f",0,2.6,1.05,.7,1.7,.7,.45],["b","#c98a4d",0,3.3,1.6,.66,.6,1.2,.25],...pn(3.45,1.95,.3,.13),["b",i,0,2.9,.72,.2,1.6,.3,.45],["p","#c98a4d",-.2,3.75,1.2,.2,.4,.16],["p","#c98a4d",.2,3.75,1.2,.2,.4,.16],["b",i,0,2.36,-.2,1.2,.12,1.3],["b","#8a5228",0,1.7,-1.5,.3,1.2,.2,.3],["b","#8a5228",-.55,.85,.9,.3,.9,.3],["b","#8a5228",.55,.85,.9,.3,.9,.3],["b","#8a5228",-.55,.85,-1.1,.3,.9,.3],["b","#8a5228",.55,.85,-1.1,.3,.9,.3]]},legL:{p:[0,.4,.9],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",xe,0,0,0,1.86,.14,.14]]},legR:{p:[0,.4,-1.1],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",xe,0,0,0,1.86,.14,.14]]}}),coeur:i=>({body:{p:[0,0,0],g:[["c","#c9c2b4",0,.25,0,3.4,.5,3.4],["c","#e6dfd0",0,.6,0,2.5,.4,2.5],["c",i,0,.82,0,2,.12,2]]},armL:{p:[0,2.3,0],gem:1,g:[["p",i,0,.75,0,1.7,1.5,1.7],["p",i,0,-.6,0,1.7,1.2,1.7,3.14],["p","#fff",-.2,.8,.3,.5,.8,.3,0,0,0,1]]}}),frog:()=>({hop:1,body:{p:[0,0,0],g:[["s","#58d66d",0,.42,0,.9,.7,.85],["s","#58d66d",-.24,.84,.2,.34],["s","#58d66d",.24,.84,.2,.34],...pn(.88,.32,.24,.12),["b","#1f7a33",0,.42,.42,.5,.05,.06,0,0,0,1],["s","#46b85a",-.44,.2,.1,.3,.3,.5],["s","#46b85a",.44,.2,.1,.3,.3,.5]]}})},Ad=new Map;function kh(i,t){let e=i+"|"+t,n=Ad.get(e);if(n)return n;let s=t<2?je[t]:"#c04bff",r=typeof i=="number"?S1[i](s):w1[i](s);n={parts:{},hop:r.hop,float:r.float};for(let a of["body","armL","armR","legL","legR"])r[a]&&(n.parts[a]={geo:kl(r[a].g,i==="golem"||i==="boss"||i==="cheval"||i==="arbre"?.06:.042),p:r[a].p,wing:r[a].wing,wheel:r[a].wheel,gem:r[a].gem});return Ad.set(e,n),n}var hi={tree:i=>[["t","#8a5a34",0,.7,0,.8,1.4,.8],["s",i<.5?"#2fa457":"#3bb562",0,2,0,2.3,1.7,2.3],["s",i<.5?"#45bd68":"#56cc74",.1,2.8,.05,1.6,1.3,1.6]],mush:()=>[["t","#fff0d8",0,.7,0,.8,1.4,.8],["h","#b45bff",0,1.3,0,2.3,1.9,2.3],["s","#fff",.5,1.95,.5,.4,.2,.4,.6,0,-.5],["s","#fff",-.5,1.9,.4,.45,.2,.45,.4,0,.6]],rock:i=>[["i","#8d93a3",0,.75,0,2.3,1.9,2.2,i*3,i*6,0],["i","#a3a9b8",.3,1.25,.2,1.2,1,1.1,i,i*4,1]],basalt:i=>[["c","#4b3b4a",0,.8+i*.3,0,1.3,1.6+i*.6,1.3,0,i*6],["c","#5f4c5e",-.62,.55,.4,.9,1.1,.9,0,i*3],["c","#3d303d",.55,.65,-.45,.95,1.3,.95]],crystal:i=>[["p","#ff4d5e",0,.95,0,1,2.3,1,.1,i*6,.1],["p","#ff7a6b",.5,.6,.4,.65,1.4,.65,.3,i,-.4],["p","#d62f4c",-.5,.6,.2,.6,1.3,.6,.1,i,.45],["i","#4b3b4a",0,.2,0,2,.7,2]],wall:()=>[["b","#d9d1c0",0,.8,0,2,1.6,2],["b","#efe8d8",0,1.68,0,2.1,.22,2.1]],brick:()=>[["b","#e0b070",0,.7,0,2,1.4,2],["b","#f4cd92",0,1.46,0,2.08,.2,2.08]],bush:()=>[["s","#5fd045",-.45,.5,.35,1.25,1.15,1.2],["s","#52bd3c",.5,.45,-.3,1.3,1.1,1.25],["s","#74e056",.35,.55,.5,1.05,1.1,1],["s","#4bb238",-.5,.5,-.45,1.15,1.15,1.1]],dry:()=>[["s","#d98a3a",-.45,.5,.35,1.25,1.1,1.2],["s","#c4742c",.5,.45,-.3,1.3,1.05,1.25],["s","#eba24e",.35,.55,.5,1.05,1.05,1],["s","#b5681f",-.5,.5,-.45,1.15,1.1,1.1]]};var Id=new ne,zh=new $e,Pd=new F,Ld=new F,sr=new zt,Dd=new F(0,1,0),T1=new $e,fs=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},E1=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e,A1={5:1.25,6:1.35,12:1.22},zl=class{constructor(t,e){let n=this.r=new Ll({canvas:t,antialias:!0,powerPreference:"high-performance"});this.labels=e,this.scene=new Bs,this.scene.background=new zt("#2a1f45"),this.cam=new Ve(34,2,5,70),this.look=new F,this.shake=0,this.scene.add(new Xs("#ffffff","#8a7fb0",2.3));let s=new qs("#fff1d0",1.7);s.position.set(-5,10,6),this.scene.add(s),this.mat=new Bi({vertexColors:!0}),this.white=new Mn({color:"#fff"}),this.ghost=new Bi({vertexColors:!0,transparent:!0,opacity:.4}),this.ice=new Bi({vertexColors:!0,color:"#8fd4ff",emissive:"#1f5f9f"}),this.gold=new Bi({vertexColors:!0,emissive:"#8a6a10"}),this.pace=new Sa(window.devicePixelRatio||1),this.objs=new Map,this.shots=new Map,this.fx=[],this.zo=new Map,this.dmg=[],this.time=0,this.ground(),this.decor(),this.pools(),this.resize(),addEventListener("resize",()=>{this.pace.calm(),this.resize()})}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.pace.pr),this.r.setSize(t,e,!1);let n=t/e;this.cam.aspect=n,this.dist=n>1.9?22:n>1.4?24:n>.9?27:36,this.cam.updateProjectionMatrix()}ground(){let t=[],e=[],n=[],s=[],r=(o,l,c,h,f,u,d,m)=>{o.push(c,d,h,c,d,h+u,c+f,d,h,c+f,d,h,c,d,h+u,c+f,d,h+u),sr.set(m);for(let b=0;b<6;b++)l.push(sr.r,sr.g,sr.b)};for(let o=0;o<54;o++)for(let l=0;l<50;l++){let c=Ke[o*50+l];if(c===9)continue;let h=-50+l*2,f=-34+o*2,u=o+l&1,d=h+1,m=f+1,b;if(o>=34?b=u?"#f0cf8e":"#e8c47f":Math.abs(d)>37&&Math.abs(m)<9?b=u?"#dcd3c2":"#d2c8b5":Math.abs(m)<3?b=u?"#e9c98f":"#e2bf82":Math.abs(m)<9?b=u?"#a4e066":"#99d75c":m<0?b=u?"#6fcf6a":"#64c561":b=u?"#8f6a72":"#856069",c===3){let g=m>0;r(t,e,h,f,2,2,0,g?"#5a3b45":"#3f9a63");let x=(A,p)=>Gn(d+A,m+p)===3?0:.22,y=x(-2,0),_=x(2,0),M=x(0,-2),C=x(0,2);r(n,s,h+y,f+M,2-y-_,2-M-C,.02,g?u?"#ff8a1f":"#ff7a14":u?"#4fc8f0":"#43bdea"),fs(o,l)>.4&&r(n,s,h+.5+fs(l,o)*.5,f+.7,.6,.16,.03,g?"#ffd23b":"#d5f6ff")}else{r(t,e,h,f,2,2,0,b);let g=fs(l,o);if(c===0&&g>.84&&o<34&&Math.abs(m)>3){let x=h+.3+fs(o,l+9)*1.2,y=f+.3+fs(o+5,l)*1.2,_=m<0?g>.93?"#ffe45c":"#8be07a":m>9?g>.95?"#ff9b3b":"#6f4d58":"#c5ef7c";r(t,e,x,y,.22,.22,.015,_),r(t,e,x+.3,y+.14,.16,.16,.015,_)}}}let a=(o,l,c)=>{let h=new Ie;h.setAttribute("position",new Xt(o,3)),h.setAttribute("color",new Xt(l,3));let f=new ve(h,c);return f.matrixAutoUpdate=!1,this.scene.add(f),f};for(let[o,l,c]of[[-52,34,"#3f9a4d"],[-18,36,"#7cbd4a"],[18,22,"#5a414b"]])for(let h of[-72,50])r(t,e,h,o,22,l,-.02,c);r(t,e,-72,-52,144,18,-.03,"#3f9a4d"),r(t,e,-72,34,144,8,-.03,"#5a414b"),a(t,e,new Mn({vertexColors:!0})),this.liquid=a(n,s,new Mn({vertexColors:!0}));for(let o of[0,1]){let l=new ve(new Oi(8.4,8.8,40),new Mn({color:je[o]}));l.rotation.x=-Math.PI/2,l.position.set(o?43:-43,.03,0),l.scale.y=.8,this.scene.add(l)}}decor(){let t=r=>r.map(a=>a[0]==="s"?["q",...a.slice(1)]:a),e=new Map,n={},s=(r,a,o,l,c)=>{let h=r+"|"+Math.floor((a+50)/20)+"|"+Math.floor((o+34)/17),f=e.get(h);f||e.set(h,f=[]),f.push([a,o,l,c])};for(let[r,a,o]of[["tree",hi.tree,2],["mush",hi.mush,1],["rock",hi.rock,2],["basalt",hi.basalt,2],["crystal",hi.crystal,2],["wall",hi.wall,1],["brick",hi.brick,1],["bush",hi.bush,1],["dry",hi.dry,1]])for(let l=0;l<o;l++)n[r+l]=kl(t(a(l?.8:.2)),r==="wall"||r==="brick"?.035:.055);for(let r=0;r<54;r++)for(let a=0;a<50;a++){let o=Ke[r*50+a];if(o!==1&&o!==2)continue;let l=-50+a*2+1,c=-34+r*2+1,h=fs(a,r),f=h>.5?1:0,u=Math.floor(h*40)*.7;if(o===2){s(c>9&&r<34?"dry0":"bush0",l,c,.96,0);continue}r>=34?s("brick0",l,c,1,0):Math.abs(l)>38&&Math.abs(c)<11?s("wall0",l,c,1,0):c<-9?h>.86?s("mush0",l,c,.95,u):h<.12?s("rock"+f,l,c,.95,u):s("tree"+f,l,c,.95+h*.15,u):c>9?h>.75?s("crystal"+f,l,c,.95,u):s("basalt"+f,l,c,1+h*.1,u):s("rock"+f,l,c,.95,u)}for(let r=-4;r<38;r++)for(let a=-6;a<56;a++){if(r>=0&&r<34&&a>=0&&a<50)continue;let o=-50+a*2+1,l=-34+r*2+1,c=fs(a+60,r+60);c<.35||(Math.abs(l)<10?s("rock"+(c>.7?1:0),o,l,1,c*6):l<0?s("tree"+(c>.7?1:0),o,l,1.05,c*6):s("basalt"+(c>.7?1:0),o,l,1.05,c*6))}for(let[r,a]of e){let o=new ks(n[r.split("|")[0]],this.mat,a.length);a.forEach(([l,c,h,f],u)=>o.setMatrixAt(u,Id.compose(Pd.set(l,0,c),zh.setFromAxisAngle(Dd,f),Ld.setScalar(h)))),o.computeBoundingSphere(),o.matrixAutoUpdate=!1,this.scene.add(o)}}pools(){let t=(r,a,o,l=0)=>{let c=new ks(r,a,o);return c.frustumCulled=!1,c.count=0,c.renderOrder=l,c.instanceMatrix.setUsage(lh),c.setColorAt(0,sr.set("#fff")),this.scene.add(c),c},e=r=>r.rotateX(-Math.PI/2),n=r=>new Mn(r);this.shadow=t(e(new zs(1,16)),n({color:"#1b1330",transparent:!0,opacity:.28,depthWrite:!1}),96,1),this.rings=t(e(new Oi(.86,1.08,24)),n({depthWrite:!1,transparent:!0,opacity:.95}),8,2),this.bar=t(new Fi(1,1),n({depthTest:!1,transparent:!0}),260,20),this.parts=t(new rs(.5,0),n({}),180),this.bullet=t(new Fn(.5,8,6),n({}),80),this.bulletIn=t(new Fn(.5,6,5),n({color:"#1b1330",side:Be}),80),this.P=[],this.domeG=new Fn(1,24,8,0,Math.PI*2,0,Math.PI/2),this.disc=e(new zs(1,36)),this.ringG=e(new Oi(.9,1,36)),this.rect=e(new Fi(1,1)).translate(.5,0,0);let s=new Vs;s.moveTo(0,-.5),s.lineTo(.86,-.5),s.lineTo(.86,-.5),s.lineTo(1,0),s.lineTo(.86,.5),s.lineTo(0,.5),this.arrow=e(new Gr(s)),this.aimM=new ve(this.arrow,n({color:"#fff",transparent:!0,opacity:.35,depthWrite:!1})),this.aimC=new ve(this.disc,this.aimM.material),this.aimM.renderOrder=this.aimC.renderOrder=3,this.aimM.visible=this.aimC.visible=!1,this.scene.add(this.aimM,this.aimC),this.num=[];for(let r=0;r<26;r++){let a=document.createElement("b");a.className="dmg",this.labels.append(a),this.num.push({e:a,t:0})}this.ni=0,this.names=[0,1,2,3].map(()=>{let r=document.createElement("div");return r.className="name",this.labels.append(r),r})}put(t,e,n,s,r,a,o,l,c){if(t.count>=t.instanceMatrix.count)return;let h=t.count++;t.setMatrixAt(h,Id.compose(Pd.set(e,n,s),l||T1,Ld.set(r,a,o))),c&&t.setColorAt(h,sr.set(c))}burst(t,e,n,s,r=8,a=4,o=.3){for(;r-- >0;){this.P.length>175&&this.P.shift();let l=Math.random()*6.3,c=a*(.4+Math.random()*.7);this.P.push({x:t,y:e,z:n,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:2+Math.random()*a,c:Array.isArray(s)?s[Math.random()*s.length|0]:s,s:o*(.6+Math.random()*.7),t:0,l:.35+Math.random()*.3})}}flat(t,e,n,s,r){this.fx.length>36&&this.kill(this.fx.shift());let a=new ve(t,new Mn({color:e,transparent:!0,opacity:n,depthWrite:!1}));a.renderOrder=3,a.position.y=.06,this.scene.add(a);let o={m:a,t:0,life:s,f:r,o:n};return r(o,0),this.fx.push(o),o}kill(t){this.scene.remove(t.m),t.keep||t.m.material.dispose()}number(t,e,n,s,r){let a=this.num[this.ni=(this.ni+1)%this.num.length];a.t=.7,a.x=t+(Math.random()-.5)*.8,a.y=e,a.z=n,a.e.textContent=s,a.e.className="dmg "+r}pos(t,e){return e<4?t.heroes[e]:t.units.get(e)}event(t,e,n){let[,s,r,a,o,l,c,h,f]=t,u=e.heroes[n];if(s==="s"){let d=Math.max(0,e.delay*.4);this.shots.set(r,{x:a,y:o,a:l,v:c,left:h,look:f,x0:a,t:0})}else if(s==="x"){let d=this.shots.get(r);if(d&&this.burst(a,1,o,Fl[d.look][0],l?12:4,l?5:3,l?.4:.22),l){let m=d?Fl[d.look][0]:"#fff";this.ringFx(a,o,l,m)}this.shots.delete(r)}else if(s==="d"){let d=this.pos(e,r);if(!d)return;this.time-(d.flash||0)>.16&&(d.flash=this.time+.07),(o===n||r===n||o>=0&&Math.hypot(d.x-this.look.x,d.y-this.look.z)<9&&a>200)&&this.number(d.x,2.2+(d.key?te[d.key].h*.35:.6),d.y,a,r===n?"bad":o===n?a>900?"big":"":"soft"),r===n&&a>d.mhp*.12&&(this.shake=.3)}else if(s==="h"){let d=this.pos(e,r);d&&a>30&&(this.number(d.x,2.6,d.y,"+"+a,"heal"),this.burst(d.x,1,d.y,"#7dff8a",5,2,.22))}else if(s==="k"){let d=a>=200?1:te[Vn[a]].rk;this.burst(o,1,l,a>=200?["#fff",je[this.teams?.[r]??0]]:["#fff","#d9c9ff","#b48cff"],10+d*8,4+d,.35+d*.12),(Vn[a]==="cheval"||Vn[a]==="coeur"||Vn[a]==="boss")&&(this.shake=.8,this.burst(o,2,l,["#ffb13b","#8a5228"],40,8,.6)),this.units?.delete(r)}else if(s==="g")l===n&&this.number(r,1.6,a,"+"+o,"gold"),this.burst(r,1,a,"#ffcb2e",6,3,.2);else if(s==="u"){let d=e.heroes[r];d&&(this.ringFx(d.x,d.y,2,"#ffe27a"),this.burst(d.x,1,d.y,["#ffe27a","#fff"],12,4,.25),r===n&&this.number(d.x,3.2,d.y,"Niveau "+a,"gold"))}else if(s==="c"){let d=e.heroes[r];d&&(this.ringFx(d.x,d.y,2.6,wi[Hn(a)]),this.burst(d.x,1,d.y,[wi[Hn(a)],"#fff"],22,5,.35))}else if(s==="v"){let d=e.heroes[r];d&&this.slash(d,a)}else if(s==="f"){for(let d=0;d<12;d++){let m=o+(Math.random()-.5)*.8,b=7+Math.random()*6;this.P.push({x:r+Math.cos(o)*.8,y:1,z:a+Math.sin(o)*.8,vx:Math.cos(m)*b,vz:Math.sin(m)*b,vy:.6,c:["#ffd23b","#ff8a1f","#ff4d1f"][d%3],s:.3+Math.random()*.4,t:0,l:l/13+.1,nog:1})}this.P.length>175&&this.P.splice(0,this.P.length-175)}else if(s==="l"){let d=t.slice(2);for(let m=0;m+3<d.length;m+=2)this.bolt(d[m],d[m+1],d[m+2],d[m+3])}else if(s==="a"){let d=[["#7dff6b",6],["#c9b28a",16],["#9fe4ff",20],["#fff3a8",16],["#ff7a1f",34],["#b48cff",8],["#ff2f4f",26],["#ff8a1f",14],["#5fe0c8",22]][r];this.ringFx(a,o,l,d[0]),this.burst(a,.5,o,[d[0],"#fff"],d[1],3+l,.3+(r===4?.25:0)),(r===1||r===4)&&Math.hypot(a-this.look.x,o-this.look.z)<14&&(this.shake=Math.max(this.shake,r===4?.7:.4))}else if(s==="o"){let d=e.heroes[r];d&&r!==n&&this.roll(d)}else if(s==="j")this.sword(r,a),this.burst(r,.5,a,["#fff3a8","#ffcb2e"],10,5,.3),this.shake=Math.max(this.shake,.35);else if(s==="w")this.warn(r,a,o,l,c,h,f,t[9]);else if(s==="r")for(let d=1;d<l;d+=1.3)this.burst(r+Math.cos(o)*d,.3,a+Math.sin(o)*d,["#7a4f2c","#58b04e"],3,3,.5)}ringFx(t,e,n,s){this.flat(this.ringG,s,.9,.4,(r,a)=>{r.m.position.set(t,.08,e);let o=n*(.3+.7*Math.sqrt(a));r.m.scale.set(o,1,o),r.m.material.opacity=1-a}),this.flat(this.disc,s,.4,.35,(r,a)=>{r.m.position.set(t,.06,e),r.m.scale.set(n,1,n),r.m.material.opacity=.4*(1-a)})}slash(t,e){let n=this.slashG||(this.slashG={}),s=e.toFixed(1),r=n[s]||(n[s]=new Oi(e*.45,e,14,1,-1.1,2.2).rotateX(-Math.PI/2));this.flat(r,"#ffffff",.7,.16,(a,o)=>{a.m.position.set(t.x,.8,t.y),a.m.rotation.y=-t.ang+(o-.5)*.5,a.m.material.opacity=.7*(1-o)})}bolt(t,e,n,s){let a=t,o=e;for(let l=1;l<=5;l++){let c=l/5,h=l<5?1:0,f=t+(n-t)*c+(Math.random()-.5)*h,u=e+(s-e)*c+(Math.random()-.5)*h,d=Math.hypot(f-a,u-o),m=Math.atan2(u-o,f-a),b=a,g=o;this.flat(this.rect,l%2?"#fff":"#8fe9ff",1,.25,(x,y)=>{x.m.position.set(b,1,g),x.m.rotation.y=-m,x.m.scale.set(d,1,.22*(1-y))}),a=f,o=u}this.burst(n,1,s,["#8fe9ff","#fff"],8,4,.25)}warn(t,e,n,s,r,a,o,l){let c=o===2?"#ff2f3f":je[o]||"#fff";if(t===0)this.flat(this.disc,c,.2,r,h=>{h.m.position.set(e,.05,n),h.m.scale.set(s,1,s)}),this.flat(this.disc,c,.35,r,(h,f)=>{h.m.position.set(e,.055,n),h.m.scale.set(s*f,1,s*f)}),this.flat(this.ringG,c,.9,r,h=>{h.m.position.set(e,.06,n),h.m.scale.set(s,1,s)});else for(let h of[0,1])this.flat(this.rect,c,h?.35:.2,r,(f,u)=>{f.m.position.set(e,.05+h*.005,n),f.m.rotation.y=-a,f.m.scale.set(s*(h?u:1),1,l*2)})}obj(t,e,n){let s=this.objs.get(t);if(s&&s.key===e&&s.team===n)return s;s&&this.scene.remove(s.g);let r=kh(e,n),a=new Kn;s={g:a,key:e,team:n,m:r,p:{},an:-1,swing:0,ph:Math.random()*6,a:void 0,mats:this.mat};for(let o in r.parts){let l=new ve(r.parts[o].geo,this.mat);l.position.set(...r.parts[o].p),s.p[o]=l,a.add(l)}return this.scene.add(a),this.objs.set(t,s),s}draw(t,e,n,s,r){let a=e.p,o=e.m;e.ph+=n*(s?11:2.6);let l=Math.sin(e.ph);e.a=e.a===void 0?t.ang:E1(e.a,t.ang,Math.min(1,n*16)),e.g.rotation.y=Math.PI/2-e.a,e.an!==t.an&&(e.an>=0&&(e.swing=1),e.an=t.an),e.swing=Math.max(0,e.swing-n*4.2);let c=e.swing>0?Math.sin((1-e.swing)*Math.PI):0,h=0,f=1;if(o.hop){let m=s?Math.abs(Math.sin(e.ph*.55)):0;h=m*.55,f=1+(s?(m-.5)*.22:l*.04)}else o.float?h=Math.sin(e.ph*.5)*.15+.1:(h=s?Math.abs(l)*.1:0,f=1+(s?0:l*.018));e.g.position.set(t.x,h,t.y);let u=e.k=(e.k||1)+((t.scale||1)-(e.k||1))*Math.min(1,n*8);if(e.g.scale.set(u*(2-f),u*f,u*(2-f)),a.body.rotation.x=s&&!o.float?.1:0,a.body.rotation.x+=c*.22,a.body.rotation.y=c*-.25,a.legL&&(o.parts.legL.wheel?s&&(a.legL.rotation.x+=n*4,a.legR.rotation.x+=n*4):(a.legL.rotation.x=s?l*.8:0,a.legR.rotation.x=s?-l*.8:0)),a.armL)if(o.parts.armL.gem)a.armL.rotation.y+=n*1.2,a.armL.position.y=2.3+Math.sin(e.ph*.8)*.15;else if(o.parts.armL.wing){let m=Math.sin(this.time*9)*.5;a.armL.rotation.z=-m,a.armR.rotation.z=m}else a.armL.rotation.x=s?-l*.6:l*.05,a.armR.rotation.x=(s?l*.5:0)-c*1.9,e.key!==0&&c&&(a.armL.rotation.x-=c*.7);let d=t.flash>this.time?this.white:t.fl&64?this.ghost:t.fl&1&&!(t.fl&4)?this.ice:t.fl&32?this.gold:this.mat;if(e.mats!==d){e.mats=d;for(let m in a)a[m].material=d}}healthBar(t,e,n,s,r,a,o){let l=this.cam.quaternion,c=s+.14;this.put(this.bar,t,e,n,c,.34,1,l,"#1b1330"),this.put(this.bar,t,e,n,s,.2,1,l,"#4a3b63"),r=Math.max(0,Math.min(1,r)),r>0&&this.put(this.bar,t-s*(1-r)/2,e,n,s*r,.2,1,l,a),o>=0&&(this.put(this.bar,t-c/2-.14,e,n,.36,.36,1,l,"#1b1330"),this.put(this.bar,t-c/2-.14,e,n,.24,.24,1,l,wi[o]))}frame(t,e,n,s,r){this.time+=s,this.teams=n.map(_=>_.team),this.pace.step(s)&&this.resize();let a=t.heroes[e];if(!a)return;let o=a;(a.fl&128||a.dead>0)&&t.step===4&&(o=t.heroes.find(_=>_.id!==e&&n[_.id].team===n[e].team&&!(_.fl&128))||a);let l=Math.hypot(this.look.x-o.x,this.look.z-o.y)>12,c=l?1:Math.min(1,s*9);this.look.x+=(o.x-this.look.x)*c,this.look.z+=(o.y-this.look.z)*c,this.shake=Math.max(0,this.shake-s*1.8);let h=this.shake*.35,f=this.dist;this.cam.position.set(this.look.x+(Math.random()-.5)*h,f*.83,this.look.z+f*.56+(Math.random()-.5)*h),this.cam.lookAt(this.look.x,0,this.look.z-.6),this.cam.updateMatrixWorld();for(let _ of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])_.count=0;let u=f*.34*Math.max(this.cam.aspect,1.2)+4,d=f*.42+4,m=_=>Math.abs(_.x-this.look.x)<u&&Math.abs(_.y-this.look.z)<d,b=this.seen||(this.seen=new Set);b.clear();let g=n[e].team,x=t.heroes.filter(_=>n[_.id].team===g&&!_.dead&&!(_.fl&128));t.heroes.forEach((_,M)=>{let C=n[M].team,A=this.names[M],p=C!==g,v=Ul(_.x,_.y);if(_.vis=!(_.dead>0||_.fl&128||_.hp<=0)&&!(p&&(_.fl&64||v)&&!x.some(k=>Math.hypot(k.x-_.x,k.y-_.y)<(_.fl&64?1.8:4))&&!(_.fireT>this.time)),_.lan!==_.an&&(_.lan=_.an,_.fireT=this.time+1),!_.vis||!m(_)){A.style.display="none";return}_.scale=_.fl&16?1.45:1,_.scale*=A1[_.cls]||1.08;let E=_.fl&4?"frog":_.cls,w=this.obj(M,E,C);b.add(M);let R=M===e?_.moving:Math.hypot(_.x-(_.ox??_.x),_.y-(_.oy??_.y))>s*1.2;_.ox=_.x,_.oy=_.y,this.draw(_,w,s,R),this.tumble(_,w),_.fl&2048&&(w.g.rotation.y=this.time*20,this.time-(_.spinT||0)>.16&&(_.spinT=this.time,this.ringFx(_.x,_.y,3.2,"#fff"))),_.fl&4096&&this.put(this.rings,_.x,.5,_.y,1.2,1,1.2,null,"#ff7a1f"),_.fl&8192&&(this.put(this.rings,_.x,.4,_.y,1.4,1,1.4,null,"#ffd23b"),Math.random()<s*25&&this.P.push({x:_.x+Math.random()-.5,y:.4,z:_.y+Math.random()-.5,vx:0,vz:0,vy:4,c:["#ffd23b","#ff8a1f"][Math.random()*2|0],s:.35,t:0,l:.45,nog:1})),_.air&&(w.g.position.y+=_.air),this.put(this.shadow,_.x,.02,_.y,.7*_.scale,1,.7*_.scale),this.put(this.rings,_.x,.035,_.y,.85*_.scale,1,.85*_.scale,null,je[C]),t.g[C][5]&&this.put(this.rings,_.x,.045,_.y,.62*_.scale,1,.62*_.scale,null,"#ffb21f"),M===e&&this.put(this.rings,_.x,.04,_.y,1.08*_.scale,1,1.08*_.scale,null,"#fff"),_.fl&8&&this.put(this.rings,_.x,.9,_.y,1.3,1,1.3,null,"#cfe4ff");let L=2.5*_.scale+.25;this.healthBar(_.x,L,_.y,1.9,_.hp/_.mhp,je[C]);let P=this.proj(_.x,L+.45,_.y);A.style.display="",A.style.transform=`translate(${P.x|0}px,${P.y|0}px) translate(-50%,-100%)`;let U=_.lvl+"|"+n[M].name;A._t!==U&&(A._t=U,A.innerHTML="<i></i><span></span>",A.firstChild.textContent=_.lvl,A.lastChild.textContent=n[M].name,A.style.setProperty("--c",M===e?"#fff":C?"#ff9a9a":"#9fcaff"))});for(let _ of t.units.values()){if(!m(_))continue;let M=te[_.key];if(_.key==="spectre"&&!(_.hp<_.mhp)&&!x.some(A=>Math.hypot(A.x-_.x,A.y-_.y)<5.5))continue;let C=this.obj(_.id,_.fl&4?"frog":_.key,_.team);b.add(_.id),_.scale=Math.min(1,(this.time-(_.t0??(_.t0=this.time)))*4+.1),this.draw(_,C,s,!!(_.fl&512)),this.put(this.shadow,_.x,.02,_.y,_.team===2||!M.pet?M.r*1.1:M.r,1,M.r*1.1),(M.pet||M.army)&&this.put(this.shadow,_.x,.025,_.y,0,0,0),(_.hp<_.mhp||M.rk>0||_.key==="coeur"||_.key==="cheval")&&this.healthBar(_.x,M.h+.7+(_.key==="coeur"?.6:0),_.y,_.key==="boss"?5:_.key==="coeur"?3.6:M.rk===3||_.key==="cheval"?3:M.rk===2?2.2:1.4,_.hp/_.mhp,_.team===2?"#ffc93b":je[_.team],_.team===2?M.rk:-1)}for(let[_,M]of this.objs)b.has(_)||(this.scene.remove(M.g),this.objs.delete(_));let y=new Set;for(let[_,M,C,A,p,v]of t.zones){y.add(_);let E=this.zo.get(_);if(!E){let w=M===3;E=new ve(w?this.domeG:this.disc,new Mn({color:je[v],transparent:!0,opacity:w?.26:.3,depthWrite:!1})),E.position.set(C,.05,A),E.scale.set(p,w?p*.8:1,p),w&&this.ringFx(C,A,p,"#fff3a8"),E.renderOrder=2,this.zo.set(_,E),this.scene.add(E)}if(M===4){if(Math.random()<s*45){let w=Math.random()*6.3,R=Math.sqrt(Math.random())*p;this.P.push({x:C+Math.cos(w)*R,y:.2,z:A+Math.sin(w)*R,vx:0,vz:0,vy:3.5,c:["#ffd23b","#ff8a1f","#ff4d1f"][Math.random()*3|0],s:.4,t:0,l:.45,nog:1})}}else if(M!==3&&Math.random()<s*40){let w=Math.random()*6.3,R=Math.sqrt(Math.random())*p;this.P.push({x:C+Math.cos(w)*R,y:4.5,z:A+Math.sin(w)*R,vx:0,vz:0,vy:-14,c:"#fff0c9",s:.16,t:0,l:.32,nog:1,tall:6})}}for(let[_,M]of this.zo)y.has(_)||(this.scene.remove(M),M.material.dispose(),this.zo.delete(_));for(let[_,M]of this.shots){let C=M.v*s;if(M.x+=Math.cos(M.a)*C,M.y+=Math.sin(M.a)*C,M.left-=C,M.left<-1){this.shots.delete(_);continue}let A=Fl[M.look],p=A[1]*1.7;zh.setFromAxisAngle(Dd,-M.a);let v=zh.clone();this.put(this.bulletIn,M.x,1,M.y,p*A[2]+.12,p+.12,p+.12,v),this.put(this.bullet,M.x,1,M.y,p*A[2],p,p,v,A[0]),M.look===1&&Math.random()<.5&&this.P.push({x:M.x,y:1,z:M.y,vx:0,vz:0,vy:1,c:"#ffd23b",s:.4,t:0,l:.25,nog:1})}this.P=this.P.filter(_=>{if(_.t+=s,_.t>_.l)return!1;_.nog||(_.vy-=14*s),_.x+=_.vx*s,_.y=Math.max(.1,_.y+_.vy*s),_.z+=_.vz*s;let M=_.s*(1-_.t/_.l*.9);return this.put(this.parts,_.x,_.y,_.z,M,M*(_.tall||1),M,null,_.c),!0}),this.fx=this.fx.filter(_=>(_.t+=s,_.t>=_.life?(this.kill(_),!1):(_.f(_,_.t/_.life),!0)));for(let _ of this.num)if(_.t>0){_.t-=s;let M=this.proj(_.x,_.y+(.7-_.t)*1.8,_.z);_.e.style.transform=`translate(${M.x|0}px,${M.y|0}px) translate(-50%,-50%) scale(${Math.min(1,(.7-_.t)*9)})`,_.e.style.opacity=_.t<.2?_.t*5:1,_.t<=0&&(_.e.style.opacity=0)}this.aimM.visible=this.aimC.visible=!1,r&&(r.r&&(this.aimC.visible=!0,this.aimC.position.set(r.x,.07,r.y),this.aimC.scale.set(r.r,1,r.r)),r.len&&(this.aimM.visible=!0,this.aimM.position.set(a.x,.07,a.y),this.aimM.rotation.y=-r.a,this.aimM.scale.set(r.len,1,r.w))),this.liquid.material.color.setScalar(.92+Math.sin(this.time*1.6)*.08);for(let _ of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0);this.r.render(this.scene,this.cam)}proj(t,e,n){let s=this._v||(this._v=new F);return s.set(t,e,n).project(this.cam),{x:(s.x*.5+.5)*this.w,y:(-s.y*.5+.5)*this.h}}clear(){for(let t of this.objs.values())this.scene.remove(t.g);this.objs.clear(),this.shots.clear(),this.fx.forEach(t=>this.kill(t)),this.fx=[],this.P=[];for(let t of[...this.zo.values()])this.scene.remove(t);this.zo.clear()}sword(t,e){let n=new ve(this.swordG||(this.swordG=kl([["b","#fff3a8",0,1.6,0,.34,2.6,.12],["p","#fff3a8",0,.2,0,.34,.5,.12,3.14],["b","#ffcb2e",0,3,0,1.1,.2,.2],["c","#9a5b2c",0,3.4,0,.16,.7,.16]],.06)),this.mat);this.scene.add(n);let s={m:n,t:0,life:.6,keep:1,f:(r,a)=>{n.position.set(t,Math.max(0,6-a*30)-(a>.75?(a-.75)*12:0),e)}};s.f(s,0),this.fx.push(s)}roll(t){t.rollT=this.time,this.burst(t.x,.2,t.y,["#fff","#d9d2ea"],7,3,.25)}tumble(t,e){let n=(this.time-(t.rollT??-9))/(Sn.t+.06),s=n<1?n*Math.PI*2:0,r=.85*t.scale;if(e.g.rotation.order="YXZ",e.g.rotation.x=s,!s)return;let a=e.g.rotation.y,o=Math.sin(s)*r;e.g.position.y+=r*(1-Math.cos(s)),e.g.position.x-=Math.sin(a)*o,e.g.position.z-=Math.cos(a)*o}portraits(t,e){let s=this.r,r=new Bs,a=new Ve(30,1,.1,20),o=[],l=document.createElement("canvas"),c=l.getContext("2d");l.width=l.height=224,r.add(new Xs("#fff","#8a7fb0",2.6));let h=new qs("#fff",2);h.position.set(-2,4,5),r.add(h),a.position.set(0,1.9,4.6),a.lookAt(0,1.12,0),s.setPixelRatio(1),s.setSize(224,224,!1);for(let f=0;f<t;f++){let u=new Kn,d=kh(f,e);for(let m in d.parts){let b=new ve(d.parts[m].geo,this.mat);b.position.set(...d.parts[m].p),u.add(b)}u.rotation.y=.35,u.scale.setScalar(.95),r.add(u),r.background=new zt(wi[Hn(f)]),s.render(r,a),c.drawImage(s.domElement,0,0,224,224),o.push(l.toDataURL("image/jpeg",.85)),r.remove(u)}return this.resize(),o}};var ua=class{constructor(){this.heroes=[],this.units=new Map,this.p=[0,0,0,-1],this.g=[[0,0,0,0,0,0],[0,0,0,0,0,0]],this.zones=[],this.t=-1,this.lastEv=0,this.off=null,this.delay=.12,this.events=[],this.at=0}get stage(){return this.p[0]}get step(){return this.p[1]}apply(t,e){if(t.t<=this.t)return!1;let n=t.t-this.t;this.t=t.t,this.at=e;let s=t.t-e;this.off=this.off===null||Math.abs(s-this.off)>1?s:s>this.off?this.off+(s-this.off)*.3:this.off+(s-this.off)*.03,this.p=t.p,this.left=t.p[2],this.g=t.g,this.zones=t.z,t.h.forEach((a,o)=>{var P;let l=(P=this.heroes)[o]||(P[o]={id:o,q:[]}),[c,h,f,u,d,m,b,g,x,y,_,M,C,A,p,v,E,w,R,L]=a;l.tp!==void 0&&l.tp!==A&&(l.q=[]),Object.assign(l,{cls:c,lvl:h,xp:f,hp:u,mhp:d,an:x,cdS:y/10,sup:_,fl:M,dead:C/10,tp:A,k:p,d:v,dmgOut:E,gold:w,has:R,purse:L,tx:m/50,ty:b/50}),this.sample(l,t.t,m/50,b/50,g/50,n)});for(let a of t.x)this.units.delete(a);let r=t.F?new Set:null;for(let a of t.u){let[o,l,c,h,f,u,d,m,b,g,x]=a;r?.add(o);let y=this.units.get(o);y||this.units.set(o,y={id:o,q:[],born:e}),Object.assign(y,{kind:l,key:Vn[l],team:c,hp:u,mhp:d,an:b,fl:g,own:x}),this.sample(y,t.t,h/20,f/20,m/20,n)}if(r)for(let a of this.units.keys())r.has(a)||this.units.delete(a);for(let a of t.v)a[0]>this.lastEv&&(this.lastEv=a[0],this.events.push(a));return!0}sample(t,e,n,s,r,a){let o=t.q,l=o[o.length-1];for(l&&Math.hypot(l.x-n,l.y-s)>6?o.length=0:l&&e-l.t>a*1.6&&o.push({t:e-a,x:l.x,y:l.y,a:l.a}),o.push({t:e,x:n,y:s,a:r});o.length>8;)o.shift();t.x===void 0&&(t.x=n,t.y=s,t.ang=r)}update(t){let e=t+(this.off||0)-this.delay,n=s=>{let r=s.q;if(!r.length)return;let a=r.length-1;for(;a>0&&r[a].t>e;)a--;let o=r[a],l=r[a+1]||o,c=l===o?0:Math.max(0,Math.min(1,(e-o.t)/(l.t-o.t)));s.x=o.x+(l.x-o.x)*c,s.y=o.y+(l.y-o.y)*c;let h=l.a-o.a;h=Math.atan2(Math.sin(h),Math.cos(h)),s.ang=o.a+h*c};for(let s of this.heroes)n(s);for(let s of this.units.values())n(s);this.step!==7&&(this.left=Math.max(0,this.p[2]-(t-this.at)))}};var be=Math.random,Qt=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y),Nd=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gl=i=>i[be()*i.length|0],fa={x:0,y:0},Hl=i=>({x:i?zn-5:5-zn,y:0}),Fd=[[],[]];for(let i=1;i<34;i++)for(let t=6;t<44;t++){let e=-50+t*2+1,n=-34+i*2+1,s=yd(n);s<0||Ke[i*50+t]||Fd[s].push({x:e,y:n})}var Me=i=>i.cls!==void 0,da=class i{constructor(t){this.t=0,this.units=new Map,this.next=10,this.evs=[],this.evId=1,this.shots=[],this.zones=[],this.later=[],this.stage=0,this.step=ot.COUNT,this.left=oa.COUNT,this.winner=-1,this.spawnT=0,this.bossCame=!1,this.teams=[0,1].map(()=>({up:[0,0,0,0],wins:0,boss:0})),this.sent=new Map,this.gone=[];let e=[0,0];this.heroes=t.map((n,s)=>{let r=e[n.team]++,a={id:s,pid:n.pid,team:n.team,slot:r,cls:0,has:1,lvl:1,xp:0,x:Hl(n.team).x,y:r?2:-2,ang:n.team?Math.PI:0,an:0,sup:0,cdA:0,cdS:0,cdR:0,roll:0,stun:0,slow:0,frog:0,guard:0,titan:0,invul:0,hid:0,dead:0,out:0,tp:1,k:0,d:0,dmgOut:0,gold:0,goldOut:0,regen:0,seen:-9,inp:null,casts:new Set,br:{t:be(),goal:null,str:1},mx:0,my:0,r:.6};return a.mhp=a.hp=this.hpMax(a),a.r=Jt[a.cls].r,this.units.set(s,a),a}),this.hearts=[0,1].map(n=>this.mk("coeur",n,n?zn:-zn,0,{id:4+n}));for(let n of[0,1])for(let s=0;s<4;s++)for(let r=0;r<wn[0].q[s];r++)this.spawnWild(n,s)}mk(t,e,n,s,r={}){let a=te[t],o={id:r.id??this.next++,key:t,team:e,x:n,y:s,r:a.r,ang:e===1?Math.PI:0,an:0,mhp:Math.round(a.hp*(r.mh||1)),mul:r.md||1,cd:be(),sp:3+be()*3,stun:0,slow:0,frog:0,wind:0,think:be()*.3,tgt:null,hx:n,hy:s,own:r.own??-1,life:a.life||0,wx:n,wy:s,hurt:-9,mx:0,my:0,side:n<0?-1:1};return o.hp=o.mhp,this.units.set(o.id,o),o}spawnWild(t,e){let n=Vn.filter(l=>te[l].b===t&&te[l].rk===e&&!te[l].extra),s=Gl(n),r=0,a=0;for(let l of this.units.values())l.key&&te[l.key].b===t&&te[l.key].rk===e&&(l.side<0?r++:a++);let o=r===a?be()<.5?-1:1:r<a?-1:1;for(let l=0;l<40;l++){let c=Gl(Fd[t]),h=Math.abs(c.y);if(!(e<3&&c.x*o<0)&&!(e===0?h>28:e===3?Math.abs(c.x)>14||h<20:h<15+e*3)&&!this.heroes.some(f=>!f.dead&&Qt(f,c)<10))return this.mk(s,2,c.x,c.y)}}ev(...t){this.evs.push([this.evId++,...t])}say(...t){this.ev("m",...t)}hpMax(t){return Math.round(Jt[t.cls].hp*(1+.05*(t.lvl-1))*(1+.08*(this.teams?.[t.team].up[1]||0)))}mult(t){return(1+.05*(t.lvl-1))*(1+.08*this.teams[t.team].up[0])*(t.titan>0?1.5:1)*(t.rage>0?1.3:1)}refresh(t){let e=t.hp/t.mhp;t.mhp=this.hpMax(t),t.hp=Math.round(t.mhp*e),t.r=Jt[t.cls].r}get frozen(){return this.step>=ot.INTRO&&this.step<=ot.RESULT}get playing(){return this.step===ot.FARM||this.step===ot.FIGHT||this.step===ot.ASSAULT}hittable(t){return t.hp<=0?!1:Me(t)?!t.dead&&!t.out&&t.invul<=0&&!(t.roll>0):!this.frozen||t.own>=0}foe(t,e){return t.team!==e.team&&this.hittable(e)}hidden(t,e){return Me(t)&&(t.hid>0||Ul(t.x,t.y))&&Qt(t,e)>(t.hid>0?1.8:4)&&this.t-(t.lastFire||-9)>1}hurt(t,e,n){if(!this.hittable(t)||e<=0)return 0;if(t.guard>0&&(e*=.5),n&&this.teams[n.team]?.boss>0&&(e*=1+li.bonus),t.key==="coeur"){let a=n&&n.own<0&&!Me(n);e*=a?1:.55}e=Math.max(1,Math.round(e));let s=Math.min(e,t.hp);t.hp-=e,t.hurt=this.t;let r=n?Me(n)?n:n.own>=0?this.heroes[n.own]:null:null;return r&&t.team===2&&((t.by||(t.by={}))[r.id]=this.t),r&&(r.dmgOut+=s,r.sup=Math.min(100,r.sup+e/(Jt[r.cls].atk.dmg*this.mult(r))*(Me(n)?5:1.6)),t.team===2&&(!t.tgt||be()<.15)&&(t.tgt=n)),this.ev("d",t.id,e,r?r.id:-1),t.hp<=0&&(t.phx>0?this.rebirth(t):this.die(t,n,r)),s}rebirth(t){let e=Jt[t.cls].u;t.phx=0,t.hp=Math.round(t.mhp*e.back),t.invul=1,t.stun=t.slow=t.pois=0,this.ev("h",t.id,t.hp),this.ev("a",4,+t.x.toFixed(1),+t.y.toFixed(1),e.r),this.area(t,t.x,t.y,e.r,e.dmg*this.mult(t))}heal(t,e){t.hp<=0||t.dead||(e=Math.min(Math.round(e),t.mhp-t.hp),e>0&&(t.hp+=e,this.ev("h",t.id,e)))}area(t,e,n,s,r,a={}){for(let o of[...this.units.values()])this.foe(t,o)&&Math.hypot(o.x-e,o.y-n)<s+o.r*.7&&(this.hurt(o,r,t),a.stun&&this.stun(o,a.stun,a.frog),a.slow&&(o.slow=Math.max(o.slow||0,a.slow)))}stun(t,e,n){t.key==="coeur"||t.key==="cheval"||t.guard>0||t.titan>0||(t.key&&te[t.key].rk===3&&(e*=.4),t.stun=Math.max(t.stun,e),t.wind=0,t.act=null,n&&(t.frog=e))}die(t,e,n){if(t.hp=0,this.ev("k",t.id,Me(t)?200+t.cls:te[t.key].i,+t.x.toFixed(1),+t.y.toFixed(1),n?n.id:-1),Me(t)){t.d++;for(let r of[...this.units.values()])r.own===t.id&&this.drop(r);n&&(n.k++,this.gain(n,bd)),this.step===ot.FIGHT?t.out=1:t.dead=wn[this.stage].respawn;return}if(this.drop(t),t.key==="boss"){if(!n)return;this.teams[n.team].boss=li.time,this.say("bossDead",n.team);return}if(t.key==="coeur")return this.winner=1-t.team,this.go(ot.END);let s=te[t.key];if(s.split)for(let r of[-1,1]){let a=this.mk(s.split,2,t.x+r,t.y);a.tgt=t.tgt}if(n&&t.team===2){if(!s.extra||s.rk){let a=this.heroes.filter(l=>l===n||l.team===n.team&&this.t-(t.by?.[l.id]??-9)<6),o=Math.round(Md[s.rk]/a.length);for(let l of a)l.gold+=o,l.goldOut+=o,this.ev("g",+t.x.toFixed(1),+t.y.toFixed(1),o,l.id)}let r=s.extra?6:Fh[s.rk];this.gain(n,r);for(let a of this.heroes)a!==n&&a.team===n.team&&!a.dead&&Qt(a,t)<14&&this.gain(a,r*.8)}else n&&te[t.key].army&&this.gain(n,t.key==="cheval"?150:30)}drop(t){this.units.delete(t.id),this.gone.push([t.id,this.t])}gain(t,e){if(!(t.lvl>=15)){for(t.xp+=e;t.lvl<15&&t.xp>=aa(t.lvl);)t.xp-=aa(t.lvl),t.lvl++,this.refresh(t),t.dead||(t.hp=Math.min(t.mhp,t.hp+t.mhp*.25|0)),this.ev("u",t.id,t.lvl);t.lvl>=15&&(t.xp=0)}}go(t){this.step=t,this.left=oa[R1[t]]||0,this.shots=[],this.later=[];let e=wn[this.stage],n=()=>{for(let s of[...this.units.values()])s.own>=0&&this.drop(s);this.zones=[]};if(t===ot.FARM&&this.say("farm",this.stage),t===ot.PREP){n();for(let s of[...this.units.values()])s.key&&te[s.key].army&&s.team<2&&s.key!=="coeur"&&this.drop(s);for(let s of this.heroes)this.home(s);this.say("prep",this.stage)}if(t===ot.INTRO){n();for(let s of this.heroes)s.dead=s.out=0,s.cdS=s.cdA=s.stun=s.slow=s.frog=s.phx=0,s.hp=s.mhp,this.warp(s,us.x+(s.team?12:-12),us.y+(s.slot?3:-3)),s.ang=s.team?Math.PI:0;this.winner=-1,this.say("battle",this.stage)}t===ot.FIGHT&&this.say("fight"),t===ot.RESULT&&(this.winner>=0&&this.teams[this.winner].wins++,this.say("won",this.winner)),t===ot.ASSAULT&&(this.say("assault"),this.waveT=0),t===ot.END&&this.say("end",this.winner)}home(t){t.dead=t.out=0,t.stun=t.slow=t.frog=t.hid=t.phx=0,t.hp=t.mhp;let e=Hl(t.team);this.warp(t,e.x,t.slot?2.5:-2.5)}warp(t,e,n){t.x=e,t.y=n,t.tp=(t.tp+1)%1e3,t.dash=null,t.past=[],t.br.goal=null,t.inp&&(t.inp.fire=0)}army(t,e,n=4){let s=t?1:-1;this.mk("cheval",t,s*36,0,{mh:e,md:e});for(let r=0;r<n;r++)this.mk("soldat",t,s*(34-(r>>1)*1.6),r%2?2.2:-2.2,{mh:e,md:e});this.say("horse",t)}phases(t){if(this.step!==ot.END){if(this.left-=t,this.step===ot.COUNT&&this.left<=0)this.go(ot.FARM);else if(this.step===ot.FARM&&this.left<=0)this.go(ot.PREP);else if(this.step===ot.PREP&&this.left<=0)this.go(ot.INTRO);else if(this.step===ot.INTRO&&this.left<=0)this.go(ot.FIGHT);else if(this.step===ot.FIGHT){let e=[0,0],n=[0,0];for(let s of this.heroes)s.out||(e[s.team]++,n[s.team]+=s.hp/s.mhp);(!e[0]||!e[1]||this.left<=0)&&(this.winner=!e[0]&&!e[1]?-1:e[0]?e[1]?Math.abs(n[0]-n[1])<.02?-1:n[0]>n[1]?0:1:0:1,this.go(ot.RESULT))}else if(this.step===ot.RESULT&&this.left<=0){let e=this.winner,n=wn[this.stage].horse;this.winner=-1;for(let s of this.heroes)this.home(s);this.stage<wn.length-1?(this.stage++,this.cull(),this.go(ot.FARM)):this.go(ot.ASSAULT),e>=0&&this.army(e,n)}else if(this.step===ot.ASSAULT){if((this.waveT-=t)<=0){this.waveT=20;for(let e of[0,1])for(let n=0;n<3;n++)this.mk("soldat",e,(e?1:-1)*36,(n-1)*2,{mh:1.8,md:1.8})}if(this.left<=0){let e=this.hearts.map(s=>s.hp/s.mhp),n=this.teams.map(s=>s.wins);this.winner=Math.abs(e[0]-e[1])>.001?e[0]>e[1]?0:1:n[0]!==n[1]?n[0]>n[1]?0:1:-1,this.go(ot.END)}}}}cull(){}wildSpawn(t){if(!this.bossCame&&this.step===ot.FARM&&this.stage>=li.stage&&this.left<oa.FARM-li.after&&(this.bossCame=!0,this.mk("boss",2,0,0),this.say("boss")),this.step!==ot.FARM||(this.spawnT-=t)>0)return;this.spawnT=1.1;let e=[[0,0,0,0],[0,0,0,0]];for(let n of this.units.values())n.team===2&&n.key&&!te[n.key].extra&&e[te[n.key].b][te[n.key].rk]++;for(let n of[0,1]){let s=-1,r=0;wn[this.stage].q.forEach((a,o)=>{a&&1-e[n][o]/a>r&&(r=1-e[n][o]/a,s=o)}),s>=0&&this.spawnWild(n,s)}}atHome(t){return this.step===ot.PREP||this.step!==ot.END&&!this.frozen&&!t.dead&&Math.abs(t.x-(t.team?1:-1)*zn)<10&&Math.abs(t.y)<8}buy(t,e){let n=this.teams[t.team],s=nr[e]?.cost[n.up[e]];if(!s||t.gold<s||!this.atHome(t)||e===3&&this.step!==ot.FARM&&this.step!==ot.ASSAULT)return!1;if(t.gold-=s,n.up[e]++,this.ev("b",t.id,e,n.up[e]),e===1)for(let r of this.heroes)r.team===t.team&&this.refresh(r);if(e===2){let r=this.hearts[t.team];r.mhp=Math.round(te.coeur.hp*(1+.15*n.up[2])),r.hp=Math.min(r.mhp,r.hp+r.mhp*.35|0)}return e===3&&this.army(t.team,wn[this.stage].horse*.8,2),!0}become(t,e){let n=Jt[e],s=!(t.has>>e&1);if(!n||e===t.cls||!this.atHome(t)||s&&t.gold<n.cost)return!1;s&&(t.gold-=n.cost,t.has|=1<<e),t.cls=e,t.whirl=t.rage=t.titan=t.hid=t.phx=0;for(let r of[...this.units.values()])r.own===t.id&&r.key&&this.drop(r);return this.refresh(t),this.ev("c",t.id,e,s?1:0),!0}aim(t,e,n,s){if(n||s)return{a:Math.atan2(s,n),d:Math.min(1,Math.hypot(n,s))*e};let r=null,a=e+1.2;for(let o of this.units.values())if(this.foe(t,o)&&!this.hidden(o,t)){let l=Qt(t,o)-o.r-(Me(o)?1:0);l<a&&er(t.x,t.y,o.x,o.y)&&(a=l,r=o)}return r?{a:Math.atan2(r.y-t.y,r.x-t.x),d:Math.min(e,Qt(t,r)),u:r}:{a:t.ang,d:e*.7}}attack(t,e,n){if(t.cdA>0||t.stun>0||t.dash||t.whirl>0)return;let s=Jt[t.cls].atk,r=this.aim(t,s.range,e,n),a=this.mult(t);if(t.cdA=s.cd*(t.rage>0?.75:1),t.ang=r.a,t.an=(t.an+1)%100,t.lastFire=this.t,t.fireAng=r.a,t.hid>0&&(a*=Jt[t.cls].u.mul||1,t.hid=0),s.k==="melee"){s.fire?this.ev("f",+t.x.toFixed(1),+t.y.toFixed(1),+r.a.toFixed(2),s.range):this.ev("v",t.id,s.range*(t.titan>0?1.25:1));let o=s.range*(t.titan>0?1.25:1);for(let l of[...this.units.values()])if(this.foe(t,l)&&Qt(t,l)<o+l.r&&(Qt(t,l)<l.r+.8||Math.abs(Nd(Math.atan2(l.y-t.y,l.x-t.x)-r.a))<s.arc)){let c=this.hurt(l,s.dmg*a,t);s.steal&&this.heal(t,c*s.steal)}}else this.shoot(t,s,r.a,s.dmg*a)}shoot(t,e,n,s){let r=e.count||1;for(let a=0;a<r;a++){let o=n+(a-(r-1)/2)*(e.fan||0),l={id:this.next++,x:t.x+Math.cos(o)*t.r,y:t.y+Math.sin(o)*t.r,dx:Math.cos(o),dy:Math.sin(o),v:e.v,left:e.range+(Me(t)?0:2),dmg:s,splash:e.splash||0,src:t,team:t.team,pierce:e.pierce,stun:e.stun||0,r:e.r>.4&&Me(t)?e.r:.32,look:e.look,slow:e.slow||0,poison:e.poison?e.poison*t.mul:0,hit:new Set};this.shots.push(l),this.ev("s",l.id,+l.x.toFixed(1),+l.y.toFixed(1),+o.toFixed(3),l.v,l.left,l.look)}}cast(t,e,n=0,s=0){let r=e===1?Jt[t.cls].s:Jt[t.cls].u;if(t.stun>0||t.dead||t.out||t.dash||(e===1?t.cdS>0:t.sup<100))return!1;e===1?t.cdS=r.cd:t.sup=0;let a=this.aim(t,r.range||r.dist||8,n,s),o=this.mult(t),l=t.x+Math.cos(a.a)*a.d,c=t.y+Math.sin(a.a)*a.d;t.ang=t.fireAng=a.a,t.an=(t.an+1)%100,t.lastFire=r.k==="stealth"?-9:this.t,this.ev("p",t.id,e,+a.a.toFixed(2));let h=(f,u,d,m)=>this.ev("a",f,+u.toFixed(1),+d.toFixed(1),m);switch(r.k){case"shot":this.shoot(t,r,a.a,r.dmg*o);break;case"dash":t.dash={a:a.a,v:22,t:r.dist/22,dmg:r.dmg*o,stun:r.stun,steal:r.steal,hit:new Set};break;case"jump":{t.dash={a:a.a,v:a.d/.5,t:.5,jump:1},t.invul=Math.max(t.invul,.5),this.later.push({t:.5,f:()=>{if(t.hp<=0)return;let f=this.free(l,c);t.inp||(t.x=f.x,t.y=f.y),h(1,l,c,r.r),this.area(t,l,c,r.r,r.dmg*o,r),r.burn&&this.zones.push({id:this.next++,look:4,x:l,y:c,r:r.r,t:r.burn,dps:r.dps*o,src:t,tick:.5})}});break}case"guard":t.guard=r.t,this.heal(t,t.mhp*r.heal);break;case"titan":t.titan=r.t,this.heal(t,t.mhp*r.heal);break;case"rebirth":t.phx=r.t,this.heal(t,t.mhp*r.heal),h(4,t.x,t.y,2.5);break;case"rewind":{let f=t.past?.[0]||{x:t.x,y:t.y,hp:t.hp},u=()=>{h(8,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*o,{slow:1.5})};u(),this.warp(t,f.x,f.y),t.invul=Math.max(t.invul,.4),this.heal(t,f.hp-t.hp),u();break}case"rage":t.rage=r.t,this.heal(t,t.mhp*r.heal);break;case"whirl":t.whirl=r.t,t.whT=0;break;case"drain":{h(6,t.x,t.y,r.r);let f=0;for(let u of[...this.units.values()])this.foe(t,u)&&Qt(u,t)<r.r+u.r*.7&&(this.hurt(u,r.dmg*o,t),f++);this.heal(t,t.mhp*Math.min(.6,f*r.heal));break}case"dome":this.zones.push({id:this.next++,look:3,x:t.x,y:t.y,r:r.r,t:r.t,dps:r.dps*o,src:t,tick:0,ally:1}),h(3,t.x,t.y,r.r);break;case"barrage":for(let f=0;f<r.bombs;f++){let u=be()*6.28,d=f?Math.sqrt(be())*(r.r-1):0,m=l+Math.cos(u)*d,b=c+Math.sin(u)*d,g=r.wait+f*.13;this.ev("w",0,+m.toFixed(1),+b.toFixed(1),r.rad,+g.toFixed(2),0,t.team),this.later.push({t:g,f:()=>{h(7,m,b,r.rad),this.area(t,m,b,r.rad,r.dmg*o,r)}})}break;case"judge":for(let f of[...this.units.values()].filter(u=>this.foe(t,u)&&u.key!=="coeur"&&Qt(u,t)<r.r).sort((u,d)=>Me(d)-Me(u)||d.hp-u.hp).slice(0,r.max)){let u=f.x,d=f.y;this.ev("w",0,+u.toFixed(1),+d.toFixed(1),1.6,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{this.ev("j",+u.toFixed(1),+d.toFixed(1)),this.units.has(f.id)&&this.foe(t,f)&&Math.hypot(f.x-u,f.y-d)<1.7+f.r&&this.hurt(f,r.dmg*o,t)}})}break;case"stealth":t.hid=r.t;for(let f of this.units.values())f.tgt===t&&(f.tgt=null);h(5,t.x,t.y,1.5);break;case"nova":h(r.look??2,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*o,r);break;case"taunt":h(1,t.x,t.y,r.r),t.guard=Math.max(t.guard,r.t),this.area(t,t.x,t.y,r.r,r.dmg*o,r);for(let f of this.units.values())!Me(f)&&this.foe(t,f)&&Qt(f,t)<r.r+3&&(f.tgt=t);break;case"wall":h(3,t.x,t.y,r.r);for(let f of this.heroes)f.team===t.team&&!f.dead&&!f.out&&Qt(f,t)<r.r&&(f.guard=Math.max(f.guard,r.t),this.heal(f,f.mhp*r.heal));break;case"zone":this.zones.push({id:this.next++,look:r.look,x:l,y:c,r:r.r,t:r.t,dps:r.dps*o,src:t,tick:0});break;case"meteor":this.ev("w",0,+l.toFixed(1),+c.toFixed(1),r.r,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{h(4,l,c,r.r),this.area(t,l,c,r.r,r.dmg*o,r)}});break;case"chain":{let f=t,u=[+t.x.toFixed(1),+t.y.toFixed(1)],d=new Set;for(let m=0;m<r.hops;m++){let b=null,g=m?5.5:r.range+1;for(let x of this.units.values())if(this.foe(t,x)&&!d.has(x)&&!this.hidden(x,f)){let y=Qt(f,x);y<g&&(m||!(n||s)||Math.abs(Nd(Math.atan2(x.y-t.y,x.x-t.x)-a.a))<.5)&&(g=y,b=x)}if(!b)break;d.add(b),u.push(+b.x.toFixed(1),+b.y.toFixed(1)),this.hurt(b,r.dmg*o*(1-m*.12),t),f=b}u.length<4&&u.push(+l.toFixed(1),+c.toFixed(1)),this.ev("l",...u);break}case"sum":{let f=[...this.units.values()].filter(u=>u.own===t.id);if(r.count===1)for(let u of f.splice(0))this.drop(u);for(;f.length+r.count>9;)this.drop(f.shift());for(let u=0;u<r.count;u++){let d=a.a+(u-(r.count-1)/2)*.7,m=this.free(t.x+Math.cos(d)*1.8,t.y+Math.sin(d)*1.8);this.mk(r.pet,t.team,m.x,m.y,{own:t.id,mh:o,md:o}),h(5,m.x,m.y,1.2)}}}return!0}roll(t,e,n){if(t.cdR>.3||t.stun>0||t.dead||t.out||t.dash||this.step===ot.INTRO||this.step===ot.RESULT||this.step===ot.END)return!1;let s=e||n?Math.atan2(n,e):t.ang;return t.cdR=Sn.cd,t.roll=Sn.t,t.ang=s,t.dash={a:s,v:Sn.v,t:Sn.t},this.ev("o",t.id),!0}free(t,e){let n={x:t,y:e};for(let s=0;s<6&&(bn(n,.6),!!oi(Gn(n.x,n.y)));s++);return n}tick(t){if(this.t+=t,this.phases(t),this.step===ot.END)return;for(let n of this.heroes)this.hero(n,t);if(this.playing)for(let n of[...this.units.values()])!Me(n)&&this.units.has(n.id)&&(!this.frozen||n.own>=0)&&this.unit(n,t);if(this.wildSpawn(t),this.playing)for(let n of this.teams)n.boss>0&&(n.boss=Math.max(0,n.boss-t));for(let n of this.later.splice(0))n.t-=t,n.t<=0?n.f():this.later.push(n);let e=this.shots;for(let n=e.length-1;n>=0;n--)this.fly(e[n],t)&&e.splice(n,1);if(this.step!==ot.END){for(let n of this.zones){n.t-=t,n.tick-=t;let s=n.tick<=0;s&&(n.tick=.5);for(let r of[...this.units.values()])this.foe(n.src,r)&&Qt(r,n)<n.r+r.r*.5&&(r.slow=.4,s&&this.hurt(r,n.dps*.5,n.src));if(n.ally)for(let r of this.heroes)r.team===n.src.team&&!r.dead&&!r.out&&Qt(r,n)<n.r&&(r.guard=Math.max(r.guard,.3))}this.zones=this.zones.filter(n=>n.t>0),this.push(),this.gone=this.gone.filter(n=>this.t-n[1]<1.2)}}fly(t,e){let n=t.v*e,s=Math.ceil(n/.5);for(;s--;){let r=n/Math.ceil(n/.5);t.x+=t.dx*r,t.y+=t.dy*r,t.left-=r;let a=Gn(t.x,t.y),o=t.left<=0||a===1||a===9;if(!o){for(let l of this.units.values())if(l.team!==t.team&&!t.hit.has(l.id)&&this.hittable(l)&&Math.hypot(l.x-t.x,l.y-t.y)<l.r+t.r&&(t.hit.add(l.id),t.splash||(this.hurt(l,t.dmg,t.src),t.stun&&this.stun(l,t.stun),t.poison&&(l.pois=4,l.poisN=t.poison,l.poisS=t.src)),!t.pierce)){o=!0;break}}if(o)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),t.splash),t.splash&&this.area(t.src,t.x,t.y,t.splash,t.dmg,{slow:t.slow}),!0}}push(){let t=[...this.units.values()].filter(e=>e.key!=="coeur"&&!(e.dead||e.out)&&(!this.frozen||Me(e)||e.own>=0));for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=r.x-s.x,o=(s.r+r.r)*.9;if(a>o||a<-o)continue;let l=r.y-s.y,c=Math.hypot(a,l);if(c>=o||c<.001)continue;let h=(o-c)*.5,f=Me(s)||s.key==="cheval",u=Me(r)||r.key==="cheval",d=a/c,m=l/c;f&&u||(f||(s.x-=d*h,s.y-=m*h,bn(s,Math.min(s.r,.9))),u||(r.x+=d*h,r.y+=m*h,bn(r,Math.min(r.r,.9))))}}status(t,e){for(let n of["stun","slow","frog","guard","titan","invul","hid","cdA","cdS","cdR","roll","whirl","rage","phx"])t[n]>0&&(t[n]=Math.max(0,t[n]-e));if(t.pois>0){let n=Math.ceil(t.pois);t.pois-=e,Math.ceil(t.pois)<n&&this.hurt(t,t.poisN,t.poisS)}}hero(t,e){if(t.dead){t.dead-=e,t.dead<=0&&(t.dead=0,this.home(t),t.invul=1.5);return}if(t.out)return;let n=t.x,s=t.y;if(this.status(t,e),t.hp<=0)return;this.playing&&(t.sup=Math.min(100,t.sup+e*1.2)),Jt[t.cls].s.k==="rewind"&&(t.pastT=(t.pastT||0)-e)<=0&&(t.pastT=.25,(t.past||(t.past=[])).push({x:t.x,y:t.y,hp:t.hp}),t.past.length>12&&t.past.shift());let r=this.atHome(t)&&this.step!==ot.PREP;this.t-t.hurt>(r?1.5:4)&&this.step!==ot.FIGHT&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*(r?.22:.07)*e));let a=t.inp&&this.t-t.seen<3;if(t.human=a,a){if(t.inp.tp===t.tp){let o=1.2+26*e,l=t.inp.x-t.x,c=t.inp.y-t.y,h=Math.hypot(l,c),f=h>o?o/h:1;t.x+=l*f,t.y+=c*f,t.dash?.jump||bn(t,.5)}t.inp.mx||t.inp.my?(this.t-(t.lastFire||-9)>.35&&(t.ang=Math.atan2(t.inp.my,t.inp.mx)),t.mv=1):t.mv=0,t.inp.fire&&this.playing&&this.attack(t,t.inp.ax,t.inp.ay)}else this.bot(t,e);if(t.whirl>0&&this.playing&&(t.whT-=e)<=0){t.whT=.25;let o=Jt[t.cls].s;this.area(t,t.x,t.y,o.r,o.dps*.25*this.mult(t)),t.lastFire=this.t,t.fireAng=t.ang}if(this.step===ot.PREP||this.step===ot.COUNT){let o=Hl(t.team);a||(t.x=Math.max(o.x-7,Math.min(o.x+7,t.x)),t.y=Math.max(-7,Math.min(7,t.y)))}if(t.dash){let o=t.dash;if(o.t-=e,!a)for(let c=0;c<3;c++)t.x+=Math.cos(o.a)*o.v*e/3,t.y+=Math.sin(o.a)*o.v*e/3,o.jump||bn(t,.5);if(o.dmg){for(let l of[...this.units.values()])if(this.foe(t,l)&&!o.hit.has(l.id)&&Qt(t,l)<t.r+l.r+.7){o.hit.add(l.id);let c=this.hurt(l,o.dmg,t);o.steal&&this.heal(t,c*o.steal),o.stun&&this.stun(l,o.stun)}}o.t<=(a?-.12:0)&&(t.dash=null,a||Object.assign(t,this.free(t.x,t.y)))}a||(t.mv=Math.hypot(t.x-n,t.y-s)>.02?1:0)}walk(t,e,n,s,r){if(t.stun>0)return;vd(t.x,t.y,e,n,fa);let a=s*(t.slow>0?.6:1)*r,o=Math.hypot(e-t.x,n-t.y),l=Math.min(a,o);t.x+=fa.x*l,t.y+=fa.y*l,bn(t,Math.min(t.r,.8)),this.t-(t.lastFire||-9)<.35||(t.ang=Math.atan2(fa.y,fa.x)),t.mv=1}unit(t,e){let n=te[t.key];if(this.status(t,e),t.hp<=0)return;if(t.mv=0,t.cd-=e,t.sp-=e,t.life&&(t.life-=e,t.life<=0))return this.drop(t);if(t.stun>0)return;if(t.act){if(t.act.t-=e,t.act.go){let r=t.act;for(let a=0;a<2;a++)t.x+=Math.cos(r.a)*15*e/2,t.y+=Math.sin(r.a)*15*e/2,bn(t,Math.min(t.r,.9));for(let a of[...this.units.values()])this.foe(t,a)&&!r.hit.has(a.id)&&Qt(t,a)<t.r+a.r+.3&&(r.hit.add(a.id),this.hurt(a,r.dmg,t),this.stun(a,.35))}if(t.act.t<=0){let r=t.act.f;t.act=null,r?.()}return}t.think-=e,t.think<=0&&(t.think=.25+be()*.1,this.retarget(t,n));let s=t.tgt;if(t.key==="cheval"){let r=this.hearts[1-t.team];Qt(t,r)<t.r+r.r+1?this.swing(t,n,r):this.walk(t,r.x,0,n.spd,e);return}if(s){let r=Qt(t,s)-t.r-s.r,a=n.range||n.reach,o=n.sp2&&t.alt?n.sp2:n.sp;if(o&&t.sp<=0&&r<(o.k==="charge"?o.dist-1:o.k==="sum"?9:o.k==="line"?o.len-2:o.rad-.8))return this.special(t,o,s);if(r<=a&&(!n.range||er(t.x,t.y,s.x,s.y))){if(this.swing(t,n,s),n.range&&r<2.5&&n.spd&&t.own<0){let l=Math.atan2(t.y-s.y,t.x-s.x);this.walk(t,t.x+Math.cos(l)*2,t.y+Math.sin(l)*2,n.spd*.6,e)}}else n.spd&&this.walk(t,s.x,s.y,n.spd,e);return}if(!(t.own>=0&&!n.spd)){if(t.own>=0){let r=this.heroes[t.own],a=t.id*2.4,o=r.x+Math.cos(a)*2,l=r.y+Math.sin(a)*2;if(Math.hypot(o-t.x,l-t.y)>.8){let c=oi(Gn(o,l));this.walk(t,c?r.x:o,c?r.y:l,n.spd,e)}return}if(n.army&&t.team<2){let r=this.hearts[1-t.team];return this.walk(t,r.x,0,n.spd,e)}if(n.spd){if(Math.hypot(t.x-t.hx,t.y-t.hy)>5)this.walk(t,t.hx,t.hy,n.spd*1.3,e);else if(Math.hypot(t.x-t.wx,t.y-t.wy)>.5)this.walk(t,t.wx,t.wy,n.spd*.4,e);else if(be()<e*.35){let r=this.free(t.hx+(be()-.5)*6,t.hy+(be()-.5)*6);t.wx=r.x,t.wy=r.y}this.t-t.hurt>5&&t.hp<t.mhp&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*.12*e))}}}retarget(t,e){let n=t.team===2,s=t.tgt;if(s&&(!this.units.has(s.id)||!this.foe(t,s)||this.hidden(s,t)||Qt(t,s)>(e.ag||8)+6||n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)&&(t.tgt=null,n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)){t.think=2;return}if(t.own>=0&&e.spd){let o=this.heroes[t.own];if(Qt(t,o)>13){t.tgt=null,Qt(t,o)>22&&Object.assign(t,this.free(o.x+be()-.5,o.y+be()-.5));return}}if(t.tgt&&be()<.7)return;let r=null,a=e.ag;for(let o of this.units.values())if(this.foe(t,o)&&!this.hidden(o,t)){if(o.team===2&&t.own<0||n&&o.own<0&&!Me(o))continue;let l=Qt(t,o)-o.r-(t.key==="coeur"&&o.key==="cheval"?-2:0);l<a&&(a=l,r=o)}t.tgt=r||t.tgt}swing(t,e,n){t.cd>0||(t.cd=e.cd*(t.slow>0?1.4:1),t.an=(t.an+1)%100,t.ang=Math.atan2(n.y-t.y,n.x-t.x),t.lastFire=this.t,t.act={t:e.range?.18:.22,f:()=>{let s=t.mul;e.range?this.shoot(t,e,Math.atan2(n.y-t.y,n.x-t.x),e.dmg*s):this.units.has(n.id)&&Qt(t,n)<e.reach+t.r+n.r+.7&&this.hurt(n,e.dmg*s,t)}})}special(t,e,n){t.alt=!t.alt;let s=Math.atan2(n.y-t.y,n.x-t.x);t.sp=e.cd,t.ang=s,t.lastFire=this.t,t.an=(t.an+1)%100;let r=+t.x.toFixed(1),a=+t.y.toFixed(1);e.k==="charge"&&(this.ev("w",1,r,a,e.dist,e.w,+s.toFixed(2),2,t.r),t.act={t:e.w,f:()=>{t.act={t:e.dist/15,go:1,a:s,dmg:e.dmg*t.mul,hit:new Set}}}),e.k==="line"&&(this.ev("w",1,r,a,e.len,e.w,+s.toFixed(2),2,e.wd),t.act={t:e.w,f:()=>{this.ev("r",r,a,+s.toFixed(2),e.len);for(let o of[...this.units.values()])if(this.foe(t,o)){let l=o.x-t.x,c=o.y-t.y,h=l*Math.cos(s)+c*Math.sin(s),f=Math.abs(c*Math.cos(s)-l*Math.sin(s));h>0&&h<e.len&&f<e.wd+o.r*.6&&this.hurt(o,e.dmg,t)}}}),e.k==="slam"&&(this.ev("w",0,r,a,e.rad,e.w,0,2),t.act={t:e.w,f:()=>{this.ev("a",t.key==="golave"?4:1,r,a,e.rad),this.area(t,t.x,t.y,e.rad,e.dmg)}}),e.k==="sum"&&(t.act={t:e.w,f:()=>{for(let o=0;o<e.count;o++){let l=this.free(t.x+Math.cos(o*1.6)*2,t.y+Math.sin(o*1.6)*2),c=this.mk(e.pet,2,l.x,l.y);c.tgt=n,this.ev("a",5,+l.x.toFixed(1),+l.y.toFixed(1),1.2)}}})}bot(t,e){let n=Jt[t.cls],s=t.br;if(t.dash||(s.t-=e,s.t<=0&&(s.t=.3+be()*.2,be()<.2&&(s.str*=-1),this.plan(t,n,s)),!this.playing||t.stun>0))return;let r=s.goal;if(!r)return;let a=n.spd*(t.rage>0?1.2:.95);if(r.k==="go"){Math.hypot(r.x-t.x,r.y-t.y)>.6&&this.walk(t,r.x,r.y,a,e);let u=this.aim(t,n.atk.range,0,0);u.u&&Qt(t,u.u)-u.u.r<n.atk.range&&this.attack(t,0,0);return}let o=r.u;if(!this.units.has(o.id)||!this.foe(t,o)){s.goal=null,s.t=0;return}let l=Qt(t,o)-o.r,c=n.atk.k==="melee",h=c?n.atk.range*.55:n.atk.range*.75,f=er(t.x,t.y,o.x,o.y);if(l>h+.6||!f)this.walk(t,o.x,o.y,a,e);else{let u=Math.atan2(t.y-o.y,t.x-o.x)+s.str*.9,d=l<h*.6&&!c?1:.35;(!c||this.step===ot.FIGHT)&&this.walk(t,t.x+Math.cos(u)*2*d,t.y+Math.sin(u)*2*d,a*(d<1?.55:.9),e)}if(l<n.atk.range&&f&&!this.hidden(o,t)){let u=o.x-t.x+(o.mvx||0),d=o.y-t.y,m=(be()-.5)*.22,b=Math.hypot(u,d)||1,g=Math.cos(m),x=Math.sin(m),y=(u*g-d*x)/b,_=(u*x+d*g)/b;this.attack(t,y,_);let M=Me(o)||o.hp>n.atk.dmg*this.mult(t)*4,C=v=>v.k==="rewind"?t.past?.length>8&&t.past[0].hp-t.hp>t.mhp*.22:v.k==="rebirth"?t.hp<t.mhp*.55:v.k==="guard"||v.k==="wall"?t.hp<t.mhp*.6||this.heroes.some(E=>E.team===t.team&&!E.dead&&!E.out&&Qt(E,t)<7&&E.hp<E.mhp*.5):["nova","taunt","whirl","drain","dome"].includes(v.k)?l<v.r-.5:v.k==="dash"?l<v.dist&&t.hp>t.mhp*.35:M;if(Me(o)&&t.cdR<=0&&be()<.01)return void this.roll(t,-_*s.str,y*s.str);let A=v=>v.range||8,p=v=>Math.min(1,(l+o.r)/A(v));t.cdS<=0&&be()<.04&&C(n.s)?this.cast(t,1,y*p(n.s),_*p(n.s)):t.sup>=100&&be()<.03&&M&&C(n.u)&&this.cast(t,2,y*p(n.u),_*p(n.u))}}plan(t,e,n){let s=this.teams[t.team],r=this.stage===3&&this.step===ot.FARM&&Hn(t.cls)<3;if((this.step===ot.PREP||this.step===ot.FARM&&this.atHome(t))&&this.t-(n.buy||0)>2){let y=Jt.map((M,C)=>C).filter(M=>Jt[M].rk>Hn(t.cls)&&Jt[M].cost<=t.gold),_=Math.max(...y.map(Hn));if(y.length)return n.buy=this.t,this.become(t,Gl(y.filter(M=>Hn(M)===_))),void(n.t=0)}if((this.step===ot.PREP||this.step===ot.FARM&&this.atHome(t))&&!r&&this.t-(n.buy||0)>2){n.buy=this.t;let y=[0,1,2,3].filter(M=>nr[M].cost[s.up[M]]<=t.gold),_=this.hearts[t.team];y.length&&this.buy(t,_.hp<_.mhp*.5&&y.includes(2)?2:Gl(y))}if(this.step===ot.FIGHT){let y=null,_=1e9;for(let M of this.units.values())if(this.foe(t,M)&&!(this.hidden(M,t)&&Qt(M,t)>9)){let C=Qt(t,M)+(Me(M)?M.hp/M.mhp*4:3);C<_&&(_=C,y=M)}n.goal=y?{u:y}:null;return}if(!this.playing)return void(n.goal=null);let a=t.hp/t.mhp,o=Hl(t.team),l=this.hearts[t.team];if(n.flee&&a<.85){n.goal={k:"go",x:o.x,y:t.slot*2-1};return}if(n.flee=0,a<.28){n.flee=1,n.goal={k:"go",x:o.x,y:t.slot*2-1};return}let c=null,h=9;for(let y of this.heroes)this.foe(t,y)&&!this.hidden(y,t)&&Qt(t,y)<h&&y.hp/y.mhp<a+.25&&y.lvl<=t.lvl+3&&(h=Qt(t,y),c=y);if(c)return void(n.goal={u:c});let f=null,u=1e9;for(let y of this.units.values())if(y.key&&te[y.key].army&&y.team!==t.team&&Qt(y,l)<40){let _=Qt(y,t)-(y.key==="cheval"?6:0);_<u&&(u=_,f=y)}if(f&&(this.step===ot.ASSAULT||t.slot===0||Qt(f,l)<14))return void(n.goal={u:f});if(this.step===ot.ASSAULT){let y=this.hearts[1-t.team],_=[...this.units.values()].find(M=>M.team===t.team&&M.key==="cheval");return _&&Qt(_,y)>12?void(n.goal={k:"go",x:_.x+(t.team?-2:2),y:_.y+(t.slot?2.5:-2.5)}):void(n.goal={u:y})}if(t.gold>(r?5e3:1800)&&this.left>25)return void(n.goal={k:"go",x:o.x,y:0});let d=this.step===ot.FARM&&[...this.units.values()].find(y=>y.key==="boss");if(d&&a>.5&&(this.left<70||d.hp<d.mhp*.35||this.heroes.some(y=>y!==t&&y.team===t.team&&!y.dead&&Qt(y,d)<9)))return void(n.goal={u:d});let m=null,b=-1e9,g=e.atk.dmg/e.atk.cd*this.mult(t),x=[...this.units.values()].filter(y=>{let _=te[y.key];return y.team===2&&y.key!=="boss"&&!_.extra&&_.dmg/_.cd*y.hp/g>t.mhp*.8});if(x.some(y=>y.tgt===t||y.tgt?.id===t.id))return void(n.goal={k:"go",x:o.x,y:0});for(let y of this.units.values())if(y.team===2&&y.key!=="boss"){let _=te[y.key],M=y.hp/g;if(M>24+t.lvl||x.includes(y))continue;let C=(_.extra?15:Fh[_.rk])*(_.rk===wn[this.stage].focus?1.6:1)/(M+Qt(t,y)/4.5+1.2)+(n.goal?.u===y?3:0)-(Math.sign(y.y)!==(t.slot?1:-1)?.8:0)-(y.x*(t.team?-1:1)>8?3:0);C>b&&(b=C,m=y)}n.goal=m?{u:m}:{k:"go",x:o.x*.3,y:t.slot?16:-16}}packHero(t){return[t.cls,t.lvl,t.lvl>=15?100:t.xp/aa(t.lvl)*100|0,Math.ceil(t.hp),t.mhp,Math.round(t.x*50),Math.round(t.y*50),Math.round((this.t-(t.lastFire||-9)<.35?t.fireAng??t.ang:t.ang)*50),t.an,Math.ceil(t.cdS*10),t.sup|0,Ud(t)|(t.human?256:0),Math.ceil(t.dead*10),t.tp,t.k,t.d,t.dmgOut|0,t.goldOut,t.has,t.gold]}packUnit(t){return[t.id,te[t.key].i,t.team,Math.round(t.x*20),Math.round(t.y*20),Math.ceil(t.hp),t.mhp,Math.round(t.ang*20),t.an,Ud(t),t.own]}snap(t,e=[],n=!0){let s=[];for(let r of this.units.values())if(!Me(r)){let a=this.packUnit(r);if(n){let o=a.join();if(!t&&this.sent.get(r.id)===o)continue;this.sent.set(r.id,o)}s.push(a)}if(n)for(let r of this.gone)this.sent.delete(r[0]);return{t:+this.t.toFixed(3),F:t?1:0,p:[this.stage,this.step,+this.left.toFixed(1),this.winner],g:this.teams.map(r=>[r.wins,...r.up,Math.ceil(r.boss)]),h:this.heroes.map(r=>this.packHero(r)),u:s,x:this.gone.map(r=>r[0]),z:this.zones.map(r=>[r.id,r.look,+r.x.toFixed(1),+r.y.toFixed(1),r.r,r.src.team]),v:e}}static restore(t,e){let n=new i(t);for(let s of[...n.units.keys()])s>5&&n.units.delete(s);n.t=e.t,n.evId=e.lastEv+50,[n.stage,n.step,n.left,n.winner]=e.p,n.waveT=10,e.g.forEach((s,r)=>{n.teams[r]={wins:s[0],up:s.slice(1,5),boss:s[5]}}),e.heroes.forEach((s,r)=>{let a=n.heroes[r];Object.assign(a,{cls:s.cls,has:s.has,lvl:s.lvl,x:s.x,y:s.y,tp:s.tp,k:s.k,d:s.d,dmgOut:s.dmgOut,gold:s.purse,goldOut:s.gold,sup:s.sup,cdS:s.cdS,dead:s.dead,out:s.fl&128?1:0,r:Jt[s.cls].r}),a.mhp=n.hpMax(a),a.hp=a.dead||a.out?0:Math.min(a.mhp,Math.max(1,s.hp)),a.xp=s.xp/100*aa(s.lvl)});for(let s of e.units.values()){let r=Vn[s.kind];if(r==="coeur"){let o=n.hearts[s.team];o.hp=s.hp,o.mhp=s.mhp;continue}let a=n.mk(r,s.team,s.x,s.y,{id:s.id,own:s.own,mh:s.mhp/te[r].hp,md:s.own>=0||te[r].army?s.mhp/te[r].hp:1});a.hp=s.hp,n.next=Math.max(n.next,s.id+1e3)}return n.bossCame=n.stage>li.stage||n.teams.some(s=>s.boss>0)||[...n.units.values()].some(s=>s.key==="boss")||n.stage===li.stage&&(n.step!==ot.FARM||n.left<oa.FARM-li.after),n}},R1=["COUNT","FARM","PREP","INTRO","FIGHT","RESULT","ASSAULT","END"],Ud=i=>(i.stun>0?1:0)|(i.slow>0||i.pois>0?2:0)|(i.frog>0?4:0)|(i.guard>0?8:0)|(i.titan>0?16:0)|(i.invul>0?32:0)|(i.hid>0?64:0)|(i.out?128:0)|(i.mv?512:0)|(i.act?1024:0)|(i.whirl>0?2048:0)|(i.rage>0?4096:0)|(i.phx>0?8192:0);var C1=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],I1=["localhost","127.0.0.1"].includes(location.hostname),Od=I1&&new URLSearchParams(location.search).get("relay"),Bd=new TextEncoder,P1=new TextDecoder,Xl=i=>{let t=Bd.encode(i);return[t.length>>8,t.length&255,...t]};function ql(i,t){let e=[],n=t.length;do{let r=n%128;n=n>>7,n&&(r|=128),e.push(r)}while(n);let s=new Uint8Array(1+e.length+t.length);return s[0]=i,s.set(e,1),s.set(t,1+e.length),s}var Gh=class{constructor(t,e,n,s){Object.assign(this,{url:t,topic:e,onText:n,onState:s,ready:!1,wait:500,closed:!1}),this.open()}open(){if(this.closed)return;this.buf=new Uint8Array(0),this.lastIn=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.retry()}t.binaryType="arraybuffer",t.onopen=()=>t.send(ql(16,[...Xl("MQTT"),4,2,0,30,...Xl("rd"+Math.random().toString(36).slice(2,14))])),t.onmessage=e=>{this.ws===t&&this.read(new Uint8Array(e.data))},t.onclose=()=>{this.ws===t&&this.retry()},clearInterval(this.beat),this.beat=setInterval(()=>{if(Date.now()-this.lastIn>16e3)return this.kick();this.ready&&t.readyState===1&&t.send(ql(192,[]))},5e3)}retry(){clearInterval(this.beat),clearTimeout(this.timer),this.ready=!1,this.onState(),!this.closed&&(this.timer=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,8e3))}kick(){let t=this.ws;this.ws=null;try{t?.close()}catch{}this.wait=500,clearTimeout(this.timer),clearInterval(this.beat),this.ready=!1,this.onState(),this.open()}read(t){this.lastIn=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n+2<=e.length;){let s=n+1,r=0,a=1,o;do{if(s>=e.length){this.buf=e.slice(n);return}o=e[s++],r+=(o&127)*a,a*=128}while(o&128&&a<3e8);if(s+r>e.length)break;let l=e[n]>>4,c=e.subarray(s,s+r);if(l===2){if(c[1]!==0){this.ws.close();return}this.ws.send(ql(130,[0,1,...Xl(this.topic),0]))}else if(l===9)this.ready=!0,this.wait=500,this.onState();else if(l===3){let h=c[0]<<8|c[1];this.onText(P1.decode(c.subarray(2+h)))}n=s+r}this.buf=e.slice(n)}send(t){this.ready&&this.ws?.readyState===1&&this.ws.bufferedAmount<6e4&&this.ws.send(ql(48,[...Xl(this.topic),...Bd.encode(t)]))}close(){this.closed=!0,clearInterval(this.beat),clearTimeout(this.timer);try{this.ws?.close()}catch{}}},Yl=class{constructor(t,e,n,s){this.me=e,this.seq=0,this.run=Math.random().toString(36).slice(2,6),this.seen=new Set;let r=o=>{let l;try{l=JSON.parse(o)}catch{return}if(!l||typeof l!="object"||typeof l.f!="string"||l.f===e||l.f.length>20)return;let c=l.f+l.r+l.q;this.seen.has(c)||(this.seen.add(c),this.seen.size>1500&&(this.seen=new Set([...this.seen].slice(-500))),n(l))},a=()=>s(this.connected);this.relays=[],this.relays=(Od?Od.split(","):C1).map(o=>new Gh(o,"rdd-mini/v5/"+t,r,a)),this.wake=()=>{document.hidden||this.relays.forEach(o=>{(!o.ready||Date.now()-o.lastIn>7e3)&&o.kick()})},document.addEventListener("visibilitychange",this.wake),addEventListener("online",this.wake)}get connected(){return this.relays.some(t=>t.ready)}send(t){let e=JSON.stringify({...t,f:this.me,r:this.run,q:this.seq++});this.relays.forEach(n=>n.send(e))}close(){document.removeEventListener("visibilitychange",this.wake),removeEventListener("online",this.wake),this.relays.forEach(t=>t.close())}},L1={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]},Zl=class{constructor(t,e,n,s){Object.assign(this,{id:t,host:e,signal:n,onMessage:s,tries:0,last:0}),e&&this.offer()}get open(){return this.dc?.readyState==="open"}fresh(){this.close();let t=this.pc=new RTCPeerConnection(L1);return t.ondatachannel=e=>this.use(e.channel),t}use(t){this.dc=t,t.onmessage=e=>{this.last=performance.now();try{this.onMessage(JSON.parse(e.data))}catch{}}}async full(t){return t.iceGatheringState!=="complete"&&await new Promise(e=>{let n=setTimeout(e,1500);t.onicegatheringstatechange=()=>{t.iceGatheringState==="complete"&&(clearTimeout(n),e())}}),t.localDescription.sdp}async offer(){if(!(typeof RTCPeerConnection>"u"||this.tries++>3)){try{let t=this.fresh();this.use(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer());let e=await this.full(t);this.pc===t&&this.signal({k:"o",sdp:e})}catch{}clearTimeout(this.timer),this.timer=setTimeout(()=>{!this.open&&!this.ended&&this.offer()},7e3)}}async got(t){try{if(t.k==="o"&&!this.host){let e=this.fresh();await e.setRemoteDescription({type:"offer",sdp:String(t.sdp)}),await e.setLocalDescription(await e.createAnswer());let n=await this.full(e);this.pc===e&&this.signal({k:"a",sdp:n})}else t.k==="a"&&this.host&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:String(t.sdp)})}catch{}}send(t){if(!this.open||this.dc.bufferedAmount>6e4)return!1;try{return this.dc.send(t),!0}catch{return!1}}close(){try{this.dc?.close(),this.pc?.close()}catch{}this.dc=this.pc=null}end(){this.ended=!0,clearTimeout(this.timer),this.close()}};var ar=function(i,t){let s=i,r=pa[t],a=null,o=0,l=null,c=[],h={},f=function(p,v){o=s*4+17,a=(function(E){let w=new Array(E);for(let R=0;R<E;R+=1){w[R]=new Array(E);for(let L=0;L<E;L+=1)w[R][L]=null}return w})(o),u(0,0),u(o-7,0),u(0,o-7),b(),m(),x(p,v),s>=7&&g(p),l==null&&(l=M(s,r,c)),y(l,v)},u=function(p,v){for(let E=-1;E<=7;E+=1)if(!(p+E<=-1||o<=p+E))for(let w=-1;w<=7;w+=1)v+w<=-1||o<=v+w||(0<=E&&E<=6&&(w==0||w==6)||0<=w&&w<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=w&&w<=4?a[p+E][v+w]=!0:a[p+E][v+w]=!1)},d=function(){let p=0,v=0;for(let E=0;E<8;E+=1){f(!0,E);let w=qi.getLostPoint(h);(E==0||p>w)&&(p=w,v=E)}return v},m=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},b=function(){let p=qi.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let E=0;E<p.length;E+=1){let w=p[v],R=p[E];if(a[w][R]==null)for(let L=-2;L<=2;L+=1)for(let P=-2;P<=2;P+=1)L==-2||L==2||P==-2||P==2||L==0&&P==0?a[w+L][R+P]=!0:a[w+L][R+P]=!1}},g=function(p){let v=qi.getBCHTypeNumber(s);for(let E=0;E<18;E+=1){let w=!p&&(v>>E&1)==1;a[Math.floor(E/3)][E%3+o-8-3]=w}for(let E=0;E<18;E+=1){let w=!p&&(v>>E&1)==1;a[E%3+o-8-3][Math.floor(E/3)]=w}},x=function(p,v){let E=r<<3|v,w=qi.getBCHTypeInfo(E);for(let R=0;R<15;R+=1){let L=!p&&(w>>R&1)==1;R<6?a[R][8]=L:R<8?a[R+1][8]=L:a[o-15+R][8]=L}for(let R=0;R<15;R+=1){let L=!p&&(w>>R&1)==1;R<8?a[8][o-R-1]=L:R<9?a[8][15-R-1+1]=L:a[8][15-R-1]=L}a[o-8][8]=!p},y=function(p,v){let E=-1,w=o-1,R=7,L=0,P=qi.getMaskFunction(v);for(let U=o-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let k=0;k<2;k+=1)if(a[w][U-k]==null){let X=!1;L<p.length&&(X=(p[L]>>>R&1)==1),P(w,U-k)&&(X=!X),a[w][U-k]=X,R-=1,R==-1&&(L+=1,R=7)}if(w+=E,w<0||o<=w){w-=E,E=-E;break}}},_=function(p,v){let E=0,w=0,R=0,L=new Array(v.length),P=new Array(v.length);for(let O=0;O<v.length;O+=1){let q=v[O].dataCount,V=v[O].totalCount-q;w=Math.max(w,q),R=Math.max(R,V),L[O]=new Array(q);for(let Bt=0;Bt<L[O].length;Bt+=1)L[O][Bt]=255&p.getBuffer()[Bt+E];E+=q;let Q=qi.getErrorCorrectPolynomial(V),Mt=ma(L[O],Q.getLength()-1).mod(Q);P[O]=new Array(Q.getLength()-1);for(let Bt=0;Bt<P[O].length;Bt+=1){let $=Bt+Mt.getLength()-P[O].length;P[O][Bt]=$>=0?Mt.getAt($):0}}let U=0;for(let O=0;O<v.length;O+=1)U+=v[O].totalCount;let k=new Array(U),X=0;for(let O=0;O<w;O+=1)for(let q=0;q<v.length;q+=1)O<L[q].length&&(k[X]=L[q][O],X+=1);for(let O=0;O<R;O+=1)for(let q=0;q<v.length;q+=1)O<P[q].length&&(k[X]=P[q][O],X+=1);return k},M=function(p,v,E){let w=kd.getRSBlocks(p,v),R=zd();for(let P=0;P<E.length;P+=1){let U=E[P];R.put(U.getMode(),4),R.put(U.getLength(),qi.getLengthInBits(U.getMode(),p)),U.write(R)}let L=0;for(let P=0;P<w.length;P+=1)L+=w[P].dataCount;if(R.getLengthInBits()>L*8)throw"code length overflow. ("+R.getLengthInBits()+">"+L*8+")";for(R.getLengthInBits()+4<=L*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=L*8||(R.put(236,8),R.getLengthInBits()>=L*8));)R.put(17,8);return _(R,w)};h.addData=function(p,v){v=v||"Byte";let E=null;switch(v){case"Numeric":E=D1(p);break;case"Alphanumeric":E=N1(p);break;case"Byte":E=U1(p);break;case"Kanji":E=F1(p);break;default:throw"mode:"+v}c.push(E),l=null},h.isDark=function(p,v){if(p<0||o<=p||v<0||o<=v)throw p+","+v;return a[p][v]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=kd.getRSBlocks(p,r),E=zd();for(let R=0;R<c.length;R++){let L=c[R];E.put(L.getMode(),4),E.put(L.getLength(),qi.getLengthInBits(L.getMode(),p)),L.write(E)}let w=0;for(let R=0;R<v.length;R++)w+=v[R].dataCount;if(E.getLengthInBits()<=w*8)break}s=p}f(!1,d())},h.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+v+"px;",E+='">',E+="<tbody>";for(let w=0;w<h.getModuleCount();w+=1){E+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+p+"px;",E+=" height: "+p+"px;",E+=" background-color: ",E+=h.isDark(w,R)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},h.createSvgTag=function(p,v,E,w){let R={};typeof arguments[0]=="object"&&(R=arguments[0],p=R.cellSize,v=R.margin,E=R.alt,w=R.title),p=p||2,v=typeof v>"u"?p*4:v,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let L=h.getModuleCount()*p+v*2,P,U,k,X,O="",q;for(q="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=R.scalable?"":' width="'+L+'px" height="'+L+'px"',O+=' viewBox="0 0 '+L+" "+L+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=w.text||E.text?' role="img" aria-labelledby="'+C([w.id,E.id].join(" ").trim())+'"':"",O+=">",O+=w.text?'<title id="'+C(w.id)+'">'+C(w.text)+"</title>":"",O+=E.text?'<description id="'+C(E.id)+'">'+C(E.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',k=0;k<h.getModuleCount();k+=1)for(X=k*p+v,P=0;P<h.getModuleCount();P+=1)h.isDark(k,P)&&(U=P*p+v,O+="M"+U+","+X+q);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},h.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let E=h.getModuleCount()*p+v*2,w=v,R=E-v;return z1(E,E,function(L,P){if(w<=L&&L<R&&w<=P&&P<R){let U=Math.floor((L-w)/p),k=Math.floor((P-w)/p);return h.isDark(k,U)?0:1}else return 1})},h.createImgTag=function(p,v,E){p=p||2,v=typeof v>"u"?p*4:v;let w=h.getModuleCount()*p+v*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(p,v),R+='"',R+=' width="',R+=w,R+='"',R+=' height="',R+=w,R+='"',E&&(R+=' alt="',R+=C(E),R+='"'),R+="/>",R};let C=function(p){let v="";for(let E=0;E<p.length;E+=1){let w=p.charAt(E);switch(w){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=w;break}}return v},A=function(p){p=typeof p>"u"?2:p;let E=h.getModuleCount()*1+p*2,w=p,R=E-p,L,P,U,k,X,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(L=0;L<E;L+=2){for(U=Math.floor((L-w)/1),k=Math.floor((L+1-w)/1),P=0;P<E;P+=1)X="\u2588",w<=P&&P<R&&w<=L&&L<R&&h.isDark(U,Math.floor((P-w)/1))&&(X=" "),w<=P&&P<R&&w<=L+1&&L+1<R&&h.isDark(k,Math.floor((P-w)/1))?X+=" ":X+="\u2588",V+=p<1&&L+1>=R?q[X]:O[X];V+=`
`}return E%2&&p>0?V.substring(0,V.length-E-1)+Array(E+1).join("\u2580"):V.substring(0,V.length-1)};return h.createASCII=function(p,v){if(p=p||1,p<2)return A(v);p-=1,v=typeof v>"u"?p*2:v;let E=h.getModuleCount()*p+v*2,w=v,R=E-v,L,P,U,k,X=Array(p+1).join("\u2588\u2588"),O=Array(p+1).join("  "),q="",V="";for(L=0;L<E;L+=1){for(U=Math.floor((L-w)/p),V="",P=0;P<E;P+=1)k=1,w<=P&&P<R&&w<=L&&L<R&&h.isDark(U,Math.floor((P-w)/p))&&(k=0),V+=k?X:O;for(U=0;U<p;U+=1)q+=V+`
`}return q.substring(0,q.length-1)},h.renderTo2dContext=function(p,v){v=v||2;let E=h.getModuleCount();for(let w=0;w<E;w++)for(let R=0;R<E;R++)p.fillStyle=h.isDark(w,R)?"black":"white",p.fillRect(R*v,w*v,v,v)},h};ar.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};ar.createStringToBytes=function(i,t){let e=(function(){let s=B1(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),d=h<<8|f;o[u]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var qe={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},pa={L:1,M:0,Q:3,H:2},Xi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},qi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Xi.PATTERN000:return function(o,l){return(o+l)%2==0};case Xi.PATTERN001:return function(o,l){return o%2==0};case Xi.PATTERN010:return function(o,l){return l%3==0};case Xi.PATTERN011:return function(o,l){return(o+l)%3==0};case Xi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Xi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Xi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Xi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=ma([1],0);for(let l=0;l<a;l+=1)o=o.multiply(ma([1,Yi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case qe.MODE_NUMBER:return 10;case qe.MODE_ALPHA_NUM:return 9;case qe.MODE_8BIT_BYTE:return 8;case qe.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case qe.MODE_NUMBER:return 12;case qe.MODE_ALPHA_NUM:return 11;case qe.MODE_8BIT_BYTE:return 16;case qe.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case qe.MODE_NUMBER:return 14;case qe.MODE_ALPHA_NUM:return 13;case qe.MODE_8BIT_BYTE:return 16;case qe.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let d=0,m=a.isDark(f,u);for(let b=-1;b<=1;b+=1)if(!(f+b<0||o<=f+b))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||b==0&&g==0||m==a.isDark(f+b,u+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let d=0;a.isDark(f,u)&&(d+=1),a.isDark(f+1,u)&&(d+=1),a.isDark(f,u+1)&&(d+=1),a.isDark(f+1,u+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Yi=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),ma=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Yi.gexp(Yi.glog(n.getAt(a))+Yi.glog(s.getAt(o)));return ma(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Yi.glog(n.getAt(0))-Yi.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Yi.gexp(Yi.glog(s.getAt(o))+r);return ma(a,0).mod(s)},n},kd=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case pa.L:return i[(s-1)*4+0];case pa.M:return i[(s-1)*4+1];case pa.Q:return i[(s-1)*4+2];case pa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let d=0;d<h;d+=1)l.push(t(f,u))}return l},e})(),zd=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},D1=function(i){let t=qe.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},N1=function(i){let t=qe.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},U1=function(i){let t=qe.MODE_8BIT_BYTE,e=i,n=ar.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},F1=function(i){let t=qe.MODE_KANJI,e=i,n=ar.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Gd=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},O1=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},B1=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},k1=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,d={};return d.write=function(m,b){if(m>>>b)throw"length over";for(;f+b>=8;)h.writeByte(255&(m<<f|u)),b-=8-f,m>>>=8-f,u=0,f=0;u=m<<f|u,f=f+b},d.flush=function(){f>0&&h.writeByte(u)},d},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,d=l();for(let y=0;y<h;y+=1)d.add(String.fromCharCode(y));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let m=Gd(),b=a(m);b.write(h,u);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let y=String.fromCharCode(s[g]);g+=1,d.contains(x+y)?x=x+y:(b.write(d.indexOf(x),u),d.size()<4095&&(d.size()==1<<u&&(u+=1),d.add(x+y)),x=y)}return b.write(d.indexOf(x),u),b.write(f,u),b.flush(),m.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},z1=function(i,t,e){let n=k1(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Gd();n.write(s);let r=O1(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Hd=ar,Cb=ar.stringToBytes;var ga={feather:'<path d="M22 2c-9 0-16 5-17 13l-3 7 3-1 2-4c8 0 14-6 15-15zM8 15l8-8-6 9z"/>',wing:'<path d="M2 3c9-1 17 3 20 10-2-1-4-1-5 0 1 1 2 3 2 5-2-1-4-1-5 0 0 1 0 2-1 4C7 20 2 12 2 3z"/>',phoenix:'<path d="M12 1l2.500 5C18 5 21 3 23 1c0 8-3 12-7 13l3 8-7-5-7 5 3-8C4 13 1 9 1 1c2 2 5 4 8.500 5z"/>',clock:'<path fill-rule="evenodd" d="M12 1a11 11 0 100 22 11 11 0 000-22zm-1.500 5h3v5.500l4 2.500-1.500 2.500-5.500-3.500z"/>',rewind:'<path d="M12 4v16L1 12zM23 4v16l-11-8z"/>',hourglass:'<path d="M4 1h16v3h-2c0 4-2 6-4 8 2 2 4 4 4 8h2v3H4v-3h2c0-4 2-6 4-8-2-2-4-4-4-8H4z"/>',axe:'<path d="M4 22l-2-2L13 9l-3-3c3-4 8-5 12-4 1 4 0 9-4 12l-3-3z"/>',spin:'<path d="M12 2a10 10 0 019.500 7l-3 1A7 7 0 0012 5V9L6 4.500 12 0zM12 22a10 10 0 01-9.500-7l3-1A7 7 0 0012 19v-4l6 4.500L12 24z"/>',bomb:'<path d="M10 8a7.500 7.500 0 107 7c0-2-.7-3.500-1.700-4.700l2-2 1.200 1.200 3-3-4-4-3 3 1 1-2 2A7.500 7.500 0 0010 8z"/>',turret:'<path d="M2 7h11V4h4v3a5 5 0 013 9l3 6h-4l-3-5h-4l-3 5H5l3-6a5 5 0 01-1-5H2z"/>',claw:'<path d="M3 2c3 6 3 12 1 20C9 16 9 8 3 2zM10 2c3 6 3 12 1 20 5-6 5-14-1-20zM17 2c3 6 3 12 1 20 5-6 5-14-1-20z"/>',drop:'<path d="M12 1c4 6 7 10 7 14a7 7 0 01-14 0c0-4 3-8 7-14z"/>',roll:'<path d="M12 3a9 9 0 11-8.500 6l3 1A6 6 0 1012 6v3.500L5.500 5 12 .5z"/>',sword:'<path d="M20 2l2 2-10 11 2 2-2 2-2.500-2.500L5 21l-2-2 4.500-4.500L5 12l2-2 2 2z"/>',bow:'<path d="M4 20L20 4M20 4h-6M20 4v6M5 6c6 0 13 7 13 13l-3-1C14 13 11 10 6 9z"/>',bolt:'<path d="M14 1L4 14h6l-2 9 12-14h-7z"/>',fire:'<path d="M12 1c1 5 7 7 7 14a7 7 0 01-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-10z"/>',shield:'<path d="M12 1l9 3v8c0 6-4 9-9 11-5-2-9-5-9-11V4z"/>',dash:'<path d="M2 6h9v-4l11 10-11 10v-4H2l5-6z"/>',snow:'<path d="M10.500 1h3v7l6-3.500 1.500 2.600L15 10.700v2.600l6 3.600-1.500 2.600-6-3.500v7h-3v-7l-6 3.500L3 16.900l6-3.600v-2.600L3 7.100l1.500-2.600 6 3.500z"/>',skull:'<path d="M12 2c6 0 9 4 9 9 0 3-1 5-3 6v4H6v-4c-2-1-3-3-3-6 0-5 3-9 9-9zM8 9.500a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z"/>',eye:'<path d="M1 12c4-7 18-7 22 0-4 7-18 7-22 0zm11-3.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z"/>',plus:'<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>',sun:'<circle cx="12" cy="12" r="5.500"/><path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 4.500L4.500 3l3 3L6 7.500zM16.500 18l1.500-1.500 3 3-1.500 1.500zM19.500 3L21 4.500l-3 3L16.500 6zM6 16.500L7.500 18l-3 3L3 19.500z"/>',fist:'<path d="M4 9l2-4h12l3 5v6l-4 5H8l-4-4z"/>',star:'<path d="M12 1l3.300 7.200 7.700.9-5.700 5.300 1.500 7.800L12 18.300 5.200 22.200l1.500-7.800L1 9.100l7.700-.9z"/>',dragon:'<path d="M2 14c2-8 8-11 14-10l5-3-1 6 2 4-6 1-3 4 4 5H7c3-2 3-4 1-6z"/>',rain:'<path d="M5 1l3 10H2zM12 5l3 10H9zM19 1l3 10h-6zM5 14l2 8H3zM19 14l2 8h-4z"/>',armor:'<path d="M7 2l5 3 5-3 5 4-3 5v10H5V11L2 6z"/>',castle:'<path d="M2 3h4v3h3V3h6v3h3V3h4v19h-7v-6H9v6H2z"/>',horse:'<path d="M7 22c0-6 2-8 4-9l-6 2-3-4 8-8 1-2 3 3c5 2 7 8 6 18z"/>'},Hh=[["sword","dash","shield"],["fire","fire","snow"],["bow","bow","rain"],["skull","skull","skull"],["sword","dash","eye"],["sword","fist","shield"],["fist","fist","star"],["bolt","bolt","fire"],["fire","dash","dragon"],["axe","spin","fist"],["bomb","turret","rain"],["claw","dash","drop"],["sword","castle","sun"],["feather","wing","phoenix"],["clock","rewind","hourglass"]];var it=i=>document.getElementById(i),De=()=>performance.now()/1e3,Zh=i=>Array.from({length:i},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Jd={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},$d={get(i){try{return sessionStorage.getItem(i)}catch{return null}},set(i,t){try{sessionStorage.setItem(i,t)}catch{}}},$l=i=>String(i??"").replace(/[<>&"]/g,"").trim().slice(0,12)||"Joueur",Kd=["Chatounette","Baby Jo","Testo","JawLine","Giga Chad","Poire"],Ht={id:$d.get("rddId")||Zh(8),name:$l(Jd.get("rddName")||"Joueur "+(Math.random()*90+10|0)),j:null,want:null};$d.set("rddId",Ht.id);var rn,ms=[],Se=null,jd="",Ye=new Map,K=null;var di,G1=()=>{try{di||(di=new(window.AudioContext||window.webkitAudioContext)),di.state!=="running"&&di.resume()}catch{}},Vd={};function pi(i,t,e="square",n=.05,s=i,r=e+i){if(!di||di.state!=="running")return;let a=di.currentTime;if(a-(Vd[r]||0)<.06)return;Vd[r]=a;let o=di.createOscillator(),l=di.createGain();o.type=e,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(30,s),a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(8e-4,a+t),o.connect(l).connect(di.destination),o.start(),o.stop(a+t)}var Zi=(i,t=.11)=>i.forEach((e,n)=>setTimeout(()=>pi(e,.22,"triangle",.12,e,"t"+n),n*t*1e3));addEventListener("pointerdown",G1,!0);var Xh=class{constructor(t,e){Object.assign(this,{id:e.id,seats:t,host:e.host,ep:e.ep||1,hostId:e.hostId,solo:!!e.solo,view:new ua,sim:null,acc:0,sendT:0,fullT:0,evs:[],prev:[],links:new Map,casts:[],castId:Date.now()%1e6*100,inT:0,heard:De(),over:!1}),this.me=t.findIndex(n=>n.pid===Ht.id),this.my={x:0,y:0,tp:-1,dash:null,ang:0},this.host?(this.sim=new da(t),this.view.delay=.05):this.view.delay=.13,this.connect()}connect(){if(!this.solo){for(let t of this.links.values())t.end();if(this.links.clear(),this.host)for(let t of this.seats)t.human&&t.pid!==Ht.id&&this.link(t.pid);this.host||this.link(this.hostId)}}link(t){this.links.has(t)||this.links.set(t,new Zl(t,this.host,e=>Se?.send({t:"rtc",to:t,g:this.id,...e}),e=>this.got(e,t)))}got(t,e){if(t.g===this.id&&(t.t==="s"&&!this.host&&e===this.hostId&&t.ep===this.ep&&(this.heard=De(),this.view.apply(t.s,De())),t.t==="i"&&this.host)){let n=this.seats.findIndex(r=>r.pid===e),s=this.sim.heroes[n];s&&t.n>(s.inN||0)&&(s.inN=t.n,this.input(s,t.i,t.c))}}input(t,e,n){if(!Array.isArray(e)||e.some(u=>typeof u!="number"||!isFinite(u)))return;t.seen=this.sim.t;let[s,r,a,o,l,c,h,f]=e;if(t.inp={x:s/50,y:r/50,tp:a,mx:o,my:l,fire:c,ax:h,ay:f},Array.isArray(n))for(let u of n.slice(0,8))Array.isArray(u)&&!t.casts.has(u[0])&&(t.casts.add(u[0]),t.casts.size>60&&(t.casts=new Set([...t.casts].slice(-30))),u[1]===1||u[1]===2?this.sim.playing&&this.sim.cast(t,u[1],+u[2]||0,+u[3]||0):u[1]===3?this.sim.buy(t,u[2]|0):u[1]===4?this.sim.become(t,u[2]|0):u[1]===5&&this.sim.roll(t,+u[2]||0,+u[3]||0))}order(...t){let e=[this.castId++,...t];this.casts.push({c:e,t:De()}),this.host&&this.input(this.sim.heroes[this.me],this.packIn(),[e])}packIn(){let t=this.my,e=Rt;return[Math.round(t.x*50),Math.round(t.y*50),t.tp,+e.mx.toFixed(2),+e.my.toFixed(2),e.fire?1:0,+e.ax.toFixed(2),+e.ay.toFixed(2)]}tick(t){let e=De();if(this.host){let n=this.sim,s=n.heroes[this.me];for(this.acc=Math.min(this.acc+t,.2);this.acc>=1/30;){this.acc-=1/30,this.my.tp>=0&&this.input(s,this.packIn(),null),n.tick(1/30);let r=n.evs;n.evs=[],this.solo||this.evs.push(...r),this.view.apply(n.snap(!0,r,!1),e)}if(!this.solo&&e-this.sendT>(this.slowNet?.1:.066)){this.sendT=e;let r=e-this.fullT>1;r&&(this.fullT=e);let a=this.evs;this.evs=[];let o={t:"s",g:this.id,ep:this.ep,s:n.snap(r,[...this.prev,...a])};this.prev=a;let l=JSON.stringify(o),c=!1;for(let h of this.seats)h.human&&h.pid!==Ht.id&&Ye.has(h.pid)&&(this.links.get(h.pid)?.send(l)||(c=!0));this.slowNet=c,c&&Se?.send(o)}}else{this.casts=this.casts.filter(r=>e-r.t<.8);let n=this.links.get(this.hostId),s=n?.open;if(e-this.inT>(s?.05:.085)){this.inT=e;let r={t:"i",g:this.id,n:this.inN=Math.max((this.inN||0)+1,Date.now()%1e9),i:this.packIn(),c:this.casts.map(a=>a.c)};n?.send(JSON.stringify(r))||Se?.send(r)}e-this.heard>4.5&&this.view.t>0&&this.takeOver(e)}this.view.update(e),this.move(t)}takeOver(t){if([Ht,...Ye.values()].filter(r=>r.id!==this.hostId&&this.seats.some(a=>a.pid===r.id)&&(r===Ht||t-r.seen<3.2)).sort((r,a)=>r.j-a.j)[0]!==Ht||!Se?.connected)return;let n=this.seats.find(r=>r.pid===this.hostId);n&&(n.away=!0),this.host=!0,this.ep++,this.hostId=Ht.id,this.sim=da.restore(this.seats,this.view);let s=this.view;s.delay=.05,this.connect(),Ei(),_a("Tu h\xE9berges maintenant la partie")}adopt(t,e){if(t.ep<=this.ep&&!(t.ep===this.ep&&e===this.hostId))return;let n=e!==this.hostId||t.ep!==this.ep;if(this.ep=t.ep,this.hostId=e,this.seats=t.s,this.me=t.s.findIndex(s=>s.pid===Ht.id),this.heard=De(),n){this.host=!1,this.sim=null;let s=new ua;s.delay=.13,s.lastEv=this.view.lastEv,this.view=s,this.my.tp=-1,this.connect()}}move(t){let e=this.view.heroes[this.me],n=this.my;if(!e)return;let s=Jt[e.cls],r=this.view.step;e.tp!==n.tp&&(n.tp=e.tp,n.x=e.tx,n.y=e.ty,n.dash=null,n.ang=e.ang);let a=!(e.dead>0||e.fl&1||e.fl&128)&&r!==ot.INTRO&&r!==ot.RESULT&&r!==ot.END;if(e.air=0,n.stop=!a,n.cdR=Math.max(0,(n.cdR||0)-t),n.dash){let o=n.dash;o.t-=t;for(let l=0;l<3;l++)n.x+=Math.cos(o.a)*o.v*t/3,n.y+=Math.sin(o.a)*o.v*t/3,o.jump||bn(n,.5);if(o.jump&&(e.air=Math.sin(Math.max(0,1-o.t/o.T)*Math.PI)*2.6),o.t<=0){n.dash=null;for(let l=0;l<6&&(l===0||oi(Gn(n.x,n.y)));l++)bn(n,.55)}}else if(a&&(Rt.mx||Rt.my)){let o=s.spd*(e.fl&2?.6:1)*(e.fl&4096?1.25:1)*t;n.x+=Rt.mx*o,n.y+=Rt.my*o,bn(n,.5),n.ang=Math.atan2(Rt.my,Rt.mx)}if(r===ot.PREP||r===ot.COUNT){let o=this.seats[this.me].team?zn-5:5-zn;n.x=Math.max(o-7,Math.min(o+7,n.x)),n.y=Math.max(-7,Math.min(7,n.y))}e.moving=a&&!!(Rt.mx||Rt.my||n.dash),e.x=n.x,e.y=n.y,e.pan!==e.an&&(e.pan=e.an,n.fire=De()+.35),n.fire>De()||(e.ang=n.ang)}cast(t,e,n){let s=this.view.heroes[this.me],r=t===1?Jt[s.cls].s:Jt[s.cls].u;if(!s||this.my.stop||this.my.dash||(t===1?s.cdS>0:s.sup<100)||!(this.view.step===ot.FARM||this.view.step===ot.FIGHT||this.view.step===ot.ASSAULT))return pi(140,.1,"sine",.06);if(!e&&!n){let l=r.range||r.dist||8,c=this.auto(l);e=Math.cos(c.a)*c.d/l,n=Math.sin(c.a)*c.d/l}let a=Math.atan2(n,e),o=this.my;if(o.ang=a,r.k==="dash"&&(o.dash={a,v:22,t:r.dist/22}),r.k==="jump"){let l=Math.min(1,Math.hypot(e,n))*r.range;o.dash={a,v:l/.5,t:.5,T:.5,jump:1}}t===1?s.cdS=r.cd:s.sup=0,this.order(t,+e.toFixed(3),+n.toFixed(3)),pi(t===1?420:260,.3,"sawtooth",.06,t===1?900:1200)}roll(){let t=this.view.heroes[this.me],e=this.my,n=this.view.step;if(!t||e.stop||e.dash||e.cdR>0||n===ot.INTRO||n===ot.RESULT||n===ot.END)return;let s=Rt.mx||Rt.my?Math.atan2(Rt.my,Rt.mx):e.ang;e.ang=s,e.fire=0,e.cdR=Sn.cd,e.dash={a:s,v:Sn.v,t:Sn.t},rn.roll(t),this.order(5,+Math.cos(s).toFixed(3),+Math.sin(s).toFixed(3)),pi(300,.18,"triangle",.07,620)}auto(t){let e=this.my,n=this.seats[this.me].team,s=null,r=t+1,a=this.view,o=(l,c,h)=>{let f=Math.hypot(l.x-e.x,l.y-e.y)-c-(h?1:0);f<r&&er(e.x,e.y,l.x,l.y)&&(r=f,s=l)};a.heroes.forEach((l,c)=>{this.seats[c].team!==n&&l.vis&&o(l,.6,1)});for(let l of a.units.values())l.team!==n&&l.hp>0&&!(a.step===ot.FIGHT&&l.own<0)&&o(l,te[l.key].r);return s?{a:Math.atan2(s.y-e.y,s.x-e.x),d:Math.min(t,Math.hypot(s.x-e.x,s.y-e.y))}:{a:e.ang,d:t*.7}}end(){for(let t of this.links.values())t.end()}},Rt={mx:0,my:0,fire:!1,ax:0,ay:0,aim:null},Kl=new Set;function H1(){let i=it("stickZone"),t=it("stick"),e=t.firstElementChild,n=null,s,r,a,o=()=>{t.style.left=t.style.top="",t.style.bottom="",e.style.transform=""};i.onpointerdown=c=>{n===null&&(n=c.pointerId,i.setPointerCapture(n),a=t.offsetWidth/2,s=Math.max(a*.9,c.clientX),r=Math.min(innerHeight-a*.7,c.clientY),t.style.left=s-a+"px",t.style.top=r-a+"px",t.style.bottom="auto")},i.onpointermove=c=>{if(c.pointerId!==n)return;let h=c.clientX-s,f=c.clientY-r,u=Math.hypot(h,f),d=a*.75;u>d&&(h*=d/u,f*=d/u,u>d*1.6&&(s+=(c.clientX-s)*(1-d*1.6/u),r+=(c.clientY-r)*(1-d*1.6/u),t.style.left=s-a+"px",t.style.top=r-a+"px")),e.style.transform=`translate(${h}px,${f}px)`;let m=Math.min(1,u/d);if(m<.18)Rt.mx=Rt.my=0;else{let b=Math.min(1,m*1.25);Rt.mx=h/(u>d?d:u)*b,Rt.my=f/(u>d?d:u)*b}};let l=c=>{c.pointerId===n&&(n=null,Rt.mx=Rt.my=0,o())};i.onpointerup=i.onpointercancel=i.onlostpointercapture=l}function Jh(i,t){let e=null,n,s,r=()=>innerHeight*.2;i.onpointerdown=a=>{e===null&&(e=a.pointerId,i.setPointerCapture(e),n=a.clientX,s=a.clientY,t?Rt.aim={slot:t,x:0,y:0}:(Rt.fire=!0,Rt.ax=Rt.ay=0),a.preventDefault())},i.onpointermove=a=>{var h;if(a.pointerId!==e)return;let o=(a.clientX-n)/r(),l=(a.clientY-s)/r(),c=Math.hypot(o,l);c>1&&(o/=c,l/=c),c<.22&&(o=l=0),t?Rt.aim&&(Rt.aim.x=o,Rt.aim.y=l,(h=Rt.aim).moved||(h.moved=c>.3)):(Rt.ax=o,Rt.ay=l)},i.onpointerup=a=>{if(a.pointerId===e)if(e=null,t){let o=Rt.aim;Rt.aim=null,o&&!(o.moved&&!o.x&&!o.y)&&K?.cast(t,o.x,o.y)}else Rt.fire=!1},i.onpointercancel=()=>{e=null,t?Rt.aim=null:Rt.fire=!1}}H1();Jh(it("bA"),0);Jh(it("bS"),1);Jh(it("bU"),2);it("bR").querySelector("svg").innerHTML=ga.roll;it("bR").onpointerdown=i=>{K?.roll(),i.preventDefault()};var Qd=()=>{let i=s=>Kl.has(s),t=(i("KeyD")||i("ArrowRight")?1:0)-(i("KeyA")||i("ArrowLeft")?1:0),e=(i("KeyS")||i("ArrowDown")?1:0)-(i("KeyW")||i("ArrowUp")?1:0),n=Math.hypot(t,e)||1;Rt.mx=t/n,Rt.my=e/n};addEventListener("keydown",i=>{!K||i.repeat||i.target.tagName==="INPUT"||(Kl.add(i.code),Qd(),i.code==="Space"&&(Rt.fire=!0,Rt.ax=Rt.ay=0,i.preventDefault()),i.code==="KeyE"&&K.cast(1,0,0),i.code==="KeyR"&&K.cast(2,0,0),i.code.startsWith("Shift")&&K.roll(),i.code==="KeyF"&&!it("act").hidden&&it("act").click())});addEventListener("keyup",i=>{Kl.delete(i.code)&&(Qd(),i.code==="Space"&&(Rt.fire=!1))});addEventListener("blur",()=>{Kl.clear(),Rt.mx=Rt.my=0,Rt.fire=!1});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var gs=i=>{it("info").hidden=!0;for(let t of["home","lobby","end"])it(t).hidden=t!==i;it("hud").hidden=i!=="play",it("labels").hidden=i!=="play",document.body.classList.toggle("play",i==="play"),xa=i},xa="home",Wd,fi=(i,t="",e=3)=>{let n=it("banner");n.firstElementChild.textContent=i,n.lastElementChild.textContent=t,n.classList.add("on"),clearTimeout(Wd),Wd=setTimeout(()=>n.classList.remove("on"),e*1e3)},_a=i=>fi("",i,3),Xd=i=>(i=Math.max(0,Math.ceil(i)),(i/60|0)+":"+String(i%60).padStart(2,"0"));async function $h(){try{matchMedia("(pointer:coarse)").matches&&!document.fullscreenElement&&await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}try{tp=await navigator.wakeLock?.request("screen")}catch{}}var tp;document.addEventListener("visibilitychange",async()=>{if(rn.pace.calm(),!document.hidden&&K&&!K.over)try{tp=await navigator.wakeLock?.request("screen")}catch{}});function Kh(i,t){K?.end(),rn.clear(),it("banner").classList.remove("on"),it("shop").hidden=it("info").hidden=!0,K=new Xh(i,t),ya={},gs("play"),rn.pace.calm(4),rn.resize()}var V1={farm:i=>fi(wn[i].farm,`\xC9tape ${i+1} sur 4 : chasse, puis ach\xE8te une classe au ch\xE2teau`,4),prep:i=>fi("Pr\xE9paration","D\xE9pense ton or au ch\xE2teau",3),battle:i=>fi(wn[i].battle,"Combat 2 contre 2, sans retour en jeu",3.2),fight:()=>fi("Combattez !","",1.2),won:i=>{let t=K.seats[K.me].team;fi(i<0?"\xC9galit\xE9":i===t?"Bataille gagn\xE9e !":"Bataille perdue",i<0?"":i===t?"Votre cheval de bois part \xE0 l'attaque":"Un cheval de bois arrive : d\xE9fendez votre C\u0153ur",3.6),Zi(i===t?[523,659,784,1046]:[392,330,262])},horse:i=>{K.view.step!==ot.RESULT&&_a(i===K.seats[K.me].team?"Votre cheval de bois avance sur la route":"Un cheval de bois ennemi arrive !")},assault:()=>fi("Assaut final","Le C\u0153ur le plus ab\xEEm\xE9 perd",3.5),end:()=>{},boss:()=>{fi(te.boss.n+" est l\xE0 !","Au centre de la carte : l'\xE9quipe qui le tue gagne +25 % de d\xE9g\xE2ts pendant 2 min",4.5),Zi([196,185,175,165],.16)},bossDead:i=>{let t=i===K.seats[K.me].team;fi(t?"Colosse vaincu !":"Les "+Uh[i]+" ont tu\xE9 le Colosse",(t?"Ton \xE9quipe a":"Ils ont")+" +25 % de d\xE9g\xE2ts pendant 2 min",4),Zi(t?[523,659,784,1046]:[392,330,262])}},ya={},Ue=(i,t,e)=>{ya[i]!==t&&(ya[i]=t,e(t))};function W1(){let i=K.view;for(let t of i.events.splice(0)){rn.event(t,i,K.me);let[,e,n,s]=t;e==="m"?(V1[n]?.(s),(n==="farm"||n==="battle")&&Zi([392,523])):e==="v"&&n===K.me?pi(220,.1,"triangle",.1,90):e==="s"?Math.hypot(t[3]-rn.look.x,t[4]-rn.look.z)<11&&pi(520+t[8]*30,.09,"square",.022,260,"shot"):e==="d"&&n===K.me?pi(150,.12,"sawtooth",.07,70):e==="d"&&t[4]===K.me?pi(300,.05,"square",.025,180,"hit"):e==="g"&&t[5]===K.me?pi(880,.1,"square",.03,1320):e==="u"&&n===K.me?Zi([659,880],.08):e==="c"&&n===K.me?(Zi([523,659,784],.08),fi(Jt[s].n+" !",Jt[s].role,2.4),it("info").hidden=it("shop").hidden=!0):e==="c"&&K.seats[n].team===K.seats[K.me].team?_a(`${K.seats[n].name} devient ${Jt[s].n}`+(t[4]?` : ${Jt[s].cost} or`:"")):e==="b"&&K.seats[n].team===K.seats[K.me].team&&(Zi([600,900],.07),_a(`${n===K.me?"":K.seats[n].name+" : "}${nr[s].n} niveau ${t[4]} pour l'\xE9quipe`),ya.shop=null)}}function X1(){let i=K.view,t=i.heroes[K.me];if(!t)return;let e=Jt[t.cls],n=K.seats[K.me],s=i.g[n.team],r=i.step;Ue("pic",t.cls,h=>{it("mePic").src=ms[n.team][h],it("hud").style.setProperty("--team",je[n.team]),it("mePic").style.borderColor=wi[Hn(h)],it("meName").textContent=e.n,["bA","bS","bU"].forEach((f,u)=>it(f).querySelector("svg").innerHTML=ga[Hh[h][u]])}),Ue("xp",t.lvl+"|"+t.xp,()=>{it("xp").firstElementChild.style.width=t.xp+"%",it("xp").lastElementChild.textContent=t.lvl>=15?"Niveau max":"Niveau "+t.lvl}),Ue("gold",t.purse,h=>it("purse").querySelector("b").textContent=h);for(let h of[0,1]){let f=i.units.get(4+h),u=f?Math.ceil(f.hp/f.mhp*100):0;Ue("h"+h,u+"|"+i.g[h][0],()=>{let d=document.querySelector(".h"+h);d.firstElementChild.style.width=u+"%",d.lastElementChild.textContent=u+" %"+(i.g[h][0]?" \xB7 "+"\u2605".repeat(i.g[h][0]):"")})}Ue("clk",Xd(i.left),h=>{it("clock").firstElementChild.textContent=h,it("clock").classList.toggle("hurry",i.left<10)}),Ue("stg",i.stage+"|"+r,()=>it("clock").lastElementChild.textContent=["Pr\xEAts ?",`Farm ${i.stage+1}/4`,"Pr\xE9paration","Combat 2v2","Combat 2v2","Combat 2v2","Assaut final","Fin"][r]),t.cdS=Math.max(0,t.cdS),Ue("cd",Math.ceil(t.cdS),h=>{it("bS").lastElementChild.textContent=h||"",it("bS").classList.toggle("wait",h>0)}),Ue("cdf",Math.round((1-t.cdS/e.s.cd)*25)*4,h=>it("bS").firstElementChild.style.setProperty("--f",h>=100?0:h)),Ue("sup",t.sup,h=>{it("bU").firstElementChild.style.setProperty("--f",h),it("bU").classList.toggle("on",h>=100)});let a=K.my.cdR||0;Ue("cr",Math.ceil(a),h=>{it("bR").lastElementChild.textContent=h||"",it("bR").classList.toggle("wait",h>0)}),Ue("crf",Math.round((1-a/Sn.cd)*25)*4,h=>it("bR").firstElementChild.style.setProperty("--f",h>=100?0:h)),Ue("buff",s[5],h=>{it("buff").hidden=!h,it("buff").textContent="+25 % d\xE9g\xE2ts "+Xd(h)}),Ue("dead",t.dead>0?"Retour dans "+Math.ceil(t.dead):t.fl&128&&r===ot.FIGHT?"\xC9limin\xE9 : ton \xE9quipe continue":"",h=>it("deadMsg").textContent=h);let o=r===ot.PREP||r!==ot.END&&(r<ot.INTRO||r>ot.RESULT)&&!t.dead&&Math.abs(t.x-(n.team?zn:-zn))<10&&Math.abs(t.y)<8,l=!it("shop").hidden;l&&!o&&(it("shop").hidden=!0),cp=o,Ue("act",o&&!l,h=>{let f=it("act");f.hidden=!h,f.innerHTML="Boutique<small>Classes et am\xE9liorations</small>",f.onclick=()=>{it("shop").hidden=!1,ya.shop=null}}),it("info").hidden||Ue("sheet",[Yh,t.purse,s[1],s[5]>0,t.cls,t.has,t.lvl,o].join(),()=>lr(Yh)),it("shop").hidden||Ue("shop",s.join()+t.purse+r,()=>{let h=it("shop");h.innerHTML=`<h2><span><i class="coin"></i> ${t.purse} or pour toi</span><button class="x">Fermer</button></h2><button class="it cl"><img src="${ms[n.team][t.cls]}" alt=""><div>Changer de classe<small>12 classes \xE0 acheter, du rang C au rang S</small></div><b>Voir</b></button>`+nr.map((f,u)=>{let d=s[1+u],m=f.cost[d],b=!m||t.purse<m||u===3&&r!==ot.FARM&&r!==ot.ASSAULT;return`<button class="it" data-i="${u}" ${b?"disabled":""}><svg viewBox="0 0 24 24">${ga[f.ic]}</svg><div>${f.n}${d?" "+d:""}<small>${u===3&&r===ot.PREP?"Pendant le farm seulement":f.d}</small></div><b>${m?m+" or":"Max"}</b></button>`}).join(""),h.querySelector(".x").onclick=()=>{h.hidden=!0},h.querySelector(".cl").onclick=()=>{h.hidden=!0,lr(t.cls)};for(let f of h.querySelectorAll(".it:not(.cl)"))f.onclick=()=>K.order(3,+f.dataset.i)});let c=K.links.get(K.hostId);Ue("net",K.solo?"":K.host?"H\xF4te":De()-K.heard>1.5?"Connexion\u2026":c?.open?"Direct":"Relais",h=>Vh=h),Ue("fps",Vh+(Vh&&" \xB7 ")+Math.round(1e3/rn.pace.ft/5)*5+" i/s \xB7 \xD7"+rn.pace.pr.toFixed(1),h=>it("net").textContent=h)}var Vh="",or;function q1(){let i=it("map"),t=K.view.step>=ot.INTRO&&K.view.step<=ot.RESULT;if(i.style.visibility=t?"hidden":"",t)return;let e=i.getContext("2d");if(e.setTransform(2,0,0,2,0,0),e.imageSmoothingEnabled=!1,!or){or=document.createElement("canvas"),or.width=200,or.height=136;let r=or.getContext("2d");for(let a=0;a<34;a++)for(let o=0;o<50;o++){let l=Ke[a*50+o],c=a<12,h=a>21;r.fillStyle=l===1?c?"#237a45":h?"#3b2a38":"#8d8577":l===3?h?"#ff8a1f":"#4fc8f0":c?"#6fcf6a":h?"#8f6a72":a>15&&a<18?"#e9c98f":"#a4e066",r.fillRect(o*4,a*4,4,4)}}e.drawImage(or,0,0);let n=K.view,s=(r,a,o,l="#1b1330")=>{e.fillStyle=l,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a+1.6,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a,0,7),e.fill()};for(let r of n.units.values()){let a=te[r.key];r.key==="boss"?s(r,7,"#ff2f3f","#fff"):r.team===2?a.rk&&!a.extra&&s(r,1.6+a.rk,wi[a.rk]):r.key==="coeur"?s(r,6,je[r.team]):a.army&&s(r,r.key==="cheval"?6:2,je[r.team])}n.heroes.forEach((r,a)=>{let o=K.seats[a].team===K.seats[K.me].team;!r.dead&&(o||r.vis)&&s(r,4.5,je[K.seats[a].team],a===K.me?"#fff":void 0)})}function Y1(){K.over=!0,Rt.fire=!1;let i=K.view,t=i.p[3],e=K.seats[K.me].team;Zi(t===e?[523,659,784,1046,1318]:[440,392,330,262]),it("endTitle").textContent=t<0?"\xC9galit\xE9":t===e?"Victoire !":"D\xE9faite";let n=[0,1].map(o=>{let l=i.units.get(4+o);return l?Math.ceil(l.hp/l.mhp*100):0});it("endWhy").textContent=`C\u0153ur des Bleus : ${n[0]} %. C\u0153ur des Rouges : ${n[1]} %.`;let s=(o,l=1)=>{let c=-1,h=l-1;return i.heroes.forEach((f,u)=>{f[o]>h&&(h=f[o],c=u)}),c},r=["","","",""];[[s("gold"),"Roi du Butin"],[s("dmgOut"),"D\xE9molisseur"],[s("k"),"Terreur de l'ar\xE8ne"]].forEach(([o,l])=>{o>=0&&(r[o]||(r[o]=l))});let a=it("endTable");a.innerHTML='<div class="hd"><span></span><span>Joueur</span><span>Niveau</span><span>K.-O.</span><span>D\xE9g\xE2ts</span><span>Or</span></div>',[...i.heroes].sort((o,l)=>K.seats[o.id].team-K.seats[l.id].team||l.dmgOut-o.dmgOut).forEach(o=>{let l=document.createElement("div");K.seats[o.id].team&&(l.className="r"),l.innerHTML=`<img src="${ms[K.seats[o.id].team][o.cls]}" alt=""><span></span><span>${o.lvl}</span><span>${o.k}/${o.d}</span><span>${Math.round(o.dmgOut/1e3)}k</span><span>${o.gold}</span>`;let c=l.children[1];if(c.textContent=K.seats[o.id].name,r[o.id]){let h=document.createElement("small");h.textContent=r[o.id],c.append(h)}a.append(l)}),setTimeout(()=>{K?.over&&(gs("end"),ep())},1800)}var ep=()=>{let i=K?.solo||Se&&np();it("again").hidden=!i},jl=()=>[...Ht.j===null?[]:[Ht],...Ye.values()].sort((i,t)=>i.j-t.j||(i.id<t.id?-1:1)),np=()=>jl()[0]===Ht;function jh(){let i=[[],[]];return jl().slice(0,4).forEach((t,e)=>{let n=t.want===0||t.want===1?t.want:i[0].length<=i[1].length?0:1;i[n].length>1&&(n=1-n),i[n].push(t)}),i}function Z1(){let i=jh(),t=Kd.slice().sort(()=>Math.random()-.5),e=[];for(let n of[0,1])for(let s=0;s<2;s++){let r=i[n][s];e.push(r?{pid:r.id,name:r.name,team:n,human:1}:{pid:"bot"+e.length,name:t.pop(),team:n,human:0})}return e}var ds,ip=0;function sp(i,t){va(),jd=i,Ye=new Map,Ht.want=null,Ht.j=t?0:null;let e=De();Se=new Yl(i,Ht.id,$1,r=>{r&&(Se.send({t:"q"}),Ht.j!==null?Ei():ds||(ds=setTimeout(n,1500))),ps()});let n=()=>{if(ds=null,!(!Se||Ht.j!==null)){if(!Se.connected)return void(ds=setTimeout(n,800));if(!Ye.size&&De()-e<6)return Se.send({t:"q"}),void(ds=setTimeout(n,1e3));Ht.j=Math.max(-1,...[...Ye.values()].map(r=>r.j))+1,Ei(),ps()}};try{history.replaceState(null,"","#"+i)}catch{}it("codeBig").textContent=i;let s=Hd(0,"M");s.addData(qh()),s.make(),it("qr").innerHTML=s.createSvgTag({cellSize:4,margin:8,scalable:!0}),gs("lobby"),ps()}var qh=()=>location.href.split("#")[0].split("?")[0]+"#"+jd;function va(){if(clearTimeout(ds),ds=null,Se){Se.send({t:"bye"});let i=Se;setTimeout(()=>i.close(),200),Se=null}K?.end(),K=null,Ye=new Map,Ht.j=null}function Ei(){if(!Se||Ht.j===null)return;ip=De();let i={t:"p",n:Ht.name,j:Ht.j,w:Ht.want};K&&K.host&&!K.over&&(i.go={g:K.id,ep:K.ep,s:K.seats}),Se.send(i)}var J1=i=>Array.isArray(i)&&i.length===4&&i.every(t=>t&&typeof t.pid=="string"&&(t.team===0||t.team===1))?i.map(t=>({pid:t.pid.slice(0,20),name:$l(t.name),team:t.team,human:t.human?1:0})):null;function $1(i){let t=i.f;if(i.t==="q")return Ei();if(i.t==="bye")return Ye.delete(t),K?.hostId===t&&!K.host&&(K.heard=Math.min(K.heard,De()-5)),ps();let e=Ye.get(t);if(e&&(e.seen=De()),i.t==="p")return!e&&Ye.size>10?void 0:(Ye.set(t,{id:t,name:$l(i.n),j:Math.max(0,+i.j||0),want:i.w,seen:De()}),e||(Ei(),xa==="lobby"&&pi(520,.12,"triangle",.1,780),K?.host&&!K.over&&ap(t)),i.go&&qd(i.go,t),ps());if(i.t==="go")return qd(i,t);if(i.t==="rtc"){if(i.to===Ht.id&&K&&i.g===K.id){if(K.host&&!K.links.has(t))return;K.links.get(t)?.got(i)}return}K&&K.got(i,t)}function qd(i,t){let e=J1(i.s);if(!(!e||typeof i.g!="string")){if(K&&K.id===i.g)return JSON.stringify(e)!==JSON.stringify(K.seats)&&t===K.hostId&&(K.seats=e,K.me=e.findIndex(s=>s.pid===Ht.id)),K.adopt({ep:+i.ep||1,s:e},t);K&&K.host&&!K.over||rp===i.g||!e.some(n=>n.pid===Ht.id)||(Kh(e,{id:i.g,ep:+i.ep||1,host:!1,hostId:t}),$h())}}var rp;function ap(i){let t=Ye.get(i),e=K.seats.find(s=>s.pid===i);if(!e){if(e=K.seats.find(s=>!s.human)||K.seats.find(s=>s.human&&s.pid!==Ht.id&&!Ye.has(s.pid)),!e)return;e.pid=i,e.name=t.name,e.human=1}let n=K.sim.heroes[K.seats.indexOf(e)];n.inp=null,n.inN=0,n.tp=(n.tp+1)%1e3,K.links.get(i)?.end(),K.links.delete(i),K.link(i),Ei()}function op(){let i=Z1(),t=Zh(6),e={id:t,ep:1,host:!0,hostId:Ht.id};Se.send({t:"go",g:t,ep:1,s:i}),setTimeout(()=>Se?.send({t:"go",g:t,ep:1,s:i}),350),Kh(i,e),Ei(),$h()}function lp(){va();let i=Kd.slice().sort(()=>Math.random()-.5);Kh([{pid:Ht.id,name:Ht.name,team:0,human:1},...[0,1,1].map((t,e)=>({pid:"b"+e,name:i[e],team:t}))],{id:Zh(6),host:!0,hostId:Ht.id,solo:!0}),$h()}function ps(){if(xa==="end"&&ep(),xa!=="lobby")return;let i=jh(),t=jl(),e=Ht.j!==null&&t.indexOf(Ht)>3,n=np();for(let s of[0,1])it("t"+s).replaceChildren(...[0,1].map(r=>{let a=i[s][r],o=document.createElement("li"),l=document.createElement("img"),c=document.createElement("span"),h=document.createElement("small");return l.alt="",a?(l.src=ms[s][0],c.textContent=a.name,h.textContent=a===Ht?"Toi":Uh[s],c.append(h),o.append(l,c)):(o.className="free",c.textContent="Bot",h.textContent="Place libre",c.append(h),o.append(c)),o}));it("start").hidden=!n||e||!Se?.connected,it("swap").hidden=e,it("status").textContent=Se?.connected?Ht.j===null?"Recherche de la partie\u2026":e?"La partie est compl\xE8te.":n?t.length<2?Ht.j?"Personne ici : v\xE9rifie le code ou attends.":"Invite tes amis avec le code ou le QR code.":t.length+" joueurs. Lance quand vous \xEAtes pr\xEAts.":t[0].name+" lance la partie.":"Connexion en cours\u2026"}addEventListener("pagehide",()=>Se?.send({t:"bye"}));it("upright").onclick=()=>document.body.classList.add("up");var Qh=()=>{Ht.name=$l(it("name").value),Jd.set("rddName",Ht.name)};it("create").onclick=()=>{Qh(),sp(Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random()*23|0]).join(""),!0)};it("join").onclick=()=>{Qh();let i=it("code").value.toUpperCase().replace(/[^A-Z]/g,"");if(i.length!==4)return void(it("homeMsg").textContent="Le code a 4 lettres.");it("homeMsg").textContent="",sp(i,!1)};it("solo").onclick=()=>{Qh(),lp()};it("back").onclick=()=>{va(),tu(),gs("home")};it("swap").onclick=()=>{let i=jh();Ht.want=i[0].includes(Ht)?1:0,Ei(),ps()};it("start").onclick=op;it("share").onclick=async()=>{try{navigator.share?await navigator.share({title:"Royaumes des D\xF4mes Mini",url:qh()}):(await navigator.clipboard.writeText(qh()),it("share").textContent="Lien copi\xE9")}catch{}};it("again").onclick=()=>{K?.solo?lp():op()};it("endHome").onclick=()=>{va(),tu(),gs("home")};var Yd=0;it("quit").onclick=()=>{De()-Yd<3?(va(),tu(),gs("home")):(Yd=De(),_a("Touche encore \u2715 pour quitter la partie"))};var tu=()=>{try{history.replaceState(null,"",location.pathname+location.search)}catch{}},Jl=i=>String(i).replace(".",",")+" s";function K1(i,t,e){let n=[];i.dmg&&n.push(Math.round(i.dmg*t)+" d\xE9g\xE2ts"+(i.count?" par "+(i.unit||"fl\xE8che"):i.bombs?" par bombe":"")),i.back&&n.push("rena\xEEt avec "+Math.round(i.back*100)+" % de la vie"),i.dps&&n.push(Math.round(i.dps*t)+" d\xE9g\xE2ts par seconde pendant "+Jl(i.t)),i.heal&&n.push("soin de "+Math.round(i.heal*100)+" % de la vie"+(i.k==="drain"?" par ennemi touch\xE9":"")),i.steal&&n.push("rend "+Math.round(i.steal*100)+" % des d\xE9g\xE2ts en vie"),i.stun&&n.push("\xE9tourdit "+Jl(i.stun)),n.push(e===0?"toutes les "+Jl(i.cd):e===1?"recharge : "+Jl(i.cd):"se charge en touchant les ennemis");let s=n.join(" \xB7 ");return s[0].toUpperCase()+s.slice(1)}var Yh=0,cp=!1;function lr(i){let t=K&&xa==="play"?K:null,e=t?.view.heroes[t.me],n=e?.cls===i,s=e?t.seats[t.me].team:0,r=e&&t.view.g[s],a=n?(1+.05*(e.lvl-1))*(1+.08*r[1])*(r[5]?1+li.bonus:1):1,o=Jt[i],l=it("info");Yh=i;let c=d=>e?e.has>>d&1:d===0,h=d=>c(d)?"\u2713":Jt[d].cost,f=e?n?'<button class="buy" disabled>Ta classe</button>':cp?c(i)?'<button class="buy">Choisir<small>D\xE9j\xE0 pay\xE9e</small></button>':e.purse<o.cost?`<button class="buy" disabled>${o.cost} or<small>Il manque ${o.cost-e.purse} or</small></button>`:`<button class="buy">Acheter<small>${o.cost} or</small></button>`:`<button class="buy" disabled>${c(i)?"D\xE9j\xE0 \xE0 toi":o.cost+" or"}<small>\xC0 choisir au ch\xE2teau</small></button>`:"";l.innerHTML=`<div class="box"><h2><span>${o.n} <small>Rang ${Nh[o.rk]} \xB7 ${o.role} \xB7 ${o.hp} de vie au niveau 1</small></span>${e?`<span class="gold"><i class="coin"></i> ${e.purse}</span>`:""}<button class="x">Fermer</button></h2><div class="side"><div class="all">`+Oh.map((d,m)=>`<span style="color:${wi[m]}">${Nh[m]}</span>`+d.map(b=>`<button data-i="${b}" aria-label="${Jt[b].n}" class="${b===i?"on":""}${e&&!c(b)&&e.purse<Jt[b].cost?" far":""}"><img src="${ms[s][b]}" alt=""><b>${h(b)}</b></button>`).join("")).join("")+`</div>${f}</div><div>`+[["Attaque",o.atk,"#ff5340"],["Sort",o.s,"#3f8fff"],["Super",o.u,"#6b5a9a"]].map(([d,m,b],g)=>`<div class="mv"><i style="background:${b}"><svg viewBox="0 0 24 24">${ga[Hh[i][g]]}</svg></i><div><b>${d} : ${m.n}</b><small>${m.d}</small><em>${K1(m,a,g)}</em></div></div>`).join("")+"</div></div>",l.hidden=!1,l.querySelector(".x").onclick=()=>{l.hidden=!0};for(let d of l.querySelectorAll(".all button"))d.onclick=()=>lr(+d.dataset.i);let u=l.querySelector(".buy:not(:disabled)");u&&(u.onclick=()=>{u.disabled=!0,K.order(4,i)})}it("info").onclick=i=>{i.target===it("info")&&(it("info").hidden=!0)};it("infoBtn").onclick=()=>lr(0);it("mePicB").onclick=()=>{let i=K?.view.heroes[K.me];i&&lr(i.cls)};function j1(){it("pick").replaceChildren(...Oh.flat().map(i=>{let t=document.createElement("button");return t.innerHTML=`<img src="${ms[0][i]}" alt="${Jt[i].n}">`,t.onclick=()=>lr(i),t}))}var Zd=De(),Wh=0;function hp(){requestAnimationFrame(hp);let i=De(),t=Math.min(.1,i-Zd);Zd=i,Wh+=t;let e=Wh>.1;if(e&&(Wh=0),Se&&e){if(i-ip>1&&(Ei(),K?.host&&!K.over&&!K.solo))for(let a of jl())a!==Ht&&!K.seats.some(o=>o.pid===a.id)&&ap(a.id);for(let[a,o]of Ye)i-o.seen>8&&(Ye.delete(a),ps())}if(!K||it("hud").hidden||(K.tick(t),!K))return;let n=K.view,s=n.heroes[K.me];if(!s)return;W1();let r=null;if(Rt.aim||Rt.fire&&(Rt.ax||Rt.ay)){let a=Jt[s.cls],o=Rt.aim?Rt.aim.slot===1?a.s:a.u:a.atk,l=o.range||o.dist||o.r||2,c=Rt.aim?Rt.aim.x:Rt.ax,h=Rt.aim?Rt.aim.y:Rt.ay;if(["guard","titan","stealth","nova","taunt","wall","sum","rage","whirl","drain","dome","judge","rebirth","rewind"].includes(o.k))r={x:s.x,y:s.y,r:o.r||1.6};else{if(!c&&!h){let m=K.auto(l);c=Math.cos(m.a)*m.d/l,h=Math.sin(m.a)*m.d/l}let u=Math.atan2(h,c),d=Math.min(1,Math.hypot(c,h))*l;r=["zone","jump","meteor","barrage"].includes(o.k)?{x:s.x+Math.cos(u)*d,y:s.y+Math.sin(u)*d,r:o.r,a:u,len:d,w:.25}:{a:u,len:l,w:o.k==="melee"?1.6:(o.count||1)>1?2.2:1}}}rn.frame(n,K.me,K.seats,t,r),e&&(X1(),q1()),n.step===ot.END&&!K.over&&(rp=K.id,Y1())}(async()=>{try{await document.fonts?.load("20px Lilita")}catch{}try{rn=new zl(it("c"),it("labels")),ms=[0,1].map(t=>rn.portraits(Jt.length,t))}catch(t){it("load").textContent="Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.",console.error(t);return}it("name").value=Ht.name,j1();let i=location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g,"");i.length===4&&(it("code").value=i,it("join").classList.add("big"),it("homeMsg").textContent="\xC9cris ton pseudo, puis \xAB Rejoindre \xBB."),window.RDD_SOLO&&(it("create").hidden=it("joinRow").hidden=!0,it("solo").className="big"),it("load").remove(),gs("home"),hp(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__g={get G(){return K},R:rn,me:Ht,pad:Rt,get peers(){return Ye}})})();})();
