(()=>{var es={x:0,y:60,hw:15,hh:11},Dn=43,wp=["#########################","##.......#.......#...oo..","#...oo......oo......#oo..","#...oo...#..oo...#.......","#........##......##...#..","#..##.......##........##.","#......oo....#..oo.......","#......oo........o..oo...","#...#..........#....oo..#","#...##....oo...##.......#","#.........oo.......#...~~","#......#........oo.##..~~","#####..##..###..oo.....##","#....#...............#...","#....#......oo...........","#.....................oo.","#........................","#........................","#.....................oo.","#....#......oo...........","#....#...............#...","#####..##..###..oo.....##","#......#........oo.##....","#.....~~..oo.......#.....","#.....~~..oo...##......##","#...#..........#..~~....#","#......oo.........~~.oo..","#..##..oo....#.......oo..","#.......#...~~..oo.......","#...oo..##..~~..oo..#..~~","#...oo..............##.~~","#.....~~...##..#.........","##....~~........#....oo..","#########################"],Ke=new Uint8Array(2700).fill(9),Mu={".":0,"#":1,o:2,"~":3};wp.forEach((i,t)=>{for(let e=0;e<25;e++)Ke[t*50+e]=Ke[t*50+49-e]=Mu[i[e]]});{let i=(es.x-es.hw-1- -50)/2|0,t=(es.y-es.hh-1- -34)/2|0;["################","#..............#","#...o......o...#","#..oo.#..#.oo..#","#..............#","#....#....#....#","#....#....#....#","#..............#","#..oo.#..#.oo..#","#...o......o...#","#..............#","################"].forEach((n,s)=>[...n].forEach((r,a)=>{Ke[(t+s)*50+i+a]=Mu[r]}))}var bn=(i,t)=>{let e=Math.floor((i- -50)/2),n=Math.floor((t- -34)/2);return e<0||n<0||e>=50||n>=54?9:Ke[n*50+e]},$n=i=>i===1||i===3||i===9,Ta=(i,t)=>bn(i,t)===2,bu=i=>i<-10?0:i>10?1:-1;function je(i,t){for(let e=0;e<2;e++){let n=Math.floor((i.x-t- -50)/2),s=Math.floor((i.x+t- -50)/2),r=Math.floor((i.y-t- -34)/2),a=Math.floor((i.y+t- -34)/2),o=!1;for(let l=r;l<=a;l++)for(let c=n;c<=s;c++){let f=c<0||l<0||c>=50||l>=54?9:Ke[l*50+c];if(!$n(f))continue;let d=-50+c*2,h=-34+l*2,u=Math.max(d,Math.min(i.x,d+2)),m=Math.max(h,Math.min(i.y,h+2)),y=i.x-u,g=i.y-m,_=Math.hypot(y,g);if(_>=t)continue;if(o=!0,_>1e-4){i.x=u+y/_*t,i.y=m+g/_*t;continue}let b=i.x-d,x=d+2-i.x,M=i.y-h,R=h+2-i.y,E=Math.min(b,x,M,R);E===b?i.x=d-t:E===x?i.x=d+2+t:E===M?i.y=h-t:i.y=h+2+t}if(!o)break}return i}function Tp(i,t,e,n,s=.55){let r=Math.hypot(e-i,n-t);if(r<.1)return!0;let a=(e-i)/r,o=(n-t)/r;for(let l=0;l<r;l+=.7)for(let c of[-s,s])if($n(bn(i+a*l-o*c,t+o*l+a*c)))return!1;return!0}var ys=(i,t,e,n)=>{let s=Math.hypot(e-i,n-t);for(let r=.5;r<s;r+=.6){let a=bn(i+(e-i)*r/s,t+(n-t)*r/s);if(a===1||a===9)return!1}return!0},dr=new Map,oc=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function Ep(i){let t=dr.get(i);if(t)return t;dr.size>160&&dr.delete(dr.keys().next().value),t=new Int16Array(2700).fill(-1),t[i]=0;let e=[i];for(let n=0;n<e.length;n++){let s=e[n],r=s%50,a=s/50|0;for(let o=0;o<4;o++){let l=r+oc[o][0],c=a+oc[o][1];if(l<0||c<0||l>=50||c>=54)continue;let f=c*50+l;t[f]<0&&!$n(Ke[f])&&(t[f]=t[s]+1,e.push(f))}}return dr.set(i,t),t}function Su(i,t,e,n,s){if(Tp(i,t,e,n)){let u=Math.hypot(e-i,n-t)||1;return s.x=(e-i)/u,s.y=(n-t)/u,s}let r=Math.floor((n- -34)/2)*50+Math.floor((e- -50)/2),a=Ep(r),o=Math.floor((i- -50)/2),l=Math.floor((t- -34)/2),c=1e9,f=e,d=n;for(let[u,m]of oc){let y=o+u,g=l+m;if(y<0||g<0||y>=50||g>=54)continue;let _=a[g*50+y];if(_<0||u&&m&&($n(Ke[l*50+y])||$n(Ke[g*50+o])))continue;let b=_+(u&&m?.4:0);b<c&&(c=b,f=-50+y*2+1,d=-34+g*2+1)}let h=Math.hypot(f-i,d-t)||1;return s.x=(f-i)/h,s.y=(d-t)/h,s}function Ea(i,t,e,n,s=1.2){let r=null,a=1e9,o=0;for(let l of e){let c=Math.hypot(l.x-i,l.y-t)-l.r,f=c-(l.hero?1:0);c<n+s&&f<a&&ys(i,t,l.x,l.y)&&(a=f,r=l,o=c)}return r&&{a:Math.atan2(r.y-t,r.x-i),d:Math.min(n,Math.hypot(r.x-i,r.y-t)),u:r.u||r,gap:o}}var Aa=class{constructor(t=1){this.max=Math.min(t,2.75),this.min=Math.min(t,1.25),this.pr=this.max,this.ft=16.7,this.last=[16.7,16.7],this.calm(),this.slow=this.fast=0,this.trial=null,this.hold=0,this.wait=20,this.lock=90}calm(t=3){this.rest=Math.max(this.rest||0,t)}step(t){if(this.rest>0)return this.rest-=t,this.ft=16.7,!1;let e=Math.min(t*1e3,100),[n,s]=this.last;this.last=[s,e];let r=Math.max(Math.min(n,s),Math.min(Math.max(n,s),e));if(this.ft+=(r-this.ft)*Math.min(1,t*2),this.hold-=t,this.trial){if((this.trial.t-=t)>0)return!1;let{pr:a,ft:o}=this.trial,l=this.ft>o*.9;return l&&this.pr>this.min?(this.pr=this.min,this.trial={pr:a,ft:o,t:2},!0):(this.trial=null,this.slow=this.fast=0,l?(this.hold=this.lock,this.lock*=3,this.pr=a,!0):!1)}return this.ft>21?(this.slow+=t,this.fast=0):this.ft<18.5?(this.fast+=t,this.slow=0):this.slow=this.fast=0,this.slow>1.5&&this.hold<=0&&this.pr>this.min?(this.trial={pr:this.pr,ft:this.ft,t:2.5},this.pr=Math.max(this.min,this.pr*.75),this.slow=0,this.raised&&(this.wait=Math.min(240,this.wait*3)),this.raised=!1,!0):this.fast>this.wait&&this.pr<this.max?(this.pr=Math.min(this.max,this.pr*1.2),this.fast=0,this.raised=!0,!0):!1}};var af=0,Xc=1,of=2;var Kr=1,lf=2,Ks=3,Gi=0,ze=1,ri=2,hs=0,js=1,qc=2,Yc=3,Zc=4,cf=5;var us=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,$c=204,Jc=205,_f=206,yf=207,vf=208,Mf=209,bf=210,Sf=211,wf=212,Tf=213,Ef=214,so=0,ro=1,ao=2,Fs=3,oo=4,lo=5,co=6,ho=7,Wo=0,Af=1,Rf=2,ai=0,Kc=1,jc=2,Qc=3,th=4,eh=5,nh=6,ih=7;var sh=300,Mi=301,Vi=302,jr=303,Qr=304,uo=1e3,jn=1001,fo=1002,Me=1003,Xo=1004;var rh=1005;var Qe=1006,Cf=1007;var fs=1008;var rn=1009,ah=1010,oh=1011,Qs=1012,qo=1013,Gn=1014,mn=1015,Vn=1016,Yo=1017,Zo=1018,ds=1020,lh=35902,ch=35899,hh=1021,uh=1022,Wn=1023,ei=1026,oi=1027,$o=1028,Jo=1029,Wi=1030,Ko=1031;var jo=1033,ta=33776,ea=33777,na=33778,ia=33779,Qo=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,al=37488,ol=37489,sa=37490,ll=37491,cl=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,xl=37816,_l=37817,yl=37818,vl=37819,Ml=37820,bl=37821,Sl=36492,wl=36494,Tl=36495,El=36283,Al=36284,ra=36285,Rl=36286;var Sr=2300,po=2301,no=2302,Uc=2303,Fc=2400,Oc=2401,kc=2402;var If=3200;var Cl=0,Pf=1,bi="",hn="srgb",wr="srgb-linear",Tr="linear",oe="srgb";var io=7680;var Lf=519,Df=512,Nf=513,Uf=514,fh=515,Ff=516,Of=517,dh=518,ph=519,kf=35044,mh=35048;var gh="300 es",wn=2e3,Os=2001;function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rp.Float16Array=Float16Array);function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=Er("canvas");return i.style.display="block",i}var wu={},ks=null;function xh(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=zf(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=zf(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in wu||(wu[t]=!0,Ft(...i))}function Hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gf={[so]:so,[ao]:co,[oo]:oo,[Fs]:lo,[ro]:ro,[co]:ao,[ho]:ho,[lo]:Fs},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,mo=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Ip(i,t){return(i%t+t)%t}function cc(i,t,e){return(1-e)*i+e*t}function Il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wh=class wh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;var Mt=wh,tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==u||f!==m){let g=l*h+c*u+f*m+d*y;g<0&&(h=-h,u=-u,m=-m,y=-y,g=-g);let _=1-o;if(g<.9995){let b=Math.acos(g),x=Math.sin(b);_=Math.sin(_*b)/x,o=Math.sin(o*b)/x,l=l*_+h*o,c=c*_+u*o,f=f*_+m*o,d=d*_+y*o}else{l=l*_+h*o,c=c*_+u*o,f=f*_+m*o,d=d*_+y*o;let b=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=b,c*=b,f*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+f*d+l*u-c*h,t[e+1]=l*m+f*h+c*d-o*u,t[e+2]=c*m+f*u+o*h-l*d,t[e+3]=f*m-o*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"YXZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"ZXY":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"ZYX":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"YZX":this._x=h*f*d+c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d-h*u*m;break;case"XZY":this._x=h*f*d-c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d+h*u*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var F=Th,hc=new F,Tu=new tn,Eh=class Eh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],m=n[8],y=s[0],g=s[3],_=s[6],b=s[1],x=s[4],M=s[7],R=s[2],E=s[5],p=s[8];return r[0]=a*y+o*b+l*R,r[3]=a*g+o*x+l*E,r[6]=a*_+o*M+l*p,r[1]=c*y+f*b+d*R,r[4]=c*g+f*x+d*E,r[7]=c*_+f*M+d*p,r[2]=h*y+u*b+m*R,r[5]=h*g+u*x+m*E,r[8]=h*_+u*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,m=e*d+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-f*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eh.prototype.isMatrix3=!0;var kt=Eh,uc=new kt,Eu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ee=Dp();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Er("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Up=0,dc=new F,nn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=Qe,a=fs,o=Wn,l=rn,c=i.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=tr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uo:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uo:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=sh;nn.DEFAULT_ANISOTROPY=1;var Ah=class Ah{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],m=l[9],y=l[2],g=l[6],_=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,M=(u+1)/2,R=(_+1)/2,E=(f+h)/4,p=(d+y)/4,v=(m+g)/4;return x>M&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=p/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=v/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-y)/b,this.z=(h-f)/b,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ah.prototype.isVector4=!0;var ue=Ah,xo=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vo=class Vo{constructor(t,e,n,s,r,a,o,l,c,f,d,h,u,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,d,h,u,m,y,g)}set(t,e,n,s,r,a,o,l,c,f,d,h,u,m,y,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=f,_[10]=d,_[14]=h,_[3]=u,_[7]=m,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,m=o*f,y=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,m=c*f,y=c*d;e[0]=h+y*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,m=c*f,y=c*d;e[0]=h-y*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*f,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,u=a*d,m=o*f,y=o*d;e[0]=l*f,e[4]=m*c-u,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,m=o*l,y=o*c;e[0]=l*f,e[4]=y-h*d,e[8]=m*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*d+m,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*l,u=a*c,m=o*l,y=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+y,e[5]=a*f,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*f,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ri.crossVectors(n,ln),Ri.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ri.crossVectors(n,ln)),Ri.normalize(),Ra.crossVectors(ln,Ri),s[0]=Ri.x,s[4]=Ra.x,s[8]=ln.x,s[1]=Ri.y,s[5]=Ra.y,s[9]=ln.y,s[2]=Ri.z,s[6]=Ra.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],m=n[2],y=n[6],g=n[10],_=n[14],b=n[3],x=n[7],M=n[11],R=n[15],E=s[0],p=s[4],v=s[8],A=s[12],S=s[1],C=s[5],P=s[9],L=s[13],U=s[2],B=s[6],q=s[10],O=s[14],Y=s[3],W=s[7],Q=s[11],yt=s[15];return r[0]=a*E+o*S+l*U+c*Y,r[4]=a*p+o*C+l*B+c*W,r[8]=a*v+o*P+l*q+c*Q,r[12]=a*A+o*L+l*O+c*yt,r[1]=f*E+d*S+h*U+u*Y,r[5]=f*p+d*C+h*B+u*W,r[9]=f*v+d*P+h*q+u*Q,r[13]=f*A+d*L+h*O+u*yt,r[2]=m*E+y*S+g*U+_*Y,r[6]=m*p+y*C+g*B+_*W,r[10]=m*v+y*P+g*q+_*Q,r[14]=m*A+y*L+g*O+_*yt,r[3]=b*E+x*S+M*U+R*Y,r[7]=b*p+x*C+M*B+R*W,r[11]=b*v+x*P+M*q+R*Q,r[15]=b*A+x*L+M*O+R*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],m=t[3],y=t[7],g=t[11],_=t[15],b=l*u-c*h,x=o*u-c*d,M=o*h-l*d,R=a*u-c*f,E=a*h-l*f,p=a*d-o*f;return e*(y*b-g*x+_*M)-n*(m*b-g*R+_*E)+s*(m*x-y*R+_*p)-r*(m*M-y*E+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],m=t[12],y=t[13],g=t[14],_=t[15],b=e*o-n*a,x=e*l-s*a,M=e*c-r*a,R=n*l-s*o,E=n*c-r*o,p=s*c-r*l,v=f*y-d*m,A=f*g-h*m,S=f*_-u*m,C=d*g-h*y,P=d*_-u*y,L=h*_-u*g,U=b*L-x*P+M*C+R*S-E*A+p*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*L-l*P+c*C)*B,t[1]=(s*P-n*L-r*C)*B,t[2]=(y*p-g*E+_*R)*B,t[3]=(h*E-d*p-u*R)*B,t[4]=(l*S-a*L-c*A)*B,t[5]=(e*L-s*S+r*A)*B,t[6]=(g*M-m*p-_*x)*B,t[7]=(f*p-h*M+u*x)*B,t[8]=(a*P-o*S+c*v)*B,t[9]=(n*S-e*P-r*v)*B,t[10]=(m*E-y*M+_*b)*B,t[11]=(d*M-f*E-u*b)*B,t[12]=(o*A-a*C-l*v)*B,t[13]=(e*C-n*A+s*v)*B,t[14]=(y*x-m*R-g*b)*B,t[15]=(f*R-d*x+h*b)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,m=r*d,y=a*f,g=a*d,_=o*d,b=l*c,x=l*f,M=l*d,R=n.x,E=n.y,p=n.z;return s[0]=(1-(y+_))*R,s[1]=(u+M)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(h+_))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+x)*p,s[9]=(g-b)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,f=1/o,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===wn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Os)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===wn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Os)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Vo.prototype.isMatrix4=!0;var se=Vo,Ms=new F,Nn=new se,Fp=new F(0,0,0),Op=new F(1,1,1),Ri=new F,Ra=new F,ln=new F,Ru=new se,Cu=new tn,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,Iu=new F,bs=new tn,pi=new se,Ca=new F,pr=new F,Bp=new F,zp=new tn,Pu=new F(1,0,0),Lu=new F(0,1,0),Du=new F(0,0,1),Nu={type:"added"},Hp={type:"removed"},Ss={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0,sn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new zn,n=new tn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new kt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Lu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Lu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(pr,Ca,this.up):pi.lookAt(Ca,pr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(pi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=t}};sn.DEFAULT_UP=new F(0,1,0);var ti=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),_=this._getHandJoint(c,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ns={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Ip(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xc(a,r,t+1/3),this.g=xc(a,r,t),this.b=xc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ee.workingToColorSpace(Xe.copy(this),t),Math.round(jt(Xe.r*255,0,255))*65536+Math.round(jt(Xe.g*255,0,255))*256+Math.round(jt(Xe.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=hn){ee.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(ns),Un.s===0&&(Un.h=ns.h),ns.s===0&&(ns.h=Un.h);let n=cc(Un.h,ns.h,e),s=cc(Un.s,ns.s,e),r=cc(Un.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Vt;Vt.NAMES=Vf;var Hs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new F,mi=new F,_c=new F,gi=new F,ws=new F,Ts=new F,Uu=new F,yc=new F,vc=new F,Mc=new F,bc=new ue,Sc=new ue,wc=new ue,Cr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),mi.subVectors(n,e),_c.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(mi),l=Fn.dot(_c),c=mi.dot(mi),f=mi.dot(_c),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,m=(a*f-o*l)*h;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return bc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),bc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(wc,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),mi.subVectors(t,e),Fn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Fn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),yc.subVectors(t,n);let l=ws.dot(yc),c=Ts.dot(yc);if(l<=0&&c<=0)return e.copy(n);vc.subVectors(t,s);let f=ws.dot(vc),d=Ts.dot(vc);if(f>=0&&d<=f)return e.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ws,a);Mc.subVectors(t,r);let u=ws.dot(Mc),m=Ts.dot(Mc);if(m>=0&&u<=m)return e.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ts,o);let g=f*m-u*d;if(g<=0&&d-f>=0&&u-m>=0)return Uu.subVectors(r,s),o=(d-f)/(d-f+(u-m)),e.copy(s).addScaledVector(Uu,o);let _=1/(g+y+h);return a=y*_,o=h*_,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mr),Pa.subVectors(this.max,mr),Es.subVectors(t.a,mr),As.subVectors(t.b,mr),Rs.subVectors(t.c,mr),!Tc(Vp,Es,As,Rs,Pa)))return!1;Ci.subVectors(As,Es),Ii.subVectors(Rs,As),is.subVectors(Es,Rs);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-is.z,is.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,is.z,0,-is.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-is.y,is.x,0];return Tc(e,Es,As,Rs,Pa)?(La.crossVectors(Ci,Ii),e=[La.x,La.y,La.z],Tc(e,Es,As,Rs,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,Ia=new ii,Es=new F,As=new F,Rs=new F,Ci=new F,Ii=new F,is=new F,mr=new F,Pa=new F,La=new F,ss=new F,Vp=[1,0,0,0,1,0,0,0,1];function Tc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),f=n.dot(ss);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Re=new F,Da=new Mt,Wp=0,Bn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}};var Ir=class extends Bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xp=new ii,gr=new F,Ec=new F,Li=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Ec)),this.expandByPoint(gr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,Sn=new se,Ac=new sn,Cs=new F,cn=new ii,xr=new ii,Jn=new F,Na=new F,Ua=new F,Pe=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,cn.min),Ua.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Na.addVectors(cn.min,xr.min),Ua.addVectors(cn.max,xr.max),cn.expandByPoint(Na),cn.expandByPoint(Ua)):(cn.expandByPoint(xr.min),cn.expandByPoint(xr.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Jn.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),Jn.add(Cs)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new F,l[A]=new F;let f=new F,d=new F,h=new F,u=new Mt,m=new Mt,y=new Mt,g=new F,_=new F;function b(A,S,C){c[A]=c[S]=c[C]=1,f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,C),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),y.fromBufferAttribute(r,C),d.sub(f),h.sub(f),m.sub(u),y.sub(u);let P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(P),_.copy(h).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(P),o[A].add(g),o[S].add(g),o[C].add(g),l[A].add(_),l[S].add(_),l[C].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,S=x.length;A<S;++A){let C=x[A],P=C.start,L=C.count;for(let U=P,B=Math.min(t.count,P+L);U<B;U+=3)b(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new F,R=new F,E=new F,p=new F;function v(A){E.fromBufferAttribute(s,A),p.copy(E);let S=o[A];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),R.crossVectors(p,S);let P=R.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,S=n.count;A<S;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,f=new F,d=new F;if(t)for(let h=0,u=t.count;h<u;h+=3){let m=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*f;for(let _=0;_<f;_++)h[m++]=c[u++]}return new Bn(h,f,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rc=new F,Yp=new F,Zp=new kt,kn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rc.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$p=0,Di=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=js,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Jc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new F,Cc=new F,Fa=new F,Oa=new F,yo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),f=Math.abs(1-a*a),d,h,u,m;if(f>0)if(d=a*l-o,h=a*o-l,m=r*f,d>=0)if(h>=-m)if(h<=m){let y=1/f;d*=y,h*=y,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cc).addScaledVector(Fa,h),u}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=t.x-a.x,h=t.y-a.y,u=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,_=n.x-a.x,b=n.y-a.y,x=n.z-a.z,M=Math.abs(l),R=Math.abs(c),E=Math.abs(f),p,v,A,S,C,P,L,U,B,q,O,Y;if(M>=R&&M>=E?(A=l,P=d,B=m,Y=_,l>=0?(p=c,v=f,S=h,C=u,L=y,U=g,q=b,O=x):(p=f,v=c,S=u,C=h,L=g,U=y,q=x,O=b)):R>=E?(A=c,P=h,B=y,Y=b,c>=0?(p=f,v=l,S=u,C=d,L=g,U=m,q=x,O=_):(p=l,v=f,S=d,C=u,L=m,U=g,q=_,O=x)):(A=f,P=u,B=g,Y=x,f>=0?(p=l,v=c,S=d,C=h,L=m,U=y,q=_,O=b):(p=c,v=l,S=h,C=d,L=y,U=m,q=b,O=_)),A===0)return null;let W=p/A,Q=v/A,yt=1/A,bt=S-W*P,Bt=C-Q*P,K=L-W*B,xt=U-Q*B,wt=q-W*Y,Pt=O-Q*Y,_t=wt*xt-Pt*K,Wt=bt*Pt-Bt*wt,Ee=K*Bt-xt*bt;if(s){if(_t<0||Wt<0||Ee<0)return null}else if((_t<0||Wt<0||Ee<0)&&(_t>0||Wt>0||Ee>0))return null;let Lt=_t+Wt+Ee;if(Lt===0)return null;let le=yt*(_t*P+Wt*B+Ee*Y);return(Lt>0?le<0:le>0)?null:this.at(le/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fu=new se,rs=new yo,ka=new Li,Ou=new F,Ba=new F,za=new F,Ha=new F,ku=new F,Bu=new F,zu=new F,Ga=new Mt,Va=new Mt,Wa=new Mt,Ic=new ue,Xa=new ue,Hu=new F,qa=new F,be=class extends sn{constructor(t=new Pe,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xa.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Ic.fromBufferAttribute(a[c],e),o?Xa.addScaledVector(Ic,d):Xa.addScaledVector(Ic.sub(n),d))}n.add(Xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(ka.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ka,Ou)===null||rs.origin.distanceToSquared(Ou)>(t.far-t.near)**2))&&(Fu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Fu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],_=a[g.materialIndex],b=Math.max(g.start,u.start),x=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=b,R=x;M<R;M+=3){let E=o.getX(M),p=o.getX(M+1),v=o.getX(M+2);s=Ya(this,_,t,n,c,f,d,E,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=m,_=y;g<_;g+=3){let b=o.getX(g),x=o.getX(g+1),M=o.getX(g+2);s=Ya(this,a,t,n,c,f,d,b,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],_=a[g.materialIndex],b=Math.max(g.start,u.start),x=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=b,R=x;M<R;M+=3){let E=M,p=M+1,v=M+2;s=Ya(this,_,t,n,c,f,d,E,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=m,_=y;g<_;g+=3){let b=g,x=g+1,M=g+2;s=Ya(this,a,t,n,c,f,d,b,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jp(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ba),i.getVertexAttribute("position",l,za),i.getVertexAttribute("position",c,Ha);let f=Jp(i,t,e,n,Ba,za,Ha,Hu);if(f){let d=new F;Cr.getBarycoord(Hu,Ba,za,Ha,d),s&&(i.getVertexAttribute("uv",o,Ga),i.getVertexAttribute("uv",l,Va),i.getVertexAttribute("uv",c,Wa),f.uv=new Mt().addScaledVector(Ga,d.x).addScaledVector(Va,d.y).addScaledVector(Wa,d.z)),r&&(i.getVertexAttribute("uv1",o,Ga),i.getVertexAttribute("uv1",l,Va),i.getVertexAttribute("uv1",c,Wa),f.uv1=new Mt().addScaledVector(Ga,d.x).addScaledVector(Va,d.y).addScaledVector(Wa,d.z)),a&&(i.getVertexAttribute("normal",o,ku),i.getVertexAttribute("normal",l,Bu),i.getVertexAttribute("normal",c,zu),f.normal=new F().addScaledVector(ku,d.x).addScaledVector(Bu,d.y).addScaledVector(zu,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Cr.getNormal(Ba,za,Ha,h.normal),f.face=h,f.barycoord=d}return f}var Lr=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,f=Me,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new se,Gu=new se,Za=[],Vu=new ii,Kp=new se,_r=new be,yr=new Li,Gs=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Vu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),yr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Gu.multiplyMatrices(n,Is),_r.matrixWorld=Gu,_r.raycast(t,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,$o,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new Li,jp=new Mt(.5,.5),$a=new F,Ni=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],m=r[8],y=r[9],g=r[10],_=r[11],b=r[12],x=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,u-f,_-m,R-b).normalize(),s[1].setComponents(c+a,u+f,_+m,R+b).normalize(),s[2].setComponents(c+o,u+d,_+y,R+x).normalize(),s[3].setComponents(c-o,u-d,_-y,R-x).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,u-h,_-g,R-M).normalize();else if(s[4].setComponents(c-l,u-h,_-g,R-M).normalize(),e===wn)s[5].setComponents(c+l,u+h,_+g,R+M).normalize();else if(e===Os)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=jp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new se,vo=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Wu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Nr=class extends nn{constructor(t=[],e=Mi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var vi=class extends nn{constructor(t,e,n=Gn,s,r,a,o=Me,l=Me,c,f=ei,d=1){if(f!==ei&&f!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends vi{constructor(t,e=Gn,n=Mi,s,r,a=Me,o=Me,l,c=ei){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function m(y,g,_,b,x,M,R,E,p,v,A){let S=M/p,C=R/v,P=M/2,L=R/2,U=E/2,B=p+1,q=v+1,O=0,Y=0,W=new F;for(let Q=0;Q<q;Q++){let yt=Q*C-L;for(let bt=0;bt<B;bt++){let Bt=bt*S-P;W[y]=Bt*b,W[g]=yt*x,W[_]=U,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[_]=E>0?1:-1,f.push(W.x,W.y,W.z),d.push(bt/p),d.push(1-Q/v),O+=1}}for(let Q=0;Q<v;Q++)for(let yt=0;yt<p;yt++){let bt=h+yt+B*Q,Bt=h+yt+B*(Q+1),K=h+(yt+1)+B*(Q+1),xt=h+(yt+1)+B*Q;l.push(bt,Bt,xt),l.push(Bt,K,xt),Y+=6}o.addGroup(u,Y,A),u+=Y,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vs=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,f=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/t+1)/2,f.y=(a[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},os=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],m=0,y=[],g=n/2,_=0;b(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function b(){let M=new F,R=new F,E=0,p=(e-t)/n;for(let v=0;v<=r;v++){let A=[],S=v/r,C=S*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,U=L*l+o,B=Math.sin(U),q=Math.cos(U);R.x=C*B,R.y=-S*n+g,R.z=C*q,d.push(R.x,R.y,R.z),M.set(B,p,q).normalize(),h.push(M.x,M.y,M.z),u.push(L,1-S),A.push(m++)}y.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let S=y[A][v],C=y[A+1][v],P=y[A+1][v+1],L=y[A][v+1];(t>0||A!==0)&&(f.push(S,C,L),E+=3),(e>0||A!==r-1)&&(f.push(C,P,L),E+=3)}c.addGroup(_,E,0),_+=E}function x(M){let R=m,E=new Mt,p=new F,v=0,A=M===!0?t:e,S=M===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,g*S,0),h.push(0,S,0),u.push(.5,.5),m++;let C=m;for(let P=0;P<=s;P++){let U=P/s*l+o,B=Math.cos(U),q=Math.sin(U);p.x=A*q,p.y=g*S,p.z=A*B,d.push(p.x,p.y,p.z),h.push(0,S,0),E.x=B*.5+.5,E.y=q*.5*S+.5,u.push(E.x,E.y),m++}for(let P=0;P<s;P++){let L=R+P,U=C+P;M===!0?f.push(U,U+1,L):f.push(U+1,U,L),v+=3}c.addGroup(_,v,M===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends os{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let x=new F,M=new F,R=new F;for(let E=0;E<e.length;E+=3)u(e[E+0],x),u(e[E+1],M),u(e[E+2],R),l(x,M,R,b)}function l(b,x,M,R){let E=R+1,p=[];for(let v=0;v<=E;v++){p[v]=[];let A=b.clone().lerp(M,v/E),S=x.clone().lerp(M,v/E),C=E-v;for(let P=0;P<=C;P++)P===0&&v===E?p[v][P]=A:p[v][P]=A.clone().lerp(S,P/C)}for(let v=0;v<E;v++)for(let A=0;A<2*(E-v)-1;A++){let S=Math.floor(A/2);A%2===0?(h(p[v][S+1]),h(p[v+1][S]),h(p[v][S])):(h(p[v][S+1]),h(p[v+1][S+1]),h(p[v+1][S]))}}function c(b){let x=new F;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(b),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function f(){let b=new F;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let M=g(b)/2/Math.PI+.5,R=_(b)/Math.PI+.5;a.push(M,1-R)}m(),d()}function d(){for(let b=0;b<a.length;b+=6){let x=a[b+0],M=a[b+2],R=a[b+4],E=Math.max(x,M,R),p=Math.min(x,M,R);E>.9&&p<.1&&(x<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function u(b,x){let M=b*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function m(){let b=new F,x=new F,M=new F,R=new F,E=new Mt,p=new Mt,v=new Mt;for(let A=0,S=0;A<r.length;A+=9,S+=6){b.set(r[A+0],r[A+1],r[A+2]),x.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),E.set(a[S+0],a[S+1]),p.set(a[S+2],a[S+3]),v.set(a[S+4],a[S+5]),R.copy(b).add(x).add(M).divideScalar(3);let C=g(R);y(E,S+0,b,C),y(p,S+2,x,C),y(v,S+4,M,C)}}function y(b,x,M,R){R<0&&b.x===1&&(a[x]=b.x-1),M.x===0&&M.z===0&&(a[x]=R/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function _(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,u=(a-f)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new se;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(jt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bo=class extends Xs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+d)+(l-o)/d;h*=f,u*=f,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Xu=new F,qu=new F,Pc=new yh,Lc=new yh,Dc=new yh,So=class extends dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(qu.subVectors(s[0],s[1]).add(s[0]),c=qu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Xu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(f),u);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Pc.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,m,y,g),Lc.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,m,y,g),Dc.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,m,y,g)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),Lc.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Dc.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(Pc.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Qp(i,t){let e=1-i;return e*e*t}function tm(i,t){return 2*(1-i)*i*t}function em(i,t){return i*i*t}function Mr(i,t,e,n){return Qp(i,t)+tm(i,e)+em(i,n)}function nm(i,t){let e=1-i;return e*e*e*t}function im(i,t){let e=1-i;return 3*e*e*i*t}function sm(i,t){return 3*(1-i)*i*i*t}function rm(i,t){return i*i*i*t}function br(i,t,e,n,s){return nm(i,t)+im(i,e)+sm(i,n)+rm(i,s)}var Or=class extends dn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends dn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y),br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends dn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends dn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends dn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends dn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Yu(o,l.x,c.x,f.x,d.x),Yu(o,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Zu=Object.freeze({__proto__:null,ArcCurve:bo,CatmullRomCurve3:So,CubicBezierCurve:Or,CubicBezierCurve3:wo,EllipseCurve:Xs,LineCurve:kr,LineCurve3:To,QuadraticBezierCurve:Br,QuadraticBezierCurve3:Eo,SplineCurve:zr}),Ao=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hr=class extends Ao{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new kr(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Br(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Or(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Xs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qs=class extends Hr{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}};function am(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=um(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,d=l;for(let h=e;h<s;h+=e){let u=i[h],m=i[h+1];u<o&&(o=u),m<l&&(l=m),u>f&&(f=u),m>d&&(d=m)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return Gr(r,a,e,o,l,c,0),a}function Wf(i,t,e,n,s){let r;if(s===bm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$u(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$u(a/n|0,i[a],i[a+1],r);return r&&Ys(r,r.next)&&(Wr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||ve(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&gm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?lm(i,n,s,r):om(i)){t.push(l.i,i.i,c.i),Wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cm(ls(i),t),Gr(i,t,e,n,s,r,2)):a===2&&hm(i,t,e,n,s,r):Gr(ls(i),t,e,n,s,r,1);break}}}function om(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=h&&m.y>=d&&m.y<=u&&vr(s,o,r,l,a,c,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,h=a.y,u=Math.min(o,l,c),m=Math.min(f,d,h),y=Math.max(o,l,c),g=Math.max(f,d,h),_=Bc(u,m,t,e,n),b=Bc(y,g,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=_&&M&&M.z<=b;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&vr(o,f,l,d,c,h,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=u&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&vr(o,f,l,d,c,h,M.x,M.y)&&ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=_;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&vr(o,f,l,d,c,h,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=b;){if(M.x>=u&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&vr(o,f,l,d,c,h,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ys(n,s)&&qf(n,e,e.next,s)&&Vr(n,s)&&Vr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function hm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ym(a,o)){let l=Yf(a,o);a=ls(a,a.next),l=ls(l,l.next),Gr(a,t,e,n,s,r,0),Gr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function um(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_m(c))}s.sort(fm);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function fm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dm(i,t){let e=pm(i,t);if(!e)return t;let n=Yf(e,i);return ls(n,n.next),ls(e,e.next)}function pm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Vr(e,i)&&(d<f||d===f&&(e.x>a.x||e.x===a.x&&mm(a,e)))&&(a=e,f=d)}e=e.next}while(e!==o);return a}function mm(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function gm(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function vr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xf(i,t,e,n,s,r,a,o)}function ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vm(i,t)&&(Vr(i,t)&&Vr(t,i)&&Mm(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Ys(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){let s=Ka(ve(i,t,e)),r=Ka(ve(i,t,n)),a=Ka(ve(e,n,i)),o=Ka(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Ja(i,e,t)||r===0&&Ja(i,n,t)||a===0&&Ja(e,i,n)||o===0&&Ja(e,t,n))}function Ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ka(i){return i>0?1:i<0?-1:0}function vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $u(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hc=class{static triangulate(t,e,n=2){return am(t,e,n)}},Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ju(t),Ku(n,t);let a=t.length;e.forEach(Ju);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ku(n,e[l]);let o=Hc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cs=class i extends Mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=e/l,u=[],m=[],y=[],g=[];for(let _=0;_<f;_++){let b=_*h-a;for(let x=0;x<c;x++){let M=x*d-r;m.push(M,-b,0),y.push(0,0,1),g.push(x/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<o;b++){let x=b+c*_,M=b+c*(_+1),R=b+1+c*(_+1),E=b+1+c*_;u.push(x,M,E),u.push(M,R,E)}this.setIndex(u),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=t,h=(e-t)/s,u=new F,m=new Mt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let _=r+g/n*a;u.x=d*Math.cos(_),u.y=d*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,f.push(m.x,m.y)}d+=h}for(let y=0;y<s;y++){let g=y*(n+1);for(let _=0;_<n;_++){let b=_+g,x=b,M=b+n+1,R=b+n+2,E=b+1;o.push(x,M,E),o.push(M,R,E)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xr=class i extends Pe{constructor(t=new qs([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(f){let d=s.length/3,h=f.extractPoints(e),u=h.shape,m=h.holes;Us.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,_=m.length;g<_;g++){let b=m[g];Us.isClockWise(b)===!0&&(m[g]=b.reverse())}let y=Us.triangulateShape(u,m);for(let g=0,_=m.length;g<_;g++){let b=m[g];u=u.concat(b)}for(let g=0,_=u.length;g<_;g++){let b=u[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,_=y.length;g<_;g++){let b=y[g],x=b[0]+d,M=b[1]+d,R=b[2]+d;n.push(x,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Sm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Hn=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new F,h=new F,u=[],m=[],y=[],g=[];for(let _=0;_<=n;_++){let b=[],x=_/n,M=a+x*o,R=t*Math.cos(M),E=Math.sqrt(t*t-R*R),p=0;_===0&&a===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let A=v/e,S=s+A*r;d.x=-E*Math.cos(S),d.y=R,d.z=E*Math.sin(S),m.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(A+p,1-x),b.push(c++)}f.push(b)}for(let _=0;_<n;_++)for(let b=0;b<e;b++){let x=f[_][b+1],M=f[_][b],R=f[_+1][b],E=f[_+1][b+1];(_!==0||a>0)&&u.push(x,M,E),(_!==n-1||l<Math.PI)&&u.push(M,R,E)}this.setIndex(u),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qr=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],d=[],h=new F,u=new F,m=new F;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let _=0;_<=s;_++){let b=_/s*r;u.x=(t+e*Math.cos(g))*Math.cos(b),u.y=(t+e*Math.cos(g))*Math.sin(b),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),h.x=t*Math.cos(b),h.y=t*Math.sin(b),m.subVectors(u,h).normalize(),f.push(m.x,m.y,m.z),d.push(_/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let _=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,x=(s+1)*(y-1)+g,M=(s+1)*y+g;l.push(_,b,M),l.push(b,x,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ju(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Zf={clone:ps,merge:Ye},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ro=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ki=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Io=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-n;break;case kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,l=2*n-e;break;case kc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,_=-h*g+2*h*y-h*m,b=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,x=(-1-u)*g+(1.5+u)*y+.5*m,M=u*g-u*y;for(let R=0;R!==o;++R)r[R]=_*a[f+R]+b*a[c+R]+x*a[l+R]+M*a[d+R];return r}},Lo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},Do=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let h=o*2,u=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],_=u*h+m*2,b=d[_],x=d[_+1],M=t*h+m*2,R=f[M],E=f[M+1],p=Rm(n,e,b,R,s);r[m]=$f(p,y,x,E,g)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Am(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$f(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Am(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ja(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ja(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ja(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[h+m]||y!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=po;var zi=class extends pn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Sr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="color";var Fo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="number";var Oo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends pn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Sr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="vector";var Bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Bo,zo=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zs=class extends Zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new se,ef=new F,nf=new F,Ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qa=new F,to=new tn,Kn=new F,$r=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qa,to,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,to,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Qa,to,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,to,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,sf=new Mt,rf=new Mt,qe=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends Ho{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ls=-90,Ds=1,Js=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new qe(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new qe(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new qe(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new qe(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new qe(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Go=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",Cm=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",Im="[^"+Mh.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",bh),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Um=new RegExp("^"+Pm+Lm+Dm+Nm+"$"),Fm=["material","materials","bones","map"],eo=["__proto__","constructor","prototype"],Vc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(eo.includes(n)||eo.includes(e.objectIndex)||eo.includes(s)||eo.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Vc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Rh=class Rh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Rh.prototype.isMatrix2=!0;var Wc=Rh;function Sh(i,t,e,n){let s=Om(n);switch(e){case hh:return i*t;case $o:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Ko:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case jo:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case el:return Math.max(i,8)*Math.max(t,8)/2;case il:case sl:case al:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:case sa:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ra:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case rn:case ah:return{byteLength:1,components:1};case Qs:case oh:case Vn:return{byteLength:2,components:1};case Yo:case Zo:return{byteLength:2,components:4};case Gn:case qo:case mn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _d(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bm(i){let t=new WeakMap;function e(l,c){let f=l.array,d=l.usage,h=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,d),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let d=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,d);else{h.sort(s);let u=0;for(let m=1;m<h.length;m++){let y=h[u],g=h[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,h[u]=g)}h.length=u+1;for(let m=0,y=h.length;m<y;m++){let g=h[m];i.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P0=`#ifdef USE_ANISOTROPY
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,k0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform float backgroundBlurriness;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:zm,alphahash_pars_fragment:Hm,alphamap_fragment:Gm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:$m,begin_vertex:Jm,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:f0,emissivemap_fragment:d0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:_0,envmap_pars_fragment:y0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:P0,envmap_vertex:M0,fog_vertex:b0,fog_pars_vertex:S0,fog_fragment:w0,fog_pars_fragment:T0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:I0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:k0,lights_fragment_maps:B0,lights_fragment_end:z0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:$0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:bg,shadowmap_vertex:Sg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Eg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Ig,tonemapping_fragment:Pg,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:kg,background_vert:Bg,background_frag:zg,backgroundCube_vert:Hg,backgroundCube_frag:Gg,cube_vert:Vg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:$g,equirect_frag:Jg,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},la=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:hs});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=Qe),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Js(1,10,null),this._boxMesh=new be(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nl(i,t,e){return new la(i,{minFilter:fs,generateMipmaps:t,type:Vn,colorSpace:wr,depthBuffer:e})}function nr(i,t,e){return new si({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ze,blending:hs,depthTest:!1,depthWrite:!1})}function Kf(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yx=256,Qf=256,vx=512,Ph=class{constructor(t){this._cubeMapGenerator=new Dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Il(6/r),16),yx),o=Math.min(2*a,Qf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Nl(a,!1,!1),n.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mx());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Il(s),Qf),vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mx(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ci={basic:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ye([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ye([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ye([mt.points,mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ye([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ye([mt.common,mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ye([mt.sprite,mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Ye([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Ye([mt.lights,mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ci.physical={uniforms:Ye([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Pl={r:0,b:0,g:0},bx=new se,yd=new kt;yd.set(-1,0,0,0,1,0,0,0,1);function Sx(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,f=null,d=0,h=null,u=new WeakMap,m=null;function y(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let p=E.mapping;(p===Mi||p===Vi||p===jr||p===Qr)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(R):E=t.get(E)}return E}function g(R){let E=R.background,p=u.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(R,p));let v=R.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==v){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new Ph(i)),p.renderTarget=m.fromTexture(E,v,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function _(R){let E=!1,p=y(R);p===null?x(a,o):p&&p.isColor&&(x(p,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,E){let p=y(E);p&&p.isCubeTexture?(c===void 0&&(c=new be(new Ui(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ps(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=ee.getTransfer(p.colorSpace)!==oe,(f!==p||d!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,d=p.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new be(new Fi(2,2),new si({name:"BackgroundMaterial",uniforms:ps(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ee.getTransfer(p.colorSpace)!==oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function x(R,E){R.getRGB(Pl,vh(i)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,x(a,o)},render:_,addToRenderList:b,dispose:M}}function wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(C,P,L,U,B){let q=!1,O=d(C,U,L,P);r!==O&&(r=O,c(r.object)),q=u(C,U,L,B),q&&m(C,U,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(C,P,L,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function f(C){return i.deleteVertexArray(C)}function d(C,P,L,U){let B=U.wireframe===!0,q=n[P.id];q===void 0&&(q={},n[P.id]=q);let O=C.isInstancedMesh===!0?C.id:0,Y=q[O];Y===void 0&&(Y={},q[O]=Y);let W=Y[L.id];W===void 0&&(W={},Y[L.id]=W);let Q=W[B];return Q===void 0&&(Q=h(l()),W[B]=Q),Q}function h(C){let P=[],L=[],U=[];for(let B=0;B<e;B++)P[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:C,attributes:{},index:null}}function u(C,P,L,U){let B=r.attributes,q=P.attributes,O=0,Y=L.getAttributes();for(let W in Y)if(Y[W].location>=0){let yt=B[W],bt=q[W];if(bt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function m(C,P,L,U){let B={},q=P.attributes,O=0,Y=L.getAttributes();for(let W in Y)if(Y[W].location>=0){let yt=q[W];yt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor));let bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),B[W]=bt,O++}r.attributes=B,r.attributesNum=O,r.index=U}function y(){let C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function g(C){_(C,0)}function _(C,P){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),B[C]!==P&&(i.vertexAttribDivisor(C,P),B[C]=P)}function b(){let C=r.newAttributes,P=r.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==C[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function x(C,P,L,U,B,q,O){O===!0?i.vertexAttribIPointer(C,P,L,B,q):i.vertexAttribPointer(C,P,L,U,B,q)}function M(C,P,L,U){y();let B=U.attributes,q=L.getAttributes(),O=P.defaultAttributeValues;for(let Y in q){let W=q[Y];if(W.location>=0){let Q=B[Y];if(Q===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let yt=Q.normalized,bt=Q.itemSize,Bt=t.get(Q);if(Bt===void 0)continue;let K=Bt.buffer,xt=Bt.type,wt=Bt.bytesPerElement,Pt=xt===i.INT||xt===i.UNSIGNED_INT||Q.gpuType===qo;if(Q.isInterleavedBufferAttribute){let _t=Q.data,Wt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ee=Q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)_(W.location+Lt,_t.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)g(W.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Lt=0;Lt<W.locationSize;Lt++)x(W.location+Lt,bt/W.locationSize,xt,yt,Wt*wt,(Ee+bt/W.locationSize*Lt)*wt,Pt)}else{if(Q.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)_(W.location+_t,Q.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _t=0;_t<W.locationSize;_t++)x(W.location+_t,bt/W.locationSize,xt,yt,bt*wt,bt/W.locationSize*_t*wt,Pt)}}else if(O!==void 0){let yt=O[Y];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(W.location,yt);break;case 3:i.vertexAttrib3fv(W.location,yt);break;case 4:i.vertexAttrib4fv(W.location,yt);break;default:i.vertexAttrib1fv(W.location,yt)}}}}b()}function R(){A();for(let C in n){let P=n[C];for(let L in P){let U=P[L];for(let B in U){let q=U[B];for(let O in q)f(q[O].object),delete q[O];delete U[B]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let L in P){let U=P[L];for(let B in U){let q=U[B];for(let O in q)f(q[O].object),delete q[O];delete U[B]}}delete n[C.id]}function p(C){for(let P in n){let L=n[P];for(let U in L){let B=L[U];if(B[C.id]===void 0)continue;let q=B[C.id];for(let O in q)f(q[O].object),delete q[O];delete B[C.id]}}}function v(C){for(let P in n){let L=n[P],U=C.isInstancedMesh===!0?C.id:0,B=L[U];if(B!==void 0){for(let q in B){let O=B[q];for(let Y in O)f(O[Y].object),delete O[Y];delete B[q]}delete L[U],Object.keys(L).length===0&&delete n[P]}}}function A(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Tx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Wn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==rn&&p!==mn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:M,maxSamples:R,samples:E}}function Ax(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let b=r?0:n,x=b*4,M=_.clippingState||null;l.value=M,M=f(m,h,x,u);for(let R=0;R!==x;++R)M[R]=e[R];_.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let _=u+y*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<_)&&(g=new Float32Array(_));for(let x=0,M=u;x!==y;++x,M+=4)a.copy(d[x]).applyMatrix4(b,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var td=256,Rx=3,Cx=20,vd=256,Md=16,Ix=3,Px=new F,Lx=new Vt,Ul=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Px}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Lx));let g=new Js(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=m,t.background=y,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(td,Il(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Vi?this._setSize(t.image.length===0?td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nl(t,!1,!1),n=Math.log2(t)-Rx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Md);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ix)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ux());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dx(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function Nx(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function Ux(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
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
	`)}function Fx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===jr||u===Qr)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new la(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,m=u===jr||u===Qr,y=u===Mi||u===Vi;if(m||y){let g=e.get(h),_=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Ul(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let b=h.image;return m&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Ul(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,u){return u===jr?h.mapping=Mi:u===Qr&&(h.mapping=Vi),h}function l(h){let u=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&u++;return u===m}function c(h){let u=h.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function f(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,x=g.count>=65535?Pr:Ir,M=new x(Math.ceil(b/3)*6,1),R=M.array;if(y!==null){let p=y.array;_=y.version;for(let v=0,A=0;v<b;v+=3){let S=p[v+0],C=p[v+1],P=p[v+2];R[A++]=S,R[A++]=C,R[A++]=C,R[A++]=P,R[A++]=P,R[A++]=S}}else{_=g.version;for(let p=0,v=0;p<b;p+=3){let A=p+0,S=p+1,C=p+2;R[v++]=A,R[v++]=S,R[v++]=S,R[v++]=C,R[v++]=C,R[v++]=A}}M.version=_;let E=r.get(m);E&&t.remove(E),r.set(m,M)}function h(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Bx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,d*a,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let y=0;for(let g=0;g<u;g++)y+=h[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let A=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let M=o.attributes.position.count*x,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*R*4*d),p=new Ar(E,M,R,d);p.type=mn,p.needsUpdate=!0;let v=x*4;for(let S=0;S<d;S++){let C=g[S],P=_[S],L=b[S],U=M*R*4*S;for(let B=0;B<C.count;B++){let q=B*v;u===!0&&(s.fromBufferAttribute(C,B),E[U+q+0]=s.x,E[U+q+1]=s.y,E[U+q+2]=s.z,E[U+q+3]=0),m===!0&&(s.fromBufferAttribute(P,B),E[U+q+4]=s.x,E[U+q+5]=s.y,E[U+q+6]=s.z,E[U+q+7]=0),y===!0&&(s.fromBufferAttribute(L,B),E[U+q+8]=s.x,E[U+q+9]=s.y,E[U+q+10]=s.z,E[U+q+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Mt(M,R)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Gx(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Vx={[Kc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Wx(i,t,e,n,s,r){let a=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Pe;f.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new $t([0,2,0,0,2,0],2));let d=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new be(f,d),u=new Jr(-1,1,1,-1,0,1),m=null,y=null,g=!1,_,b=null,x=[],M=!1,R=performance.now();this.setSize=function(E,p){a.setSize(E,p),o!==null&&o.setSize(E,p),l!==null&&l.setSize(E,p);for(let v=0;v<x.length;v++){let A=x[v];A.setSize&&A.setSize(E,p)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;let p=a.width,v=a.height;x.length>0&&o===null&&(o=new un(p,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new un(p,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&x.some(S=>S.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new vi(p,v),r===!0&&(c.format=oi,c.type=ds)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let S=0;S<x.length;S++){let C=x[S];C.setSize&&C.setSize(p,v),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,p){if(g||E.toneMapping===ai&&x.length===0)return!1;if(b=p,p!==null){let v=p.width,A=p.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return M===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=ai,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=_,g=!0;let p=performance.now(),v=(p-R)/1e3;R=p;let A=a,S=o;for(let C=0;C<x.length;C++){let P=x[C];P.enabled!==!1&&(P.render(E,S,A,v),P.needsSwap!==!1&&(A=S,S=S===o?l:o))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,d.defines={},ee.getTransfer(m)===oe&&(d.defines.SRGB_TRANSFER="");let C=Vx[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(b),E.render(h,u),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var bd=new nn,Sd=new vi(1,1),wd=new Ur(1),Td=new Ar,Ed=new _o,Ad=new Nr,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),De(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),De(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),De(e,n)}}function jx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(Sd):r=bd,e.setTexture2D(t||r,s)}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(wd):r=Ad,e.setTextureCube(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Td,s)}function h1(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return $x;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}function u1(i,t){i.uniform1fv(this.addr,t)}function f1(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function d1(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function p1(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function m1(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g1(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _1(i,t){i.uniform1iv(this.addr,t)}function y1(i,t){i.uniform2iv(this.addr,t)}function v1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function b1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function w1(i,t){i.uniform3uiv(this.addr,t)}function T1(i,t){i.uniform4uiv(this.addr,t)}function E1(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(Sd):a=bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function A1(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function R1(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(wd):a=Ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function I1(i){switch(i){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return _1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I1(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){let n=i.name,s=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),a=Ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(e,c===void 0?new Lh(o,i,t):new Dh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Nh(o),ad(e,d)),e=d}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);P1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L1=37297,D1=0;function N1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ld=new kt;function U1(i){ee._getMatrix(ld,ee.workingColorSpace,i);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N1(i.getShaderSource(t),o)}else return r}function F1(i,t){let e=U1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O1={[Kc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[th]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function k1(i,t){let e=O1[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new F;function B1(){ee.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function oa(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(V1,W1)}function W1(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(e)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(X1,q1)}function q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Y1={[Kr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Z1(i){return Y1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[Vi]:"ENVMAP_MODE_REFRACTION"};function J1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[Wo]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K1[i.combine]||"ENVMAP_BLENDING_NONE"}function Q1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Z1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=J1(e),d=j1(e),h=z1(e),u=H1(r),m=s.createProgram(),y,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(oa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(oa).join(`
`),g.length>0&&(g+=`
`)):(y=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),g=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ai?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=Uh(a),a=hd(a,e),a=ud(a,e),o=Uh(o),o=hd(o,e),o=ud(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=_+y+a,x=_+g+o,M=od(s,s.VERTEX_SHADER,b),R=od(s,s.FRAGMENT_SHADER,x);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(R)||"",U=C.trim(),B=P.trim(),q=L.trim(),O=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let W=cd(s,M,"vertex"),Q=cd(s,R,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?Ft("WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(Y=!1);Y&&(S.diagnostics={runnable:O,programLog:U,vertexShader:{log:B,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(M),s.deleteShader(R),p=new er(s,m),v=G1(s,m)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,L1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var t_=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oh(t),e.set(t,n)),n}},Oh=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i){return i===Wi||i===sa||i===ra}function n_(i,t,e,n,s,r){let a=new Rr,o=new Fh,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,A,S,C,P){let L=S.fog,U=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||B,q),Y=h[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ft("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,yt=Q!==void 0?Q.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let Bt,K,xt,wt;if(Y){let pt=ci[Y];Bt=pt.vertexShader,K=pt.fragmentShader}else{Bt=p.vertexShader,K=p.fragmentShader;let pt=o.getVertexShaderStage(p),Zt=o.getFragmentShaderStage(p);o.update(p,pt,Zt),xt=pt.id,wt=Zt.id}let Pt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Wt=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,Lt=!!p.map,le=!!p.matcap,ge=!!O,Qt=ge&&O.isPMREMTexture===!0,ke=!!p.aoMap,Se=!!p.lightMap,_n=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,In=!!p.displacementMap,Be=!!p.emissiveMap,on=!!p.metalnessMap,yn=!!p.roughnessMap,vn=p.anisotropy>0,k=p.clearcoat>0,Mn=p.diffuseRoughness>0,_e=p.dispersion>0,ye=p.retroreflectivity>0,lt=p.iridescence>0,Ce=p.sheen>0,Dt=p.transmission>0,Gt=vn&&!!p.anisotropyMap,I=k&&!!p.clearcoatMap,w=k&&!!p.clearcoatNormalMap,z=k&&!!p.clearcoatRoughnessMap,tt=Mn&&!!p.diffuseRoughnessMap,j=lt&&!!p.iridescenceMap,rt=lt&&!!p.iridescenceThicknessMap,ct=Ce&&!!p.sheenColorMap,$=Ce&&!!p.sheenRoughnessMap,J=!!p.specularMap,at=!!p.specularColorMap,St=!!p.specularIntensityMap,D=Dt&&!!p.transmissionMap,Z=Dt&&!!p.thicknessMap,et=!!p.gradientMap,st=!!p.alphaMap,ft=p.alphaTest>0,dt=!!p.alphaHash,Nt=!!p.extensions,nt=ai;p.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let qt=Qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Rt={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:Bt,fragmentShader:K,defines:p.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&C.instanceColor!==null,instancingMorph:Wt&&C.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Lt,matcap:le,envMap:ge,envMapMode:ge&&O.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?qt.length-1:null,envMapSize:Qt?qt[0].width:null,aoMap:ke,lightMap:Se,bumpMap:_n,normalMap:xe,displacementMap:In,emissiveMap:Be,normalMapObjectSpace:xe&&p.normalMapType===Pf,normalMapTangentSpace:xe&&p.normalMapType===Cl,packedNormalMap:xe&&p.normalMapType===Cl&&e_(p.normalMap.format),metalnessMap:on,roughnessMap:yn,anisotropy:vn,anisotropyMap:Gt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:Mn,diffuseRoughnessMap:tt,dispersion:_e,retroreflection:ye,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Ce,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:J,specularColorMap:at,specularIntensityMap:St,transmission:Dt,transmissionMap:D,thicknessMap:Z,gradientMap:et,opaque:p.transparent===!1&&p.blending===js&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:dt,combine:p.combine,mapUv:Lt&&u(p.map.channel),aoMapUv:ke&&u(p.aoMap.channel),lightMapUv:Se&&u(p.lightMap.channel),bumpMapUv:_n&&u(p.bumpMap.channel),normalMapUv:xe&&u(p.normalMap.channel),displacementMapUv:In&&u(p.displacementMap.channel),emissiveMapUv:Be&&u(p.emissiveMap.channel),metalnessMapUv:on&&u(p.metalnessMap.channel),roughnessMapUv:yn&&u(p.roughnessMap.channel),anisotropyMapUv:Gt&&u(p.anisotropyMap.channel),clearcoatMapUv:I&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(p.sheenRoughnessMap.channel),specularMapUv:J&&u(p.specularMap.channel),specularColorMapUv:at&&u(p.specularColorMap.channel),specularIntensityMapUv:St&&u(p.specularIntensityMap.channel),transmissionMapUv:D&&u(p.transmissionMap.channel),thicknessMapUv:Z&&u(p.thicknessMap.channel),alphaMapUv:st&&u(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xe||vn),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Lt||st),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:bt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Lt&&p.map.isVideoTexture===!0&&ee.getTransfer(p.map.colorSpace)===oe,decodeVideoTextureEmissive:Be&&p.emissiveMap.isVideoTexture===!0&&ee.getTransfer(p.emissiveMap.colorSpace)===oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ri,flipSided:p.side===ze,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Nt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&p.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)v.push(A),v.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(g(v,p),_(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function _(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let v=h[p.type],A;if(v){let S=ci[v];A=Zf.clone(S.uniforms)}else A=p.uniforms;return A}function x(p,v){let A=f.get(v);return A!==void 0?++A.usedTimes:(A=new Q1(i,v,p,s),c.push(A),f.set(v,A)),A}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:b,acquireProgram:x,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:E}}function i_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,y,g,_){let b=i[t];return b===void 0?(b={id:h.id,object:h,geometry:u,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:_},i[t]=b):(b.id=h.id,b.object=h,b.geometry=u,b.material=m,b.materialVariant=a(h),b.groupOrder=y,b.renderOrder=h.renderOrder,b.z=g,b.group=_),t++,b}function l(h,u,m,y,g,_,b){b.reversedDepth===!0&&(g=-g);let x=o(h,u,m,y,g,_);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(h,u,m,y,g,_){let b=o(h,u,m,y,g,_);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function f(h,u){e.length>1&&e.sort(h||s_),n.length>1&&n.sort(u||pd),s.length>1&&s.sort(u||pd)}function d(){for(let h=t,u=i.length;h<u;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function r_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new md,i.set(n,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Vt};break;case"SpotLight":e={position:new F,direction:new F,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l_=0;function c_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h_(i){let t=new a_,e=o_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new se,a=new se;function o(c){let f=0,d=0,h=0,u=0,m=0,y=0,g=0,_=0,b=0,x=0,M=0,R=0,E=0,p=0,v=0,A=0;c.sort(c_);for(let C=0,P=c.length;C<P;C++){let L=c[C],U=L.color,B=L.intensity,q=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=U.r*B,d+=U.g*B,h+=U.b*B;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=O;let yt=W.getViewportCount();for(let bt=0;bt<yt;bt++)n.sunShadowMatrix[y+bt]=W.getMatrix(bt),n.sunShadowCascade[y+bt]=W._cascadeData[bt];y+=yt,m++}n.sun[u]=Y,u++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=Y,g++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(U).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[b]=Y;let W=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,W.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[b]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=O,p++}b++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(U).multiplyScalar(B),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=Y,x++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=L.shadow.matrix,E++}n.point[_]=Y,_++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(B),Y.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[M]=Y,M++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let S=n.hash;(S.sunLength!==u||S.directionalLength!==g||S.pointLength!==_||S.spotLength!==b||S.rectAreaLength!==x||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==R||S.numPointShadows!==E||S.numSpotShadows!==p||S.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=g,n.spot.length=b,n.rectArea.length=x,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,S.sunLength=u,S.directionalLength=g,S.pointLength=_,S.spotLength=b,S.rectAreaLength=x,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=R,S.numPointShadows=E,S.numSpotShadows=p,S.numSpotMaps=v,n.version=l_++)}function l(c,f){let d=0,h=0,u=0,m=0,y=0,g=0,_=f.matrixWorldInverse;for(let b=0,x=c.length;b<x;b++){let M=c[b];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(_),d++}else if(M.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),h++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),u++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function gd(i){let t=new h_(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gd(i),t.set(s,[o])):r>=a.length?(o=new gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,p_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],m_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],xd=new se,aa=new F,Ih=new F;function g_(i,t,e){let n=new Ni,s=new Mt,r=new Mt,a=new ue,o=new Co,l=new Io,c={},f=e.maxTextureSize,d={[Gi]:ze,[ze]:Gi,[ri]:ri},h=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:f_,fragmentShader:d_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new be(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let _=this.type;this.render=function(E,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===lf&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let A=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(hs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=_!==this.type;L&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=E.length;U<B;U++){let q=E[U],O=q.shadow;if(O===void 0){Ft("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ks){if(q.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new un(s.x,s.y,{format:Wi,type:Vn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new vi(s.x,s.y,mn),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=ei,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me}else q.isPointLight?(O.map=new la(s.x),O.map.depthTexture=new Ur(s.x,Gn)):(O.map=new un(s.x,s.y),O.map.depthTexture=new vi(s.x,s.y,Gn)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=ei,this.type===Kr?(O.map.depthTexture.compareFunction=W?dh:fh,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,v);let yt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let bt=0;bt<Q;bt++){let Bt=O.getCamera(bt);if(q.isPointLight){let K=O.camera,xt=O.matrix,wt=q.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),aa.setFromMatrixPosition(q.matrixWorld),K.position.copy(aa),Ih.copy(K.position),Ih.add(p_[bt]),K.up.copy(m_[bt]),K.lookAt(Ih),K.updateMatrixWorld(),xt.makeTranslation(-aa.x,-aa.y,-aa.z),xd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(xd,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(bt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a)}n=O.getFrustum(bt),M(p,v,Bt,q,yt,this.type)}O.isPointLightShadow!==!0&&this.type===Ks&&b(O,v),O.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(A,S,C)};function b(E,p){let v=t.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new un(s.x,s.y,{format:Wi,type:Vn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(p,null,v,h,y,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(p,null,v,u,y,null)}function x(E,p,v,A){let S=null,C=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=S.uuid,L=p.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let B=U[L];B===void 0&&(B=S.clone(),U[L]=B,p.addEventListener("dispose",R)),S=B}if(S.visible=p.visible,S.wireframe=p.wireframe,A===Ks?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:d[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=v}return S}function M(E,p,v,A,S,C){if(E.visible===!1)return;if(E.layers.test(S)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let U=t.update(E),B=E.material;if(Array.isArray(B)){let q=U.groups;for(let O=0,Y=q.length;O<Y;O++){let W=q[O],Q=B[W.materialIndex];if(Q&&Q.visible){let yt=x(E,Q,A,C);E.onBeforeShadow(i,E,p,v,U,yt,W),i.renderBufferDirect(v,null,U,yt,E,W),E.onAfterShadow(i,E,p,v,U,yt,W)}}}else if(B.visible){let q=x(E,B,A,C);E.onBeforeShadow(i,E,p,v,U,q,null),i.renderBufferDirect(v,null,U,q,E,null),E.onAfterShadow(i,E,p,v,U,q,null)}}let L=E.children;for(let U=0,B=L.length;U<B;U++)M(L[U],p,v,A,S,C)}function R(E){E.target.removeEventListener("dispose",R);for(let v in c){let A=c[v],S=E.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}function x_(i,t){function e(){let D=!1,Z=new ue,et=null,st=new ue(0,0,0,0);return{setMask:function(ft){et!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){D=ft},setClear:function(ft,dt,Nt,nt,qt){qt===!0&&(ft*=nt,dt*=nt,Nt*=nt),Z.set(ft,dt,Nt,nt),st.equals(Z)===!1&&(i.clearColor(ft,dt,Nt,nt),st.copy(Z))},reset:function(){D=!1,et=null,st.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,et=null,st=null,ft=null;return{setReversed:function(dt){if(Z!==dt){let Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Z=dt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(dt){dt?_t(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(dt){et!==dt&&!D&&(i.depthMask(dt),et=dt)},setFunc:function(dt){if(Z&&(dt=Gf[dt]),st!==dt){switch(dt){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ft!==dt&&(ft=dt,Z&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,et=null,st=null,ft=null,Z=!1}}}function s(){let D=!1,Z=null,et=null,st=null,ft=null,dt=null,Nt=null,nt=null,qt=null;return{setTest:function(Rt){D||(Rt?_t(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!D&&(i.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,pt,Zt){(et!==Rt||st!==pt||ft!==Zt)&&(i.stencilFunc(Rt,pt,Zt),et=Rt,st=pt,ft=Zt)},setOp:function(Rt,pt,Zt){(dt!==Rt||Nt!==pt||nt!==Zt)&&(i.stencilOp(Rt,pt,Zt),dt=Rt,Nt=pt,nt=Zt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){qt!==Rt&&(i.clearStencil(Rt),qt=Rt)},reset:function(){D=!1,Z=null,et=null,st=null,ft=null,dt=null,Nt=null,nt=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,m=[],y=null,g=!1,_=null,b=null,x=null,M=null,R=null,E=null,p=null,v=new Vt(0,0,0),A=0,S=!1,C=null,P=null,L=null,U=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Y>=2);let Q=null,yt={},bt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),K=new ue().fromArray(bt),xt=new ue().fromArray(Bt);function wt(D,Z,et,st){let ft=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Z+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return dt}let Pt={};Pt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Fs),xe(!1),In(Xc),_t(i.CULL_FACE),Se(hs);function _t(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Wt(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function Ee(D,Z){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[D]===Z?!1:(i.bindFramebuffer(D,Z),h[D]=Z,!0)}function Lt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function le(D,Z){let et=m,st=!1;if(D){et=u.get(Z),et===void 0&&(et=[],u.set(Z,et));let ft=D.textures;if(et.length!==ft.length||et[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Nt=ft.length;dt<Nt;dt++)et[dt]=i.COLOR_ATTACHMENT0+dt;et.length=ft.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function ge(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Qt={[us]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};Qt[ff]=i.MIN,Qt[df]=i.MAX;let ke={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(D,Z,et,st,ft,dt,Nt,nt,qt,Rt){if(D===hs){g===!0&&(Wt(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),D!==cf){if(D!==_||Rt!==S){if((b!==us||R!==us)&&(i.blendEquation(i.FUNC_ADD),b=us,R=us),Rt)switch(D){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",D);break}else switch(D){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",D);break}x=null,M=null,E=null,p=null,v.set(0,0,0),A=0,_=D,S=Rt}return}ft=ft||Z,dt=dt||et,Nt=Nt||st,(Z!==b||ft!==R)&&(i.blendEquationSeparate(Qt[Z],Qt[ft]),b=Z,R=ft),(et!==x||st!==M||dt!==E||Nt!==p)&&(i.blendFuncSeparate(ke[et],ke[st],ke[dt],ke[Nt]),x=et,M=st,E=dt,p=Nt),(nt.equals(v)===!1||qt!==A)&&(i.blendColor(nt.r,nt.g,nt.b,qt),v.copy(nt),A=qt),_=D,S=!1}function _n(D,Z){D.side===ri?Wt(i.CULL_FACE):_t(i.CULL_FACE);let et=D.side===ze;Z&&(et=!et),xe(et),D.blending===js&&D.transparent===!1?Se(hs):Se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),on(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function In(D){D!==af?(_t(i.CULL_FACE),D!==P&&(D===Xc?i.cullFace(i.BACK):D===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),P=D}function Be(D){D!==L&&(O&&i.lineWidth(D),L=D)}function on(D,Z,et){D?(_t(i.POLYGON_OFFSET_FILL),(U!==Z||B!==et)&&(U=Z,B=et,a.getReversed()&&(Z=-Z,et=-et),i.polygonOffset(Z,et))):Wt(i.POLYGON_OFFSET_FILL)}function yn(D){D?_t(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function vn(D){D===void 0&&(D=i.TEXTURE0+q-1),Q!==D&&(i.activeTexture(D),Q=D)}function k(D,Z,et){et===void 0&&(Q===null?et=i.TEXTURE0+q-1:et=Q);let st=yt[et];st===void 0&&(st={type:void 0,texture:void 0},yt[et]=st),(st.type!==D||st.texture!==Z)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(D,Z||Pt[D]),st.type=D,st.texture=Z)}function Mn(){let D=yt[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function lt(){try{i.texSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function z(){try{i.texImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function tt(){try{i.texImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function j(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function rt(D,Z){d[D]!==Z&&(i.pixelStorei(D,Z),d[D]=Z)}function ct(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function $(D){xt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),xt.copy(D))}function J(D,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let st=et.get(D);st===void 0&&(st=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,st,st),et.set(D,st))}function at(D,Z,et){let ft=c.get(Z).get(D);l[ft]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,et),l[ft]=et)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},Q=null,yt={},h={},l={},u=new WeakMap,m=[],y=null,g=!1,_=null,b=null,x=null,M=null,R=null,E=null,p=null,v=new Vt(0,0,0),A=0,S=!1,C=null,P=null,L=null,U=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Wt,bindFramebuffer:Ee,getBoundFramebuffer:Lt,drawBuffers:le,useProgram:ge,setBlending:Se,setMaterial:_n,setFlipSided:xe,setCullFace:In,setLineWidth:Be,setPolygonOffset:on,setScissorTest:yn,activeTexture:vn,bindTexture:k,unbindTexture:Mn,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:z,texImage3D:tt,pixelStorei:rt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:at,texStorage2D:I,texStorage3D:w,texSubImage2D:lt,texSubImage3D:Ce,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Gt,scissor:ct,viewport:$,reset:St}}function __(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,f=new WeakMap,d=new Set,h,u=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return g?new OffscreenCanvas(I,w):Er("canvas")}function b(I,w,z){let tt=1,j=Gt(I);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let rt=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);h===void 0&&(h=_(rt,ct));let $=w?_(rt,ct):h;return $.width=rt,$.height=ct,$.getContext("2d").drawImage(I,0,0,rt,ct),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ct+")."),$}else return"data"in I&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function x(I){return I.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,w,z,tt,j,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),z===i.SHORT&&ct&&($=ct.R16_SNORM_EXT)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),w===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),z===i.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),z===i.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let J=rt?Tr:ee.getTransfer(j);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=J===oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),z===i.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function p(I,w){let z;return I?w===null||w===Gn||w===ds?z=i.DEPTH24_STENCIL8:w===mn?z=i.DEPTH32F_STENCIL8:w===Qs&&(z=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===ds?z=i.DEPTH_COMPONENT24:w===mn?z=i.DEPTH_COMPONENT32F:w===Qs&&(z=i.DEPTH_COMPONENT16),z}function v(I,w){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Me&&I.minFilter!==Qe?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=new WeakRef(I);n.get(I).__ref=w,m.add(w),y.register(I,w,w)}function S(I){let w=n.get(I).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function C(I){L(I.target)}function P(I){U(I.target)}function L(I){I.removeEventListener("dispose",C),S(I),q(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&d.delete(I)}function U(I){I.removeEventListener("dispose",P),S(I),Y(I)}function B(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):L(w))}m.clear(),d.clear()}function q(I){let w=n.get(I);if(w.__webglInit===void 0)return;let z=I.source,tt=u.get(z);if(tt){let j=tt[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(I),Object.keys(tt).length===0&&u.delete(z)}n.remove(I)}function O(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let z=I.source,tt=u.get(z);delete tt[w.__cacheKey],a.memory.textures--}function Y(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&L(z),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let rt=0;rt<w.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=I.textures;for(let j=0,rt=tt.length;j<rt;j++){let ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(I)}let W=0;function Q(){W=0}function yt(){return W}function bt(I){W=I}function Bt(){let I=W;return I>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function K(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function xt(I,w){let z=n.get(I);if(I.isVideoTexture&&Ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let tt=I.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(z,I,w);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function wt(I,w){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Se(z,I,w);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function Pt(I,w){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Se(z,I,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function _t(I,w){let z=n.get(I);if(I.version>0&&z.__version!==I.version){_n(z,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let Wt={[uo]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},Ee={[Me]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[rh]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Cf]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},Lt={[Df]:i.NEVER,[ph]:i.ALWAYS,[Nf]:i.LESS,[fh]:i.LEQUAL,[Uf]:i.EQUAL,[dh]:i.GEQUAL,[Ff]:i.GREATER,[Of]:i.NOTEQUAL};function le(I,w){let z=w.magFilter,tt=w.minFilter;if(w.type===mn&&w.format!==ei&&w.format!==oi&&t.has("OES_texture_float_linear")===!1&&((z!==Me||tt!==Me&&tt!==Xo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Me,tt=tt!==Me&&tt!==Qe&&w.mipmaps.length>0?Xo:Me),i.texParameteri(I,i.TEXTURE_WRAP_S,Wt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Wt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Wt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ee[z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ee[tt]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Me||w.minFilter!==rh&&w.minFilter!==fs||w.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ge(I,w){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),A(w));let tt=w.source,j=u.get(tt);j===void 0&&(j={},u.set(tt,j));let rt=K(w);if(rt!==I.__cacheKey){j[rt]===void 0&&(j[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[rt].usedTimes++;let ct=j[I.__cacheKey];ct!==void 0&&(j[I.__cacheKey].usedTimes--,ct.usedTimes===0&&O(w)),I.__cacheKey=rt,I.__webglTexture=j[rt].texture}return z}function Qt(I,w,z){return Math.floor(Math.floor(I/z)/w)}function ke(I,w,z,tt){let rt=I.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,tt,w.data);else{rt.sort((St,D)=>St.start-D.start);let ct=0;for(let St=1;St<rt.length;St++){let D=rt[ct],Z=rt[St],et=D.start+D.count,st=Qt(Z.start,w.width,4),ft=Qt(D.start,w.width,4);Z.start<=et+1&&st===ft&&Qt(Z.start+Z.count-1,w.width,4)===st?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++ct,rt[ct]=Z)}rt.length=ct+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let St=0,D=rt.length;St<D;St++){let Z=rt[St],et=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),ft=et%w.width,dt=Math.floor(et/w.width),Nt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,ft,dt,Nt,nt,z,tt,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Se(I,w,z){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let j=ge(I,w),rt=w.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+z);let ct=n.get(rt);if(rt.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),qt=w.colorSpace===bi?null:ee.getPrimaries(w.colorSpace),Rt=w.colorSpace===bi||nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=b(w.image,!1,s.maxTextureSize);J=Dt(w,J);let at=r.convert(w.format,w.colorSpace),St=r.convert(w.type),D=E(w.internalFormat,at,St,w.normalized,w.colorSpace,w.isVideoTexture);le(tt,w);let Z,et=w.mipmaps,st=w.isVideoTexture!==!0,ft=ct.__version===void 0||j===!0,dt=rt.dataReady,Nt=v(w,J);if(w.isDepthTexture)D=p(w.format===oi,w.type),ft&&(st?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,at,St,null));else if(w.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(i.TEXTURE_2D,Nt,D,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Z=et[nt],st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,at,St,Z.data):e.texImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,at,St,Z.data);w.generateMipmaps=!1}else st?(ft&&e.texStorage2D(i.TEXTURE_2D,Nt,D,J.width,J.height),dt&&ke(w,J,at,St)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,at,St,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,D,et[0].width,et[0].height,J.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if(Z=et[nt],w.format!==Wn)if(at!==null)if(st){if(dt)if(w.layerUpdates.size>0){let Rt=Sh(Z.width,Z.height,w.format,w.type);for(let pt of w.layerUpdates){let Zt=Z.data.subarray(pt*Rt/Z.data.BYTES_PER_ELEMENT,(pt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,pt,Z.width,Z.height,1,at,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,J.depth,at,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,D,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,J.depth,at,St,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,D,Z.width,Z.height,J.depth,0,at,St,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(i.TEXTURE_2D,Nt,D,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Z=et[nt],w.format!==Wn?at!==null?st?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,at,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,at,St,Z.data):e.texImage2D(i.TEXTURE_2D,nt,D,Z.width,Z.height,0,at,St,Z.data)}else if(w.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,D,J.width,J.height,J.depth),dt)if(w.layerUpdates.size>0){let nt=Sh(J.width,J.height,w.format,w.type);for(let qt of w.layerUpdates){let Rt=J.data.subarray(qt*nt/J.data.BYTES_PER_ELEMENT,(qt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,J.width,J.height,1,at,St,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,St,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,at,St,J.data);else if(w.isData3DTexture)st?(ft&&e.texStorage3D(i.TEXTURE_3D,Nt,D,J.width,J.height,J.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,St,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,at,St,J.data);else if(w.isFramebufferTexture){if(ft)if(st)e.texStorage2D(i.TEXTURE_2D,Nt,D,J.width,J.height);else{let nt=J.width,qt=J.height;for(let Rt=0;Rt<Nt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,D,nt,qt,0,at,St,null),nt>>=1,qt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),d.add(w),nt.onpaint=Zt=>{let Ae=Zt.changedElements;for(let Pn of d)Ae.includes(Pn.image)&&(Pn.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(J)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;nt.requestPaint();return}let Rt=Math.ceil(qt.width),pt=Math.ceil(qt.height);if(Rt===0||pt===0)return;(ft||I.__width!==Rt||I.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Rt,I.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Rt,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let nt=Gt(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,D,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)Z=et[nt],st?dt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,St,Z):e.texImage2D(i.TEXTURE_2D,nt,D,at,St,Z);w.generateMipmaps=!1}else if(st){if(ft){let nt=Gt(J);e.texStorage2D(i.TEXTURE_2D,Nt,D,nt.width,nt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,St,J)}else e.texImage2D(i.TEXTURE_2D,0,D,at,St,J);x(w)&&w.mipmapsAutoUpdate===!0&&M(tt),ct.__version=rt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function _n(I,w,z){if(w.image.length!==6)return;let tt=ge(I,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let rt=n.get(j);if(j.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let ct=ee.getPrimaries(ee.workingColorSpace),$=w.colorSpace===bi?null:ee.getPrimaries(w.colorSpace),J=w.colorSpace===bi||ct===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,St=w.image[0]&&w.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!at&&!St?D[pt]=b(w.image[pt],!0,s.maxCubemapSize):D[pt]=St?w.image[pt].image:w.image[pt],D[pt]=Dt(w,D[pt]);let Z=D[0],et=r.convert(w.format,w.colorSpace),st=r.convert(w.type),ft=E(w.internalFormat,et,st,w.normalized,w.colorSpace),dt=w.isVideoTexture!==!0,Nt=rt.__version===void 0||tt===!0,nt=j.dataReady,qt=v(w,Z);le(i.TEXTURE_CUBE_MAP,w);let Rt;if(w.isDepthTexture){if(ft=p(w.format===oi,w.type),Nt)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,Z.width,Z.height,0,et,st,null)}else if(at){dt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ft,Z.width,Z.height);for(let pt=0;pt<6;pt++){Rt=D[pt].mipmaps;for(let Zt=0;Zt<Rt.length;Zt++){let Ae=Rt[Zt];w.format!==Wn?et!==null?dt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,0,0,Ae.width,Ae.height,et,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,ft,Ae.width,Ae.height,0,Ae.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,0,0,Ae.width,Ae.height,et,st,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,ft,Ae.width,Ae.height,0,et,st,Ae.data)}}}else{if(Rt=w.mipmaps,dt&&Nt){Rt.length>0&&qt++;let pt=Gt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,et,st,D[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,D[pt].width,D[pt].height,0,et,st,D[pt].data);for(let Zt=0;Zt<Rt.length;Zt++){let Pn=Rt[Zt].image[pt].image;dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,0,0,Pn.width,Pn.height,et,st,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,ft,Pn.width,Pn.height,0,et,st,Pn.data)}}else{dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,D[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,et,st,D[pt]);for(let Zt=0;Zt<Rt.length;Zt++){let Ae=Rt[Zt];dt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,0,0,et,st,Ae.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,ft,et,st,Ae.image[pt])}}}x(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),rt.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xe(I,w,z,tt,j,rt){let ct=r.convert(z.format,z.colorSpace),$=r.convert(z.type),J=E(z.internalFormat,ct,$,z.normalized,z.colorSpace),at=n.get(w),St=n.get(z);if(St.__renderTarget=w,!at.__hasExternalTextures){let D=Math.max(1,w.width>>rt),Z=Math.max(1,w.height>>rt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,J,D,Z,w.depth,0,ct,$,null):e.texImage2D(j,rt,J,D,Z,0,ct,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,St.__webglTexture,0,ye(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,St.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(I,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let tt=w.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,rt=p(w.stencilBuffer,j),ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),rt,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,I)}else{let tt=w.textures;for(let j=0;j<tt.length;j++){let rt=tt[j],ct=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),J=E(rt.internalFormat,ct,$,rt.normalized,rt.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),J,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(I,w,z){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let rt=tt?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||rt.width!==w.width||rt.height!==w.height)&&(rt.width=w.width,rt.height=w.height,w.depthTexture.needsUpdate=!0),tt?_t(w.depthTexture,0):xt(w.depthTexture,0);let ct=j.__webglTexture,$=ye(w),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,at=w.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ei)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,ct,0);else if(w.depthTexture.format===oi)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,J,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(I){let w=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=tt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Be(w.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],I,0):Be(w.__webglFramebuffer,I,0);else if(z){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),In(w.__webglDepthbuffer[tt],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),In(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(I,w,z){let tt=n.get(I);w!==void 0&&xe(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&on(I)}function vn(I){let w=I.texture,z=n.get(I),tt=n.get(w);I.addEventListener("dispose",P),A(I);let j=I.textures,rt=I.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,a.memory.textures++),rt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let J=0;J<w.mipmaps.length;J++)z.__webglFramebuffer[$][J]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ct)for(let $=0,J=j.length;$<J;$++){let at=n.get(j[$]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let at=r.convert(J.format,J.colorSpace),St=r.convert(J.type),D=E(J.internalFormat,at,St,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),Z=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),In(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)xe(z.__webglFramebuffer[$][J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else xe(z.__webglFramebuffer[$],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);x(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,J=j.length;$<J;$++){let at=j[$],St=n.get(at),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,St.__webglTexture),le(D,at),xe(z.__webglFramebuffer,I,at,i.COLOR_ATTACHMENT0+$,D,0),x(at)&&M(D)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),le($,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)xe(z.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,$,J);else xe(z.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,$,0);x(w)?M($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&on(I)}function k(I){let w=I.textures;for(let z=0,tt=w.length;z<tt;z++){let j=w[z];if(x(j)&&j.mipmapsAutoUpdate===!0){let rt=R(I),ct=n.get(j).__webglTexture;e.bindTexture(rt,ct),M(rt),e.unbindTexture()}}}let Mn=[];function _e(I){if(I.samples>0){if(lt(I)===!1){let w=I.textures,z=I.width,tt=I.height,j=i.COLOR_BUFFER_BIT,rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(I),$=w.length>1;if($)for(let at=0;at<w.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<w.length;at++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let St=n.get(w[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+at),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Mn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<w.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let St=n.get(w[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(I){let w=a.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function Dt(I,w){let z=I.colorSpace,tt=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==wr&&z!==bi&&(ee.getTransfer(z)===oe?(tt!==Wn||j!==rn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",z)),w}function Gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=Q,this.getTextureUnits=yt,this.setTextureUnits=bt,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Pt,this.setTextureCube=_t,this.rebindTextures=yn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=lt,this.dispose=B}function y_(i,t){function e(n,s=bi){let r,a=ee.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===oh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===Wn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===sa||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return r.COMPRESSED_R11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Al||n===ra||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:v_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,m=null,y=typeof XRWebGLBinding<"u",g=new kh,_={},b=e.getContextAttributes(),x=null,M=null,R=[],E=[],p=new Mt,v=null,A=null,S=new qe;S.viewport=new ue;let C=new qe;C.viewport=new ue;let P=[S,C],L=new Go,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xt=R[K];return xt===void 0&&(xt=new zs,R[K]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(K){let xt=R[K];return xt===void 0&&(xt=new zs,R[K]=xt),xt.getGripSpace()},this.getHand=function(K){let xt=R[K];return xt===void 0&&(xt=new zs,R[K]=xt),xt.getHandSpace()};function q(K){let xt=E.indexOf(K.inputSource);if(xt===-1)return;let wt=R[xt];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<R.length;K++){let xt=E[K];xt!==null&&(E[K]=null,R[K].disconnect(xt))}U=null,B=null,g.reset();for(let K in _)delete _[K];if(t.setRenderTarget(x),u=null,h=null,d=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Pt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?oi:ei,Pt=b.stencil?ds:Gn);let Wt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Wt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new un(h.textureWidth,h.textureHeight,{format:Wn,type:rn,depthTexture:new vi(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new un(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(K){for(let xt=0;xt<K.removed.length;xt++){let wt=K.removed[xt],Pt=E.indexOf(wt);Pt>=0&&(E[Pt]=null,R[Pt].disconnect(wt))}for(let xt=0;xt<K.added.length;xt++){let wt=K.added[xt],Pt=E.indexOf(wt);if(Pt===-1){for(let Wt=0;Wt<R.length;Wt++)if(Wt>=E.length){E.push(wt),Pt=Wt;break}else if(E[Wt]===null){E[Wt]=wt,Pt=Wt;break}if(Pt===-1)break}let _t=R[Pt];_t&&_t.connect(wt)}}function W(K,xt){xt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let xt=K.near,wt=K.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),L.near=C.near=S.near=xt,L.far=C.far=S.far=wt,(U!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=K.layers.mask|6,S.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Pt=K.parent,_t=L.cameras;W(L,Pt);for(let Wt=0;Wt<_t.length;Wt++)W(_t[Wt],Pt);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,L,Pt)};function Q(K,xt,wt){wt===null?K.matrix.copy(xt.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(xt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xt.projectionMatrix),K.projectionMatrixInverse.copy(xt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return _[K]};let yt=null;function bt(K,xt){if(f=xt.getViewerPose(c||a),m=xt,f!==null){let wt=f.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Pt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let Lt=0;Lt<wt.length;Lt++){let le=wt[Lt],ge=null;if(u!==null)ge=u.getViewport(le);else{let ke=d.getViewSubImage(h,le);ge=ke.viewport,Lt===0&&(t.setRenderTargetTextures(M,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(M))}let Qt=P[Lt];Qt===void 0&&(Qt=new qe,Qt.layers.enable(Lt),Qt.viewport=new ue,P[Lt]=Qt),Qt.matrix.fromArray(le.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(le.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ge.x,ge.y,ge.width,ge.height),Lt===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push(Qt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Lt=d.getDepthInformation(wt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Lt=0;Lt<wt.length;Lt++){let le=wt[Lt].camera;if(le){let ge=_[le];ge||(ge=new Fr,_[le]=ge);let Qt=d.getCameraImage(le);ge.sourceTexture=Qt}}}}for(let wt=0;wt<R.length;wt++){let Pt=E[wt],_t=R[wt];Pt!==null&&_t!==void 0&&_t.update(Pt,xt,c||a)}yt&&yt(K,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),m=null}let Bt=new _d;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}},b_=new se,Rd=new kt;Rd.set(-1,0,0,0,1,0,0,0,1);function S_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,vh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,b,x,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),h(g,_),_.isMeshPhysicalMaterial&&u(g,_,M)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),y(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,b,x):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===ze&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===ze&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let b=t.get(_),x=b.envMap,M=b.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rd),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,b,x){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*b,g.scale.value=x*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function h(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,b){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ze&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function y(g,_){let b=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={};function a(b,x){let M=x.program;n.uniformBlockBinding(b,M,s[b.id])}function o(b,x){let M=s[b.id];M===void 0&&(m(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",g));let R=x.program;n.updateUBOMapping(b,R);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let x=i.createBuffer(),M=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(b){let x=s[b.id],M=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,p=M.length;E<p;E++){let v=M[E];if(Array.isArray(v))for(let A=0,S=v.length;A<S;A++)f(v[A],E,A,R);else f(v,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,M,R){if(h(b,x,M,R)===!0){let E=b.__offset,p=b.value;if(Array.isArray(p)){let v=0;for(let A=0;A<p.length;A++){let S=p[A],C=y(S,!0);d(S,b.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function d(b,x,M){typeof b=="number"||typeof b=="boolean"?x[M]=b:b.isMatrix3?(x[M]=b.elements[0],x[M+1]=b.elements[1],x[M+2]=b.elements[2],x[M+3]=0,x[M+4]=b.elements[3],x[M+5]=b.elements[4],x[M+6]=b.elements[5],x[M+7]=0,x[M+8]=b.elements[6],x[M+9]=b.elements[7],x[M+10]=b.elements[8],x[M+11]=0):ArrayBuffer.isView(b)?x.set(b.subarray(0,x.length-M),M):b.toArray(x,M)}function h(b,x,M,R){let E=b.value,p=x+"_"+M;if(Array.isArray(E)){R[p]===void 0&&(R[p]=[]);let v=R[p],A=!1;for(let S=0;S<E.length;S++)u(E[S],v,S)===!0&&(A=!0);return A}return u(E,R,p)}function u(b,x,M){if(x[M]===void 0)return typeof b=="number"||typeof b=="boolean"?x[M]=b:ArrayBuffer.isView(b)?x[M]=b.slice():x[M]=b.clone(),!0;{let R=x[M];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return x[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function m(b){let x=b.uniforms,M=0,R=16;for(let p=0,v=x.length;p<v;p++){let A=Array.isArray(x[p])?x[p]:[x[p]];for(let S=0,C=A.length;S<C;S++){let P=A[S],L=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(x[p])||Array.isArray(P.value),B=M;for(let O=0,Y=L.length;O<Y;O++){let W=L[O],Q=y(W,U),yt=M%R,bt=yt%Q.boundary,Bt=yt+bt;M+=bt,Bt!==0&&R-Bt<Q.storage&&(M+=R-Bt),O===0&&(B=M),M+=Q.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((M-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let E=M%R;return E>0&&(M+=R-E),b.__size=M,b.__cache={},this}function y(b,x){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",b),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(b){let x=b.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function _(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:_}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function E_(){return li===null&&(li=new Lr(T_,16,16,Wi,Vn),li.name="DFG_LUT",li.minFilter=Qe,li.magFilter=Qe,li.wrapS=jn,li.wrapT=jn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Fl=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=rn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=u,g=new Set([jo,Ko,Jo]),_=new Set([rn,Gn,Qs,ds,Yo,Zo]),b=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,p=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,P=null,L=null,U=null,B=null;this._outputColorSpace=hn;let q=0,O=0,Y=null,W=-1,Q=null,yt=new ue,bt=new ue,Bt=null,K=new Vt(0),xt=0,wt=e.width,Pt=e.height,_t=1,Wt=null,Ee=null,Lt=new ue(0,0,wt,Pt),le=new ue(0,0,wt,Pt),ge=!1,Qt=new Ni,ke=new vo,Se=!1,_n=!1,xe=new se,In=new F,Be=new ue,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function vn(){return Y===null?_t:1}let k=n;function Mn(T,N){return e.getContext(T,N)}let _e,ye,lt,Ce,Dt,Gt,I,w,z,tt,j,rt,ct,$,J,at,St,D,Z,et,st,ft,dt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),k===null){let N="webgl2";if(k=Mn(N,T),k===null)throw Mn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(T){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ut("WebGLRenderer: "+T.message),T}function Nt(){_e=new Ox(k),_e.init(),st=new y_(k,_e),ye=new Ex(k,_e,t,st),lt=new x_(k,_e),ye.reversedDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),U=k.createFramebuffer(),B=k.createFramebuffer(),Ce=new zx(k),Dt=new i_,Gt=new __(k,_e,lt,Dt,ye,st,Ce),I=new Fx(S),w=new Bm(k),ft=new wx(k,w),z=new kx(k,w,Ce,ft),tt=new Gx(k,z,w,ft,Ce),D=new Hx(k,ye,Gt),J=new Ax(Dt),j=new n_(S,I,_e,ye,ft,J),rt=new S_(S,Dt),ct=new r_,$=new u_(_e),St=new Sx(S,I,lt,tt,m,l),at=new g_(S,tt,ye),dt=new w_(k,Ce,ye,lt),Z=new Tx(k,_e,Ce),et=new Bx(k,_e,Ce),Ce.programs=j.programs,S.capabilities=ye,S.extensions=_e,S.properties=Dt,S.renderLists=ct,S.shadowMap=at,S.state=lt,S.info=Ce}y!==rn&&(A=new Wx(y,e.width,e.height,o,s,r));let nt=new Bh(S,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T===void 0||T===_t||(_t=T,this.setSize(wt,Pt,!1))},this.getSize=function(T){return T.set(wt,Pt)},this.setSize=function(T,N,X=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Pt=N,e.width=Math.floor(T*_t),e.height=Math.floor(N*_t),X===!0&&(e.style.width=T+"px",e.style.height=N+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(wt*_t,Pt*_t).floor()},this.setDrawingBufferSize=function(T,N,X){wt=T,Pt=N,_t=X,e.width=Math.floor(T*X),e.height=Math.floor(N*X),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===rn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(yt)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,N,X,H){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,N,X,H),lt.viewport(yt.copy(Lt).multiplyScalar(vn()).round())},this.getScissor=function(T){return T.copy(le)},this.setScissor=function(T,N,X,H){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,N,X,H),lt.scissor(bt.copy(le).multiplyScalar(vn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(T){lt.setScissorTest(ge=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){Ee=T},this.getClearColor=function(T){return T.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,X=!0){let H=0;if(T){let G=!1;if(Y!==null){let ht=Y.texture.format;G=g.has(ht)}if(G){let ht=Y.texture.type,Tt=_.has(ht),ut=St.getClearColor(),vt=St.getClearAlpha(),It=ut.r,Ot=ut.g,te=ut.b;Tt?(b[0]=It,b[1]=Ot,b[2]=te,b[3]=vt,k.clearBufferuiv(k.COLOR,0,b)):(x[0]=It,x[1]=Ot,x[2]=te,x[3]=vt,k.clearBufferiv(k.COLOR,0,x))}else H|=k.COLOR_BUFFER_BIT}N&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),A!==null&&A.dispose(),St.dispose(),ct.dispose(),$.dispose(),Gt.dispose(),Dt.dispose(),I.dispose(),tt.dispose(),z.dispose(),ft.dispose(),dt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",uu),nt.removeEventListener("sessionend",fu),ji.stop()};function qt(T){T.preventDefault(),xh("WebGLRenderer: Context Lost."),C=!0}function Rt(){xh("WebGLRenderer: Context Restored."),C=!1;let T=Ce.autoReset,N=at.enabled,X=at.autoUpdate,H=at.needsUpdate,G=at.type;Nt(),Ce.autoReset=T,at.enabled=N,at.autoUpdate=X,at.needsUpdate=H,at.type=G}function pt(T){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let N=T.target;N.removeEventListener("dispose",Zt),Ae(N)}function Ae(T){Pn(T),Dt.remove(T)}function Pn(T){let N=Dt.get(T).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,H,G,ht){N===null&&(N=on);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=Mp(T,N,X,H,G);lt.setMaterial(H,Tt);let vt=X.index,It=1;if(H.wireframe===!0){if(vt=z.getWireframeAttribute(X),vt===void 0)return;It=2}let Ot=X.drawRange,te=X.attributes.position,At=Ot.start*It,Kt=(Ot.start+Ot.count)*It;ht!==null&&(At=Math.max(At,ht.start*It),Kt=Math.min(Kt,(ht.start+ht.count)*It)),vt!==null?(At=Math.max(At,0),Kt=Math.min(Kt,vt.count)):te!=null&&(At=Math.max(At,0),Kt=Math.min(Kt,te.count));let we=Kt-At;if(we<0||we===1/0)return;ft.setup(G,H,ut,X,vt);let he,ce=Z;if(vt!==null&&(he=w.get(vt),ce=et,ce.setIndex(he)),G.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*vn()),ce.setMode(k.LINES)):ce.setMode(k.TRIANGLES);else if(G.isLine){let Ge=H.linewidth;Ge===void 0&&(Ge=1),lt.setLineWidth(Ge*vn()),G.isLineSegments?ce.setMode(k.LINES):G.isLineLoop?ce.setMode(k.LINE_LOOP):ce.setMode(k.LINE_STRIP)}else G.isPoints?ce.setMode(k.POINTS):G.isSprite&&ce.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ge=G._multiDrawStarts,Et=G._multiDrawCounts,Je=G._multiDrawCount,ae=vt?w.get(vt).bytesPerElement:1,Qi=Dt.get(H).currentProgram.getUniforms();for(let Ve=0;Ve<Je;Ve++)Qi.setValue(k,"_gl_DrawID",Ve),ce.render(Ge[Ve]/ae,Et[Ve])}else if(G.isInstancedMesh)ce.renderInstances(At,we,G.count);else if(X.isInstancedBufferGeometry){let Ge=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,Ge);ce.renderInstances(At,we,Et)}else ce.render(At,we)};function hu(T,N,X,H){P!==null&&T.isNodeMaterial&&P.setObject(H,T),Se===!0&&J.setState(T,X,!1),T.transparent===!0&&T.side===ri&&T.forceSinglePass===!1?(T.side=ze,T.needsUpdate=!0,fr(T,N,H),T.side=Gi,T.needsUpdate=!0,fr(T,N,H),T.side=ri):fr(T,N,H)}this.compile=function(T,N,X=null){X===null&&(X=T),P!==null&&P.renderStart(T,N,X),E=$.get(X),E.init(N),v.push(E),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),_n=this.localClippingEnabled,Se=J.init(this.clippingPlanes,_n),Se===!0&&J.setGlobalState(this.clippingPlanes,N),P!==null&&at.render(E.state.shadowsArray,X,N);let H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let Tt=0;Tt<ht.length;Tt++){let ut=ht[Tt];hu(ut,X,N,G),H.add(ut)}else hu(ht,X,N,G),H.add(ht)}),E=v.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(T,N,X=null){let H=this.compile(T,N,X);return new Promise(G=>{function ht(){if(H.forEach(function(Tt){let vt=Dt.get(Tt).currentProgram;(vt===void 0||vt.isReady())&&H.delete(Tt)}),H.size===0){G(T);return}setTimeout(ht,10)}_e.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let rc=null;function yp(T){rc&&rc(T)}function uu(){ji.stop()}function fu(){ji.start()}let ji=new _d;ji.setAnimationLoop(yp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){rc=T,nt.setAnimationLoop(T),T===null?ji.stop():ji.start()},nt.addEventListener("sessionstart",uu),nt.addEventListener("sessionend",fu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(T,N);let X=nt.enabled===!0&&nt.isPresenting===!0,H=A!==null&&(Y===null||X)&&A.begin(S,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,N,Y),E=$.get(T,v.length),E.init(N),E.state.textureUnits=Gt.getTextureUnits(),v.push(E),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ke.setFromArrayCamera(N):Qt.setFromProjectionMatrix(xe,wn,N.reversedDepth),_n=this.localClippingEnabled,Se=J.init(this.clippingPlanes,_n),R=ct.get(T,p.length),R.init(),p.push(R),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=S.xr.getDepthSensingMesh();Tt!==null&&ac(Tt,N,-1/0,S.sortObjects)}ac(T,N,0,S.sortObjects),R.finish(),P!==null&&P.updateLights(E.state.lightsArray),S.sortObjects===!0&&R.sort(Wt,Ee),yn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,yn&&St.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Se===!0&&J.beginShadows();let G=E.state.shadowsArray;if(at.render(G,T,N),Se===!0&&J.endShadows(),(H&&A.hasRenderPass())===!1){let Tt=R.opaque,ut=R.transmissive;if(E.setupLights(),N.isArrayCamera){let vt=N.cameras;if(ut.length>0)for(let It=0,Ot=vt.length;It<Ot;It++){let te=vt[It];pu(Tt,ut,T,te)}yn&&St.render(T);for(let It=0,Ot=vt.length;It<Ot;It++){let te=vt[It];du(R,T,te,te.viewport)}}else ut.length>0&&pu(Tt,ut,T,N),yn&&St.render(T),du(R,T,N)}Y!==null&&O===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),H&&A.end(S),T.isScene===!0&&T.onAfterRender(S,T,N),ft.resetDefaultState(),W=-1,Q=null,v.pop(),v.length>0?(E=v[v.length-1],Gt.setTextureUnits(E.state.textureUnits),Se===!0&&J.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,P!==null&&P.renderEnd()};function ac(T,N,X,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Tt=N.isArrayCamera?ke:Qt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){H&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let ut=tt.update(T),vt=T.material;vt.visible&&R.push(T,ut,vt,X,Be.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=N.isArrayCamera?ke:Qt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let ut=tt.update(T),vt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Be.copy(ut.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(vt)){let It=ut.groups;for(let Ot=0,te=It.length;Ot<te;Ot++){let At=It[Ot],Kt=vt[At.materialIndex];Kt&&Kt.visible&&R.push(T,ut,Kt,X,Be.z,At,N)}}else vt.visible&&R.push(T,ut,vt,X,Be.z,null,N)}}}let ht=T.children;for(let Tt=0,ut=ht.length;Tt<ut;Tt++)ac(ht[Tt],N,X,H)}function du(T,N,X,H){let{opaque:G,transmissive:ht,transparent:Tt}=T;E.setupLightsView(X),Se===!0&&J.setGlobalState(S.clippingPlanes,X),H&&lt.viewport(yt.copy(H)),G.length>0&&Sa(G,N,X),ht.length>0&&Sa(ht,N,X),Tt.length>0&&Sa(Tt,N,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function pu(T,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let At=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new un(1,1,{generateMipmaps:!0,type:At?Vn:rn,minFilter:fs,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ht=E.state.transmissionRenderTarget[H.id],Tt=H.viewport||yt;ht.setSize(Tt.z*S.transmissionResolutionScale,Tt.w*S.transmissionResolutionScale);let ut=S.getRenderTarget(),vt=S.getActiveCubeFace(),It=S.getActiveMipmapLevel();S.setRenderTarget(ht),S.getClearColor(K),xt=S.getClearAlpha(),xt<1&&S.setClearColor(16777215,.5),S.clear(),yn&&St.render(X);let Ot=S.toneMapping;S.toneMapping=ai;let te=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Se===!0&&J.setGlobalState(S.clippingPlanes,H),Sa(T,X,H),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),_e.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Kt=0,we=N.length;Kt<we;Kt++){let he=N[Kt],{object:ce,geometry:Ge,material:Et,group:Je}=he;if(Et.side===ri&&ce.layers.test(H.layers)){let ae=Et.side;Et.side=ze,Et.needsUpdate=!0,mu(ce,X,H,Ge,Et,Je),Et.side=ae,Et.needsUpdate=!0,At=!0}}At===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}S.setRenderTarget(ut,vt,It),S.setClearColor(K,xt),te!==void 0&&(H.viewport=te),S.toneMapping=Ot}function Sa(T,N,X){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ht=T.length;G<ht;G++){let Tt=T[G],{object:ut,geometry:vt,group:It}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&H!==null&&(Ot=H),ut.layers.test(X.layers)&&mu(ut,N,X,vt,Ot,It)}}function mu(T,N,X,H,G,ht){P!==null&&G.isNodeMaterial&&P.setObject(T,G),T.onBeforeRender(S,N,X,H,G,ht),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(S,N,X,H,T,ht),G.transparent===!0&&G.side===ri&&G.forceSinglePass===!1?(G.side=ze,G.needsUpdate=!0,S.renderBufferDirect(X,N,H,G,T,ht),G.side=Gi,G.needsUpdate=!0,S.renderBufferDirect(X,N,H,G,T,ht),G.side=ri):S.renderBufferDirect(X,N,H,G,T,ht),T.onAfterRender(S,N,X,H,G,ht)}function gu(T){let N=0;for(let X of T)X.texture!==null&&N++;return N}function fr(T,N,X){N.isScene!==!0&&(N=on);let H=Dt.get(T),G=E.state.lights,ht=E.state.shadowsArray,Tt=G.state.version,ut=j.getParameters(T,G.state,ht,N,X,E.state.lightProbeGridArray),vt=j.getProgramCacheKey(ut),It=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=I.get(T.envMap||H.environment,Ot),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Zt),It=new Map,H.programs=It,H.programVariants=new Map);let te=It.get(vt);if(te!==void 0){if(H.currentProgram===te&&H.lightsStateVersion===Tt)return _u(T,ut),te}else ut.uniforms=j.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,X,ut),T.onBeforeCompile(ut,S),te=j.acquireProgram(ut,vt),It.set(vt,te),H.uniforms=ut.uniforms;let At=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=J.uniform),_u(T,ut),H.needsLights=Sp(T),H.lightsStateVersion=Tt,H.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=gu(E.state.lightProbeGridArray),H.currentProgram=te,H.uniformsList=null,te}function vp(T,N,X,H,G){let ht=Dt.get(T),Tt=ht.currentProgram.id+","+H+","+G,ut=ht.programVariants.get(Tt);return ut===void 0?(ut=fr(T,N,X),ht.programVariants.set(Tt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=H,ht.toneMapping=G),ut}function xu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=er.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function _u(T,N){let X=Dt.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Mp(T,N,X,H,G){N.isScene!==!0&&(N=on),Gt.resetTextureUnits();let ht=N.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ut=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ee.workingColorSpace,vt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=I.get(H.envMap||Tt,vt),Ot=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,te=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!X.morphAttributes.position,Kt=!!X.morphAttributes.normal,we=!!X.morphAttributes.color,he=ai;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(he=S.toneMapping);let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ge=ce!==void 0?ce.length:0,Et=Dt.get(H),Je=E.state.lights;if(Se===!0&&(_n===!0||T!==Q)){let pe=T===Q&&H.id===W;J.setState(H,T,pe)}let ae=!1,Qi=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Je.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==It||H.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==te||Et.morphTargets!==At||Et.morphNormals!==Kt||Et.morphColors!==we||Et.morphTargetsCount!==Ge||Et.numLightProbeGrids!==gu(E.state.lightProbeGridArray)?ae=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==he)&&(Qi=!0):(ae=!0,Et.__version=H.version);let Ve=Et.currentProgram;(ae===!0||Qi===!0)&&(Ve=Qi===!0?vp(H,N,G,ut,he):fr(H,N,G),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Ve,Et));let wa=!1,Ai=!1,ts=!1,ie=Ve.getUniforms(),Oe=Et.uniforms;if(lt.useProgram(Ve.program)&&(wa=!0,Ai=!0,ts=!0),H.id!==W&&(W=H.id,Ai=!0),wa||Q!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ie.setValue(k,"projectionMatrix",T.projectionMatrix),ie.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ie=ie.map.cameraPosition;Ie!==void 0&&Ie.setValue(k,In.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&ie.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ie.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ai=!0,ts=!0)}if(Et.needsLights&&(Je.state.sunShadowMap.length>0&&ie.setValue(k,"sunShadowMap",Je.state.sunShadowMap,Gt),Je.state.directionalShadowMap.length>0&&ie.setValue(k,"directionalShadowMap",Je.state.directionalShadowMap,Gt),Je.state.spotShadowMap.length>0&&ie.setValue(k,"spotShadowMap",Je.state.spotShadowMap,Gt),Je.state.pointShadowMap.length>0&&ie.setValue(k,"pointShadowMap",Je.state.pointShadowMap,Gt)),G.isSkinnedMesh){ie.setOptional(k,G,"bindMatrix"),ie.setOptional(k,G,"bindMatrixInverse");let pe=G.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ie.setValue(k,"boneTexture",pe.boneTexture,Gt))}G.isBatchedMesh&&(ie.setOptional(k,G,"batchingTexture"),ie.setValue(k,"batchingTexture",G._matricesTexture,Gt),ie.setOptional(k,G,"batchingIdTexture"),ie.setValue(k,"batchingIdTexture",G._indirectTexture,Gt),ie.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&ie.setValue(k,"batchingColorTexture",G._colorsTexture,Gt));let Ln=X.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&D.update(G,X,Ve),(Ai||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,ie.setValue(k,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Oe.envMapIntensity.value=N.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=E_()),Ai){if(ie.setValue(k,"toneMappingExposure",S.toneMappingExposure),Et.needsLights&&bp(Oe,ts),ht&&H.fog===!0&&rt.refreshFogUniforms(Oe,ht),rt.refreshMaterialUniforms(Oe,H,_t,Pt,E.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let pe=M,Ie=0;for(let Zn of E.state.lightProbeGridArray)Zn.texture!==null&&(pe.textures[Ie]=Zn.texture,pe.min[Ie]=Zn.boundingBox.min,pe.max[Ie]=Zn.boundingBox.max,pe.resolution[Ie]=Zn.resolution,pe.intensity[Ie]=Zn.intensity,Ie++);for(let Zn in pe)pe[Zn].length=Ie;Oe.probesSH.value=pe.textures,Oe.probesMin.value=pe.min,Oe.probesMax.value=pe.max,Oe.probesResolution.value=pe.resolution,Oe.probesIntensity.value=pe.intensity}er.upload(k,xu(Et),Oe,Gt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(er.upload(k,xu(Et),Oe,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ie.setValue(k,"center",G.center),ie.setValue(k,"modelViewMatrix",G.modelViewMatrix),ie.setValue(k,"normalMatrix",G.normalMatrix),ie.setValue(k,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let pe=H.uniformsGroups;for(let Ie=0,Zn=pe.length;Ie<Zn;Ie++){let vu=pe[Ie];dt.update(vu,Ve),dt.bind(vu,Ve)}}return Ve}function bp(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Sp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,N,X){let H=Dt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=N,Dt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let X=Dt.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,X=0){Y=T,q=N,O=X;let H=null,G=!1,ht=!1;if(T){let ut=Dt.get(T);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),yt.copy(T.viewport),bt.copy(T.scissor),Bt=T.scissorTest,lt.viewport(yt),lt.scissor(bt),lt.setScissorTest(Bt),W=-1;return}else if(ut.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(ut.__hasExternalTextures)Gt.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(ut.__boundDepthTexture!==Ot){if(Ot!==null&&Dt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let vt=T.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ht=!0);let It=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[N])?H=It[N][X]:H=It[N],G=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?H=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[X]:H=It,yt.copy(T.viewport),bt.copy(T.scissor),Bt=T.scissorTest}else yt.copy(Lt).multiplyScalar(_t).round(),bt.copy(le).multiplyScalar(_t).round(),Bt=ge;if(X!==0&&(H=L),lt.bindFramebuffer(k.FRAMEBUFFER,H)&&lt.drawBuffers(T,H),lt.viewport(yt),lt.scissor(bt),lt.setScissorTest(Bt),G){let ut=Dt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,X)}else if(ht){let ut=N;for(let vt=0;vt<T.textures.length;vt++){let It=Dt.get(T.textures[vt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+vt,It.__webglTexture,X,ut)}}else if(T!==null&&X!==0){let ut=Dt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,X)}W=-1};function yu(T){let N=Dt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=ye.textureFormatReadable(T.format),N.__typeReadable=ye.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,X,H,G,ht,Tt,ut=0){if(!(T&&T.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt]),Array.isArray(vt)&&(vt=vt[0]),vt){let It=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,vt);try{let Ot=T.textures[ut],te=Ot.format,At=Ot.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Kt=yu(Ot);if(Kt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&X>=0&&X<=T.height-G&&k.readPixels(N,X,H,G,st.convert(te),st.convert(At),ht)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,H,G,ht,Tt,ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(N>=0&&N<=T.width-H&&X>=0&&X<=T.height-G){let It=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,vt);let Ot=T.textures[ut],te=Ot.format,At=Ot.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Kt=yu(Ot);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,we),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(N,X,H,G,st.convert(te),st.convert(At),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,It);let he=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hf(k,he,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,we),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(we),k.deleteSync(he),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,X=0){let H=Math.pow(2,-X),G=Math.floor(T.image.width*H),ht=Math.floor(T.image.height*H),Tt=N!==null?N.x:0,ut=N!==null?N.y:0;Gt.setTexture2D(T,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Tt,ut,G,ht),lt.unbindTexture()},this.copyTextureToTexture=function(T,N,X=null,H=null,G=0,ht=0){let Tt,ut,vt,It,Ot,te,At,Kt,we,he=T.isCompressedTexture?T.mipmaps[ht]:T.image;if(X!==null)Tt=X.max.x-X.min.x,ut=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Ot=X.min.y,te=X.isBox3?X.min.z:0;else{let ie=Math.pow(2,-G);Tt=Math.floor(T.width*ie),ut=Math.floor(T.height*ie),T.isDataArrayTexture?vt=he.depth:T.isData3DTexture?vt=Math.floor(he.depth*ie):vt=1,It=0,Ot=0,te=0}H!==null?(At=H.x,Kt=H.y,we=H.z):(At=0,Kt=0,we=0);let ce=st.convert(N.format),Ge=st.convert(N.type),Et;N.isData3DTexture?(Gt.setTexture3D(N,0),Et=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Et=k.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Et=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let Je=lt.getParameter(k.UNPACK_ROW_LENGTH),ae=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),Qi=lt.getParameter(k.UNPACK_SKIP_PIXELS),Ve=lt.getParameter(k.UNPACK_SKIP_ROWS),wa=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,he.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,te);let Ai=T.isDataArrayTexture||T.isData3DTexture,ts=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ie=Dt.get(T),Oe=Dt.get(N),Ln=Dt.get(ie.__renderTarget),pe=Dt.get(Oe.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,Ln.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ie=0;Ie<vt;Ie++)Ai&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,G,te+Ie),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,ht,we+Ie)),k.blitFramebuffer(It,Ot,It+Tt,Ot+ut,At,Kt,At+Tt,Kt+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Dt.has(T)){let ie=Dt.get(T),Oe=Dt.get(N);lt.bindFramebuffer(k.READ_FRAMEBUFFER,U),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Ln=0;Ln<vt;Ln++)Ai?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ie.__webglTexture,G,te+Ln):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ie.__webglTexture,G),ts?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.__webglTexture,ht,we+Ln):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oe.__webglTexture,ht),G!==0?k.blitFramebuffer(It,Ot,It+Tt,Ot+ut,At,Kt,At+Tt,Kt+ut,k.COLOR_BUFFER_BIT,k.NEAREST):ts?k.copyTexSubImage3D(Et,ht,At,Kt,we+Ln,It,Ot,Tt,ut):k.copyTexSubImage2D(Et,ht,At,Kt,It,Ot,Tt,ut);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Et,ht,At,Kt,we,Tt,ut,vt,ce,Ge,he.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,ht,At,Kt,we,he.width,he.height,vt,ce,he.data):k.texSubImage3D(Et,ht,At,Kt,we,Tt,ut,vt,ce,Ge,he):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ht,At,Kt,Tt,ut,ce,Ge,he.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ht,At,Kt,he.width,he.height,ce,he.data):k.texSubImage2D(k.TEXTURE_2D,ht,At,Kt,Tt,ut,ce,Ge,he);lt.pixelStorei(k.UNPACK_ROW_LENGTH,Je),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Qi),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Ve),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,wa),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){q=0,O=0,Y=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var zl=["C","B","A","S"],Si=["#58d66d","#3fa9ff","#c86bff","#ffc928"],Ze=["#2f8dff","#ff4b4b"],zh=["Bleus","Rouges"];var ca=i=>130+i*85,Hh=[30,120,270,750],Id=[80,160,320,800],Pd=120,Ct=[{n:"Chevalier",rk:0,cost:0,role:"Solide, au contact",hp:6650,spd:5.7,r:.62,col:"#c9d3e0",atk:{n:"\xC9p\xE9e",d:"Tranche les ennemis devant toi",k:"melee",dmg:410,cd:.62,range:2.7,arc:1.15},s:{n:"Charge",d:"Fonce et assomme",cd:7,k:"dash",dist:6.5,dmg:670,stun:.8},u:{n:"Rempart",d:"D\xE9g\xE2ts re\xE7us divis\xE9s par 2, et soin",k:"guard",t:3,heal:.3}},{n:"Magicien",rk:1,cost:800,role:"Explosions \xE0 distance",hp:5900,spd:5.9,r:.55,col:"#ff7a2f",atk:{n:"\xC9tincelle",d:"Lance un projectile de feu",k:"shot",dmg:510,cd:.68,range:8.5,v:17,look:0},s:{n:"Boule de feu",d:"Explose en touchant",cd:6,k:"shot",dmg:1370,range:10,v:14,look:1,splash:2.6,r:.5},u:{n:"Givre",d:"G\xE8le tout autour de toi",k:"nova",r:5,dmg:1080,stun:2}},{n:"Archer",rk:0,cost:350,role:"Tire tr\xE8s loin",hp:4200,spd:6.1,r:.55,col:"#4fbf4a",atk:{n:"Fl\xE8che",d:"Tire tr\xE8s loin et tr\xE8s vite",k:"shot",dmg:350,cd:.55,range:10.5,v:24,look:5},s:{n:"Rafale",d:"6 fl\xE8ches en \xE9ventail",cd:6,k:"shot",dmg:360,range:9.5,v:23,look:5,count:6,fan:.13},u:{n:"Pluie de fl\xE8ches",d:"Une zone reste sous les fl\xE8ches",k:"zone",range:10,r:3.6,t:4,dps:780,look:1}},{n:"N\xE9cromancien",rk:3,cost:5e3,role:"Commande un squelette g\xE9ant",hp:8300,spd:5.9,r:.55,col:"#7dff6b",atk:{n:"Cr\xE2ne maudit",d:"Lance un projectile \xE0 distance",k:"shot",dmg:710,cd:.7,range:8,v:15,look:6},s:{n:"Squelettes",d:"Appelle 3 squelettes pendant 5 s",cd:9,k:"sum",pet:"squel",count:3},u:{n:"Squelette g\xE9ant",d:"Il combat jusqu'\xE0 sa mort ou la tienne, sans jamais se soigner. Ton super ne se recharge pas tant qu'il vit : r\xE9appuie pour le sacrifier",k:"giant",pet:"geant"}},{n:"Ninja",rk:1,cost:800,role:"Rapide et sournois",hp:6750,spd:6.7,r:.55,col:"#5b4bff",atk:{n:"Lames jumelles",d:"Frappe tr\xE8s vite, de tout pr\xE8s",k:"melee",dmg:350,cd:.36,range:2.4,arc:1},s:{n:"Lame \xE9clair",d:"Traverse les ennemis",cd:5,k:"dash",dist:7.5,dmg:1140,stun:0},u:{n:"Ombre",d:"Invisible 5 s, prochain coup \xD74",k:"stealth",t:5,mul:4}},{n:"Tank",rk:1,cost:800,role:"Gros chevalier, encaisse tout",hp:8750,spd:5.5,r:.78,col:"#7f93b5",atk:{n:"Marteau",d:"Frappe large les ennemis devant toi",k:"melee",dmg:410,cd:.8,range:2.9,arc:1.3},s:{n:"Provocation",d:"\xC9tourdit et attire les monstres sur toi",cd:8,k:"taunt",r:4.5,dmg:440,stun:.8,t:1.2},u:{n:"Mur d'acier",d:"Soigne et prot\xE8ge toute l'\xE9quipe 5 s",k:"wall",r:9,t:5,heal:.2}},{n:"G\xE9ant",rk:2,cost:2800,role:"\xC9norme, \xE9crase tout",hp:8550,spd:5.6,r:.85,col:"#d98c4a",atk:{n:"Massue",d:"Gros coup large autour de lui",k:"melee",dmg:470,cd:.78,range:3.3,arc:1.3},s:{n:"S\xE9isme",d:"Saute et \xE9crase la zone",cd:7,k:"jump",range:7.5,r:3.3,dmg:860,stun:.7},u:{n:"Col\xE8re du titan",d:"Grandit 8 s, d\xE9g\xE2ts +50 %",k:"titan",t:8,heal:.25}},{n:"Archimage",rk:2,cost:2800,role:"Foudre et m\xE9t\xE9ore",hp:5050,spd:6,r:.58,col:"#5fd8ff",atk:{n:"Orbe de foudre",d:"Explose en touchant",k:"shot",dmg:610,cd:.7,range:9,v:18,look:4,splash:1.5},s:{n:"\xC9clair",d:"Saute sur 4 ennemis",cd:6,k:"chain",range:9,dmg:1010,hops:4},u:{n:"M\xE9t\xE9ore",d:"\xC9norme explosion",k:"meteor",range:9,r:4,dmg:2160,wait:.9,stun:.5}},{n:"Dragonnier",rk:2,cost:2800,role:"Crache le feu",hp:7e3,spd:5.9,r:.65,col:"#ff4d3d",atk:{n:"Souffle de feu",d:"Br\xFBle les ennemis devant toi",k:"melee",dmg:320,cd:.4,range:5,arc:.5,fire:1},s:{n:"Lance ardente",d:"Traverse et br\xFBle en ligne",cd:6,k:"shot",dmg:1140,range:11,v:20,look:1,r:.7,pierce:1},u:{n:"Dragon",d:"Ton dragon combat avec toi",k:"sum",pet:"dragon",count:1}},{n:"Barbare",rk:0,cost:350,role:"Fonce et tourbillonne",hp:6550,spd:6.1,r:.62,col:"#e8a565",atk:{n:"Hache",d:"Gros coups de hache devant toi",k:"melee",dmg:490,cd:.68,range:2.8,arc:1.2},s:{n:"Tourbillon",d:"Tourne et frappe tout autour en marchant",cd:8,k:"whirl",r:3.2,t:2,dps:1020},u:{n:"Rage",d:"Plus rapide et d\xE9g\xE2ts +30 %",k:"rage",t:6,heal:.25}},{n:"Artificier",rk:1,cost:800,role:"Bombes et tourelle",hp:6350,spd:5.8,r:.58,col:"#8b8f99",atk:{n:"Bombe",d:"Explose en touchant",k:"shot",dmg:410,cd:.85,range:8,v:13,look:12,splash:1.7},s:{n:"Tourelle",d:"Pose une tourelle qui tire toute seule 14 s",cd:12,k:"sum",pet:"tourelle",count:1},u:{n:"Tapis de bombes",d:"7 bombes tombent sur la zone",k:"barrage",range:8,r:3.6,rad:2,bombs:7,dmg:540,wait:.5}},{n:"Vampire",rk:2,cost:2800,role:"Vole la vie de ses cibles",hp:6400,spd:6.3,r:.6,col:"#a3123a",atk:{n:"Griffes",d:"Frappe vite et vole de la vie",k:"melee",dmg:440,cd:.5,range:2.8,arc:1.1,steal:.22},s:{n:"Morsure",d:"Bondit et mord les ennemis travers\xE9s",cd:6,k:"dash",dist:6.5,dmg:910,stun:.3,steal:.4},u:{n:"Nuit de sang",d:"Aspire la vie de tous les ennemis proches",k:"drain",r:5.5,dmg:1370,heal:.15}},{n:"Roi des D\xF4mes",rk:3,cost:5e3,role:"La l\xE9gende du royaume",hp:7400,spd:6,r:.68,col:"#ffd84f",atk:{n:"Lames de lumi\xE8re",d:"Traversent tous les ennemis",k:"shot",dmg:450,cd:.55,range:9.5,v:22,look:13,pierce:1},s:{n:"D\xF4me royal",d:"Un d\xF4me divise par 2 les d\xE9g\xE2ts re\xE7us par l'\xE9quipe et br\xFBle les ennemis",cd:10,k:"dome",r:4.2,t:4,dps:370},u:{n:"Jugement",d:"Une \xE9p\xE9e tombe sur 8 ennemis proches",k:"judge",r:10,dmg:1910,max:8,wait:.7}},{n:"Ph\xE9nix",rk:3,cost:5e3,role:"Br\xFBle tout et rena\xEEt de ses cendres",hp:4850,spd:6.2,r:.62,col:"#ff8a2a",atk:{n:"Plumes de feu",d:"3 plumes br\xFBlantes en \xE9ventail",k:"shot",dmg:180,cd:.6,range:8.5,v:19,look:14,count:3,fan:.17,unit:"plume"},s:{n:"Plongeon ardent",d:"S'envole, s'\xE9crase et laisse le sol en feu",cd:8,k:"jump",range:8.5,r:3.4,dmg:870,stun:.4,burn:3,dps:300,t:3},u:{n:"Renaissance",d:"Pendant 10 s, si tu meurs, tu renais dans une explosion",k:"rebirth",r:5,t:10,dmg:920,back:.35,heal:.25}},{n:"Ma\xEEtre du Temps",rk:3,cost:5e3,role:"Ralentit, revient en arri\xE8re, fige tout",hp:6e3,spd:6,r:.6,col:"#5fe0c8",atk:{n:"Sph\xE8re du temps",d:"Explose et ralentit les ennemis",k:"shot",dmg:420,cd:.62,range:9.5,v:18,look:15,splash:1.7,slow:1},s:{n:"Retour en arri\xE8re",d:"Te ram\xE8ne o\xF9 tu \xE9tais il y a 3 s, avec ta vie d'alors, et frappe aux deux endroits",cd:9,k:"rewind",r:3.2,dmg:750},u:{n:"Arr\xEAt du temps",d:"Fige tous les ennemis autour de toi",k:"nova",r:7.5,dmg:830,stun:2,look:8}},{n:"Samoura\xEF C\xE9leste",rk:3,cost:5e3,role:"Rapide, pare et foudroie",hp:7500,spd:6.6,r:.6,col:"#d6fbff",atk:{n:"Danse du sabre",d:"Le 3e coup d'affil\xE9e lance une lame de vent",k:"melee",dmg:460,cd:.42,range:2.9,arc:1.15,combo:{dmg:620,range:8,v:21,look:16,pierce:1,r:.7}},s:{n:"Parade",d:"Aucun d\xE9g\xE2t pendant 1 s, et 60 % de chaque coup re\xE7u est renvoy\xE9",cd:8,k:"parry",t:1,refl:.6},u:{n:"Trois \xE9clairs",d:"Frappe 3 fois d'un ennemi \xE0 l'autre, intouchable",k:"blink",r:9,dmg:810,hits:3,gap:.22}},{n:"Faucheur d'\xC2mes",rk:3,cost:5e3,role:"Plus il tue, plus il est fort",hp:8650,spd:6,r:.64,col:"#3dffc0",atk:{n:"Grande faux",d:"Chaque ennemi tu\xE9 donne +4 % de d\xE9g\xE2ts, jusqu'\xE0 +40 %. Perdu si tu meurs",k:"melee",dmg:700,cd:.66,range:3.4,arc:1.5,soul:.04},s:{n:"Cha\xEEnes",d:"Attire vers toi les ennemis pris dans la ligne",cd:8,k:"hook",range:8.5,w:1.7,max:3,dmg:830,stun:.5},u:{n:"Moisson",d:"Frappe autour de toi et ach\xE8ve ceux qui passent sous 10 % de vie",k:"reap",r:6,dmg:1490,exec:.1}},{n:"Seigneur du Vide",rk:3,cost:5e3,role:"Portails et trou noir",hp:6100,spd:6,r:.6,col:"#9b5cff",atk:{n:"Orbe du vide",d:"Traverse tous les ennemis",k:"shot",dmg:520,cd:.62,range:9.5,v:17,look:17,pierce:1,r:.5},s:{n:"Portails",d:"Ouvre 2 portails pour ton \xE9quipe pendant 6 s. Les deux explosent et \xE9tourdissent en s'ouvrant",cd:9,k:"portal",range:9.5,r:3.2,stun:.8,dmg:870,t:6},u:{n:"Trou noir",d:"Aspire les ennemis, puis explose",k:"hole",range:9,r:5.5,t:2.2,dps:340,dmg:2060,stun:.5,pull:3.2}}],Tn={cd:3,v:15,t:.3},En=i=>Ct[i].rk,Gh=[0,1,2,3].map(i=>Ct.map((t,e)=>e).filter(t=>Ct[t].rk===i)),zt={champi:{n:"Champignon",b:0,rk:0,hp:950,dmg:150,cd:1.3,reach:1.1,spd:2.9,r:.6,ag:6.5,h:1.4},gobelin:{n:"Gobelin lanceur",b:0,rk:0,hp:800,dmg:130,cd:1.7,range:7,v:9,look:8,spd:3.3,r:.5,ag:8,h:1.4},ours:{n:"Ours",b:0,rk:1,hp:3300,dmg:300,cd:1.3,reach:1.4,spd:4.1,r:.95,ag:8,h:1.9,sp:{k:"charge",cd:8,dmg:480,dist:7,w:.7}},magebois:{n:"Magicien des bois",b:0,rk:1,hp:2400,dmg:330,cd:1.9,range:8.5,v:9,look:9,spd:3,r:.55,ag:9.5,h:2},arbre:{n:"Grand arbre",b:0,rk:2,hp:8800,dmg:520,cd:1.7,reach:2.4,spd:2.5,r:1.3,ag:9,h:4,sp:{k:"line",cd:7,dmg:780,len:9,wd:1.3,w:.9}},spectre:{n:"Spectre",b:0,rk:2,hp:5600,dmg:440,cd:1.1,reach:1.4,spd:4.8,r:.6,ag:6,h:2.1},golem:{n:"Golem de pierre",b:0,rk:3,hp:19e3,dmg:640,cd:2,range:11,v:11,look:10,spd:2.6,r:1.8,ag:12,h:4.4,splash:1.8,split:"golemin",sp:{k:"slam",cd:7,dmg:1e3,rad:5,w:.9}},golemin:{n:"Petit golem",b:0,rk:1,hp:3600,dmg:330,cd:1.4,reach:1.3,spd:3.6,r:.9,ag:12,h:2,extra:1},diablotin:{n:"Diablotin",b:1,rk:0,hp:900,dmg:140,cd:1.1,reach:1.1,spd:3.8,r:.5,ag:7,h:1.3},sqarcher:{n:"Squelette archer",b:1,rk:0,hp:780,dmg:140,cd:1.7,range:7.5,v:12,look:5,spd:3,r:.5,ag:8.5,h:1.6},scorpion:{n:"Scorpion",b:1,rk:1,hp:2700,dmg:200,cd:1.9,range:7.5,v:10,look:11,poison:90,spd:3.6,r:.95,ag:8.5,h:1.3},golave:{n:"Golem de lave",b:1,rk:1,hp:3900,dmg:340,cd:1.6,reach:1.7,spd:2.6,r:1.05,ag:7.5,h:2.4,sp:{k:"slam",cd:8,dmg:460,rad:3.2,w:.8}},troll:{n:"Troll rouge",b:1,rk:2,hp:8400,dmg:540,cd:1.4,reach:1.9,spd:5,r:1.1,ag:9,h:3,sp:{k:"charge",cd:9,dmg:720,dist:8,w:.75}},necro:{n:"N\xE9cromancien",b:1,rk:2,hp:5400,dmg:420,cd:1.9,range:9,v:10,look:6,spd:3,r:.6,ag:10,h:2.1,sp:{k:"sum",cd:13,pet:"zombie",count:4,w:.8}},zombie:{n:"Zombie",b:1,rk:0,hp:600,dmg:120,cd:1.3,reach:1,spd:2.9,r:.5,ag:10,h:1.6,extra:1,life:25},chevalier:{n:"Chevalier noir",b:1,rk:3,hp:17500,dmg:620,cd:1.1,reach:2.2,spd:5.4,r:1.1,ag:11,h:3,sp:{k:"charge",cd:6,dmg:1050,dist:10,w:.65}},squel:{n:"Squelette",pet:1,hp:475,dmg:200,cd:.9,reach:1.1,spd:6.3,r:.45,ag:8,h:1.5,life:5},geant:{n:"Squelette g\xE9ant",pet:1,keep:1,size:2.3,hp:12e3,dmg:1e3,cd:1.5,reach:2,spd:5.6,r:1.1,ag:11,h:3.5},dragon:{n:"Dragon",pet:1,hp:6500,dmg:620,cd:1.1,range:7.5,v:15,look:1,splash:2,spd:6.3,r:1.2,ag:10,h:2.6,life:18},tourelle:{n:"Tourelle",pet:1,hp:2e3,dmg:150,cd:.55,range:8.5,v:20,look:12,spd:0,r:.7,ag:9.5,h:1.7,life:14},soldat:{n:"Soldat",army:1,hp:1600,dmg:170,cd:1,reach:1.4,spd:2.7,r:.5,ag:7,h:1.7},cheval:{n:"Cheval de bois",army:1,walls:1,hp:12500,dmg:1e3,cd:1.8,reach:1.9,spd:2.4,r:1.4,ag:0,h:3.6},boss:{n:"Le Colosse",b:2,rk:3,extra:1,hp:6e4,dmg:620,cd:1.5,reach:2.6,spd:3.4,r:2.1,ag:11,h:5.2,sp:{k:"slam",cd:5,dmg:950,rad:5.5,w:1},sp2:{k:"charge",cd:5,dmg:900,dist:12,w:.9}},coeur:{n:"C\u0153ur",hp:33e3,dmg:780,cd:.6,range:9,v:18,look:7,spd:0,r:1.5,ag:9,h:3.2}},Xn=Object.keys(zt);Xn.forEach((i,t)=>{zt[i].i=t,zt[i].key=i});var Vh=.4,Bl=[{farm:"Baby Jo en approche",battle:"La Bataille de Baby Jo",focus:0,q:[8,4,2,1],respawn:5,horse:1},{farm:"Testo en approche",battle:"La Bataille des Hommes",focus:1,q:[8,4,2,1],respawn:7,horse:1.35},{farm:"JawLine en approche",battle:"La Bataille des Giga Chad",focus:2,q:[8,4,2,1],respawn:9,horse:1.8},{farm:"Poire au p'tit d\xE9j",battle:"La Guerre des Dieux",focus:2,q:[8,4,2,1],respawn:11,horse:2.6}],qn=i=>i<Bl.length?Bl[i]:{...Bl[3],horse:Bl[3].horse*1.35**(i-3)},hi={stage:2,after:5,bonus:.25,time:120},ot={COUNT:0,FARM:1,PREP:2,INTRO:3,FIGHT:4,RESULT:5,END:7},ha={COUNT:4,FARM:120,PREP:5,INTRO:3.5,FIGHT:90,RESULT:4},sr=[{n:"Armes",d:"+8 % de d\xE9g\xE2ts pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"sword"},{n:"Armures",d:"+8 % de vie pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"armor"},{n:"Ch\xE2teau",d:"C\u0153ur r\xE9par\xE9 et +15 % de vie",cost:[600,1200,1900,2800,3800],ic:"castle"},{n:"Cheval de bois",d:"Attaque le C\u0153ur. Plus cher, plus de vie",cost:[1200,1600,2100,2700,3400],ic:"horse"}],ua=(i,t)=>sr[i]?.cost[t]??(i===3?3400+700*(t-4):void 0),Hl=[["#ffb13b",.3,1.4],["#ff5a1f",.55,1.3],["#c04bff",.26,1.4],["#ffe27a",.62,1],["#5fd8ff",.36,1.8],["#fff0c9",.15,4.5],["#7dff6b",.32,1.4],["#8f7bff",.34,1.5],["#b9b3a6",.24,1],["#ffd23b",.38,1.2],["#8b8f99",.75,1],["#a6e22e",.3,1.3],["#4a4560",.4,1],["#fff3a8",.3,2.8],["#ff8a2a",.24,2.6],["#5fe0c8",.4,1.1],["#d6fbff",.55,.7],["#8a3dff",.5,1.1]];var rr={s:new Hn(.5,12,8),q:new Hn(.5,8,6),b:new Ui(1,1,1),c:new os(.5,.5,1,10),k:new Ws(.5,1,10),p:new Ws(.5,1,4),t:new os(.32,.5,1,10),i:new cs(.5,0),o:new qr(.4,.12,6,14),h:new Hn(.5,12,5,0,Math.PI*2,0,Math.PI/2)};for(let i in rr)rr[i]=rr[i].index?rr[i].toNonIndexed():rr[i];var fa=new Vt,Wh=new se,A_=new tn,R_=new zn,C_=new F,I_=new F,Ld=new kt,Fd="#1b1330";function Wl(i,t=.045){let e=[],n=[],s=[],r=new F,a=new F,o=new Vt(Fd);for(let[c,f,d=0,h=0,u=0,m=1,y=m,g=m,_=0,b=0,x=0,M]of i){let R=rr[c],E=R.attributes.position,p=R.attributes.normal;fa.set(f),Wh.compose(C_.set(d,h,u),A_.setFromEuler(R_.set(_,b,x)),I_.set(m,y,g)),Ld.getNormalMatrix(Wh);let v=[],A=[],S=new Map;for(let C=0;C<E.count;C++){r.fromBufferAttribute(E,C);let P=r.toArray().map(B=>Math.round(B*500)).join();r.applyMatrix4(Wh),a.fromBufferAttribute(p,C).applyMatrix3(Ld).normalize(),v.push(r.clone()),A.push(a.clone());let L=S.get(P);L?L.add(a):S.set(P,a.clone()),v[C].key=P,e.push(r.x,r.y,r.z),n.push(a.x,a.y,a.z);let U=.86+.14*Math.max(0,a.y);s.push(fa.r*U,fa.g*U,fa.b*U)}if(t&&!M)for(let C=0;C<v.length;C+=3)for(let P of[C,C+2,C+1]){let L=S.get(v[P].key),U=L.length()||1;e.push(v[P].x+L.x/U*t,v[P].y+L.y/U*t,v[P].z+L.z/U*t),n.push(0,-1,0),s.push(o.r,o.g,o.b)}}let l=new Pe;return l.setAttribute("position",new $t(e,3)),l.setAttribute("normal",new $t(n,3)),l.setAttribute("color",new $t(s,3)),l.computeBoundingSphere(),l}var gn=(i,t,e=.17,n=.13,s="#1b1330")=>[["q","#fff",-e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q","#fff",e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q",s,-e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1],["q",s,e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1]],Rn=(i,t,e,n,s)=>[["q",s,-e,i,t,n,n*.8,n*.6,0,0,0,1],["q",s,e,i,t,n,n*.8,n*.6,0,0,0,1]],An=(i,t,e,n=Fd)=>[["b",n,-e,i,t,.2,.06,.06,0,0,-.35,1],["b",n,e,i,t,.2,.06,.06,0,0,.35,1]],Gl="#ffc79a",re="#ffcb2e",Vl="#cfd9e8",wi="#9a5b2c",Ne=(i,t)=>({body:{p:[0,0,0],g:[["s",t.torso,0,.72,0,.78,.78,.62],["c",i,0,.55,0,.74,.16,.6],["s",t.skin||Gl,0,1.38,.02,.86,.8,.8],...t.noeyes?[]:gn(1.4,.4),...t.cape?[["b",i,0,.72,-.36,.74,.9,.08,.22]]:[],...t.extra]},armL:{p:[-.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||Gl,-.03,-.27,.14,.27],...t.left||[]]},armR:{p:[.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||Gl,.03,-.27,.14,.27],...t.right||[]]},legL:{p:[-.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]},legR:{p:[.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]}}),Dd=(i,t=1.5)=>[["c",wi,.05,-.1,.24,.09,t,.09],["i",i,.05,-.1+t/2+.12,.24,.36]],fe=(i,t=.6)=>"#"+fa.set(i).multiplyScalar(t*t).getHexString(),P_=[i=>Ne(i,{torso:Vl,sleeve:Vl,boot:"#7d8aa3",cape:1,extra:[["h",Vl,0,1.42,-.02,.98,1,.94],["b","#8a97ad",0,1.46,.44,.9,.1,.1],["k",i,0,2.05,-.05,.22,.5,.4]],right:[["b","#eef4ff",.05,.3,.2,.14,1,.05,.5],["b",re,.05,-.12,.12,.4,.1,.12,.5]],left:[["c",i,-.12,-.22,.24,.78,.1,.78,1.57],["c",re,-.12,-.22,.3,.3,.1,.3,1.57]]}),i=>Ne(i,{torso:i,cape:1,leg:fe(i),extra:[["c",fe(i),0,1.66,0,1.25,.08,1.2],["k",i,0,2.08,-.05,.8,.9,.8,-.15],["c",i,0,1.76,0,.74,.13,.74],["t",i,0,.42,0,.9,.5,.8]],right:Dd("#ffd23b")}),i=>Ne(i,{torso:i,cape:1,leg:"#6b4a2b",extra:[["h",fe(i,.75),0,1.42,-.05,1,1.05,1],["k",fe(i,.75),0,1.72,-.45,.5,.7,.4,-1.2],["c",wi,.2,.95,-.4,.22,.7,.22,0,0,-.4]],left:[["o",wi,-.05,-.22,.3,.9,1.7,.5,0,1.57],["b","#f5efe0",-.05,-.22,.12,.02,1.3,.02,0,0,0,1]]}),i=>Ne(i,{torso:fe(i,.42),skin:"#e9efe0",noeyes:1,hand:"#e9efe0",leg:fe(i,.28),extra:[...Rn(1.4,.4,.17,.22,"#7dff6b"),["h",fe(i,.42),0,1.36,-.08,1.06,1.15,1.02],["t",fe(i,.42),0,.42,0,.95,.6,.85],["b",i,0,.8,.32,.2,.6,.06],["b","#1b1330",0,1.14,.38,.3,.08,.08,0,0,0,1]],right:[["c","#4a3b2a",.05,-.1,.24,.09,1.5,.09],["s","#e9efe0",.05,.72,.24,.36],...Rn(.74,.4,.07,.1,"#7dff6b").map(t=>(t=[...t],t[2]+=.05,t))]}),i=>Ne(i,{torso:fe(i,.5),skin:fe(i,.5),noeyes:1,hand:fe(i,.5),leg:fe(i,.5),boot:fe(i,.3),extra:[["b",Gl,0,1.42,.3,.66,.24,.26],...gn(1.42,.43,.16,.11),["c",i,0,1.6,0,.92,.14,.86],["b",i,.2,1.55,-.6,.14,.06,.6,.3,.3],["b",i,-.1,1.5,-.6,.14,.06,.5,.5,-.2]],right:[["b","#eef4ff",.05,.1,.4,.07,.1,.95,-.2]],left:[["b","#eef4ff",-.05,.1,.4,.07,.1,.95,-.2]]}),i=>Ne(i,{torso:"#a9abb5",sleeve:"#a9abb5",hand:"#62646f",leg:"#62646f",boot:"#3f404a",noeyes:1,cape:1,extra:[["s","#a9abb5",0,.8,.02,1.12,.92,.86],["b",i,0,.78,.42,.3,.6,.08],["c","#c2c4cd",0,1.42,0,.96,.8,.92],["h","#c2c4cd",0,1.8,0,.98,.5,.94],["b","#1b1330",0,1.46,.44,.64,.13,.1,0,0,0,1],["b",re,0,1.4,.48,.1,.66,.08],["s",i,-.6,1.16,0,.6,.5,.6],["s",i,.6,1.16,0,.6,.5,.6],["k",re,-.68,1.48,0,.18,.36,.18,0,0,.3],["k",re,.68,1.48,0,.18,.36,.18,0,0,-.3],["b",i,0,2.12,-.06,.14,.3,.7]],right:[["c",wi,.12,.1,.26,.11,1.3,.11,.5],["b","#62646f",.12,.68,.58,.62,.4,.42,.5]],left:[["b",fe(i),-.16,-.02,.32,.92,1.25,.12],["b",i,-.16,-.02,.39,.68,1,.08],["i",re,-.16,-.02,.46,.36]]}),i=>Ne(i,{torso:"#d98c4a",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:fe(i),extra:[...An(1.6,.42,.18),["s","#8a3d12",0,1.2,.3,.6,.4,.4],["s","#8a3d12",0,1.68,-.12,.8,.4,.7],["b",i,0,.95,.06,.95,.16,.7,0,0,.5],["s","#7a7f8c",-.5,1.06,0,.42],["s","#7a7f8c",.5,1.06,0,.42]],right:[["t",wi,.1,.25,.34,.36,1.3,.36,2.7],["i","#8b8f99",.1,.78,.56,.5]]}),i=>Ne(i,{torso:i,cape:1,leg:fe(i),extra:[["k","#fff",0,1.02,.34,.5,.7,.3,3.14],["k",i,0,2.1,-.08,.82,1,.82,-.2],["c","#ffe27a",0,1.68,0,.9,.12,.86],["i","#ffe27a",0,1.95,.3,.2],["t",i,0,.42,0,.95,.55,.85]],right:Dd("#ffe27a",1.7),left:[["i","#ffe27a",-.05,.05,.2,.26]]}),i=>Ne(i,{torso:i,sleeve:i,leg:fe(i),boot:fe(i,.3),cape:1,extra:[["h",i,0,1.42,-.03,1,1.05,.98],["k","#ffe9c4",-.36,1.9,-.05,.18,.55,.18,0,0,.5],["k","#ffe9c4",.36,1.9,-.05,.18,.55,.18,0,0,-.5],["b",re,0,1.52,.44,.5,.08,.1],["p","#ff7a2f",0,1.95,-.2,.14,.4,.3]],right:[["c","#3a2a20",.05,.1,.3,.09,2,.09,.9],["k","#ff9b2f",.05,.8,1.2,.3,.6,.16,.9]]}),i=>Ne(i,{torso:"#e8a565",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:"#6b4a2b",extra:[...An(1.58,.42,.18),["s","#f2c14e",0,1.14,.3,.56,.44,.36],["h",i,0,1.46,-.03,.98,.95,.96],["b",re,0,1.5,.42,.84,.1,.12],["k","#fff3dc",-.56,1.86,0,.22,.6,.22,0,0,.5],["k","#fff3dc",.56,1.86,0,.22,.6,.22,0,0,-.5],["s","#8a6a4a",0,1.02,-.1,1.02,.36,.72],["b",i,0,.5,.02,.8,.3,.66]],right:[["c",wi,.1,.15,.34,.1,1.5,.1,.5],["b","#dfe7f2",.1,.72,.66,.1,.55,.62,.5],["b",re,.1,.7,.5,.14,.2,.2,.5]]}),i=>Ne(i,{torso:i,sleeve:i,hand:"#5a4632",leg:"#4a4560",extra:[["h","#7a5230",0,1.42,-.03,.98,.9,.96],["c","#7a5230",0,1.44,.02,1.02,.08,1],["c",re,-.19,1.66,.4,.3,.12,.3,1.35],["c",re,.19,1.66,.4,.3,.12,.3,1.35],["c","#9fe4ff",-.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#9fe4ff",.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#c93a2a",0,.95,-.46,.5,.8,.5],["c","#3a3550",0,1.1,-.46,.54,.1,.54],["b","#5a4632",0,.62,.3,.6,.5,.1]],left:[["s","#3a3550",-.05,-.05,.3,.56],["c",wi,-.05,.28,.3,.12,.16,.12],["i","#ffb13b",-.05,.42,.3,.18]]}),i=>Ne(i,{torso:"#2a2433",skin:"#efe6f7",hand:"#efe6f7",sleeve:"#2a2433",leg:"#2a2433",noeyes:1,cape:1,extra:[...Rn(1.42,.4,.18,.17,"#ff2f4f"),...An(1.58,.42,.18),["h","#1d1826",0,1.46,-.07,.98,.98,.94],["p","#1d1826",0,1.66,.3,.4,.4,.24,3.14],["b",i,-.42,1.16,-.2,.1,.8,.56,0,.5,.35],["b",i,.42,1.16,-.2,.1,.8,.56,0,-.5,-.35],["b",i,0,.55,-.42,1.05,1,.1,.2],["k","#fff",-.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["k","#fff",.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["b",i,0,.84,.3,.26,.4,.08],["i","#ff2f4f",0,1,.36,.16]],right:[["k","#fff",.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",.14,-.32,.32,.08,.34,.08,1.5]],left:[["k","#fff",-.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",-.14,-.32,.32,.08,.34,.08,1.5]]}),i=>Ne(i,{torso:i,sleeve:i,leg:"#fff6dc",boot:re,hand:"#fff6dc",cape:1,extra:[...An(1.58,.42,.18,"#fff"),["s","#fff",0,1.1,.3,.62,.6,.34],["c",re,0,1.76,0,.82,.22,.8],...[0,1,2,3,4].map(t=>["k",re,Math.sin(t*1.257)*.34,1.98,Math.cos(t*1.257)*.33,.2,.36,.2]),["i","#5fd8ff",0,1.78,.42,.18],["s","#fff6dc",0,1,-.02,1.1,.34,.86],["b",re,0,.66,.34,.2,.6,.08],["b","#fff6dc",0,.6,-.45,1.1,1.05,.08,.2]],right:[["b","#fff3a8",.05,.55,.3,.2,1.4,.08,.5],["b",re,.05,-.1,.12,.5,.12,.14,.5]],left:[["s",re,-.05,-.05,.3,.36],["b","#fff",-.05,.2,.3,.08,.2,.08]]}),i=>Ne(i,{torso:i,sleeve:i,skin:"#ff9b2f",hand:"#ffd23b",leg:"#ff7a1f",boot:"#ffd23b",extra:[...An(1.6,.42,.18),["k","#ffe27a",0,1.28,.5,.24,.36,.22,1.7],["h",i,0,1.46,-.06,.98,.9,.94],["p","#ff5a1f",0,2.08,-.02,.26,.75,.3,-.2],["p","#ffd23b",-.2,1.98,-.1,.2,.55,.24,-.2,0,.4],["p","#ffd23b",.2,1.98,-.1,.2,.55,.24,-.2,0,-.4],["s","#ffe27a",0,.82,.28,.5,.5,.24],...[-1,1].flatMap(t=>[["p",i,t*.72,1.18,-.36,.42,1.3,.16,0,0,t*-.95],["p","#ff7a1f",t*.74,.9,-.38,.36,1.1,.14,0,0,t*-1.45],["p","#ffd23b",t*.6,.66,-.38,.28,.8,.12,0,0,t*-1.95]]),["p","#ff7a1f",0,.42,-.55,.3,.9,.14,-2.4],["p","#ffd23b",-.2,.42,-.5,.22,.7,.12,-2.4,0,.3],["p","#ffd23b",.2,.42,-.5,.22,.7,.12,-2.4,0,-.3]]}),i=>Ne(i,{torso:i,sleeve:i,leg:fe(i),hand:"#fff",extra:[...An(1.6,.42,.18,"#fff"),["k","#fff",0,1.04,.34,.52,.5,.3,3.14],["c","#2a2350",0,1.76,0,1.2,.08,1.15],["c","#2a2350",0,2.08,0,.74,.6,.72],["c",i,0,1.86,0,.78,.14,.76],["t",i,0,.42,0,.95,.55,.85],["b","#5fe0c8",0,.72,.33,.16,.56,.08],["c",re,0,1.2,-.5,1.5,.1,1.5,1.57],["c","#fff6dc",0,1.2,-.57,1.2,.06,1.2,1.57,0,0,1],["b","#1b1330",0,1.4,-.62,.08,.44,.04,0,0,0,1],["b","#1b1330",.14,1.2,-.62,.32,.08,.04,0,0,0,1]],right:[["c","#2a2350",.05,.05,.24,.09,1.7,.09],["c",re,.05,.84,.24,.4,.07,.4],["k","#5fe0c8",.05,1,.24,.34,.3,.34,3.14],["k","#5fe0c8",.05,1.24,.24,.34,.3,.34],["c",re,.05,1.42,.24,.4,.07,.4]]}),i=>Ne(i,{torso:i,sleeve:i,leg:fe(i),boot:"#fff6dc",extra:[...An(1.58,.42,.18),["h",i,0,1.45,-.03,1.02,1,1],["c",fe(i),0,1.5,-.06,1.16,.12,1.12],["b",fe(i),0,1.24,-.44,.9,.34,.1,.3],["k",re,-.26,2.02,.32,.14,.62,.08,0,0,.75],["k",re,.26,2.02,.32,.14,.62,.08,0,0,-.75],["i","#d6fbff",0,1.8,.46,.2],["b","#fff6dc",0,.8,.33,.5,.5,.08],["b",re,0,.58,.34,.62,.1,.1],["b",i,-.56,1.06,0,.36,.12,.56,0,0,.4],["b",i,.56,1.06,0,.36,.12,.56,0,0,-.4],["b",fe(i),-.58,.94,0,.32,.12,.52,0,0,.3],["b",fe(i),.58,.94,0,.32,.12,.52,0,0,-.3],["b","#d6fbff",-.18,.9,-.42,.12,.9,.05,.5,0,.3],["b","#d6fbff",.18,.9,-.42,.12,.9,.05,.5,0,-.3]],right:[["b","#f4feff",.05,.28,.62,.07,.14,1.6,-.45],["c",re,.05,-.08,.02,.28,.06,.28,1.12],["c","#2a2350",.05,-.2,-.14,.09,.4,.09,1.12]]}),i=>Ne(i,{torso:"#231f33",skin:"#e9efe0",noeyes:1,hand:"#e9efe0",sleeve:"#231f33",leg:"#231f33",boot:"#17141f",cape:1,extra:[...Rn(1.4,.41,.17,.2,"#3dffc0"),["b","#1b1330",0,1.15,.4,.26,.08,.06,0,0,0,1],["h","#231f33",0,1.36,-.1,1.1,1.3,1.06],["k","#231f33",0,1.98,-.3,.5,.7,.5,-.7],["t","#231f33",0,.4,0,1,.62,.9],["s",i,0,1.02,-.02,1.08,.3,.8],["b",i,0,.74,.36,.24,.62,.07],["i","#3dffc0",0,1,.42,.17],["s","#3dffc0",-.62,1.55,-.3,.18,.22,.18],["s","#3dffc0",.66,1.8,-.25,.15,.19,.15]],right:[["c","#4a3b2a",.05,.15,.26,.09,2.3,.09,.15],["b","#dfe7f2",.05,1.26,.72,.07,.24,.8,.15],["k","#dfe7f2",.05,1.04,1.24,.07,.6,.24,2.2],["i","#3dffc0",.05,1.28,.4,.24]]}),i=>Ne(i,{torso:i,sleeve:i,skin:"#4b2f78",hand:"#4b2f78",leg:"#2a1a48",boot:"#1b1330",noeyes:1,cape:1,extra:[...Rn(1.42,.4,.18,.2,"#e9b8ff"),["i","#e9b8ff",0,1.66,.4,.17],["h","#2a1a48",0,1.48,-.1,.96,.96,.9],["k","#c58bff",-.36,1.98,-.08,.18,.7,.18,0,0,.4],["k","#c58bff",.36,1.98,-.08,.18,.7,.18,0,0,-.4],["k","#c58bff",0,2.12,-.1,.18,.6,.18],["p","#2a1a48",-.42,1.2,-.3,.5,.9,.1,0,.4,.5],["p","#2a1a48",.42,1.2,-.3,.5,.9,.1,0,-.4,-.5],["t",i,0,.42,0,.98,.6,.88],["b","#c58bff",0,.7,.36,.14,.66,.07]],left:[["s","#1b1330",-.05,.08,.32,.46],["o","#c58bff",-.05,.08,.32,.8,.8,.4,1.2,0,.3,1]],right:[["i","#c58bff",.05,.02,.3,.28],["i","#e9b8ff",.16,.3,.26,.14]]})],Yn=(i,t,e,n=.3)=>({legL:{p:[-t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]},legR:{p:[t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]}}),Nd=(i,t,e,n,s)=>({legL:{p:[0,e,0],g:[["c",i,-t,-e/2,n,s,e,s],["c",i,t,-e/2,-n,s,e,s]]},legR:{p:[0,e,0],g:[["c",i,t,-e/2,n,s,e,s],["c",i,-t,-e/2,-n,s,e,s]]}}),an=(i,t,e,n,s,r=[],a=[])=>({armL:{p:[-t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...a]},armR:{p:[t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...r]}}),Xh=(i,t=[],e=[],n=[])=>({body:{p:[0,0,0],g:[["s","#f3ecd8",0,1.22,.02,.68,.64,.62],...Rn(1.25,.3,.14,.19,"#2a1a30"),["b","#2a1a30",0,1.02,.28,.26,.06,.06,0,0,0,1],["c","#f3ecd8",0,.68,0,.12,.5,.12],["c","#f3ecd8",0,.8,0,.46,.1,.3],["c","#f3ecd8",0,.64,0,.4,.1,.26],...t]},...an("#f3ecd8",.34,.86,.34,.1,e,n),...Yn("#f3ecd8",.14,.42,.1)}),L_={champi:()=>({hop:1,body:{p:[0,0,0],g:[["t","#ffeccf",0,.4,0,.8,.8,.75],...gn(.48,.33,.15),...An(.68,.36,.15),["h","#ff5d6c",0,.72,0,1.5,1.25,1.5],["s","#fff",.34,1.12,.3,.28,.16,.28,.6,0,-.6],["s","#fff",-.4,1.06,.15,.32,.18,.32,.2,0,.7],["s","#fff",0,1.3,-.1,.3,.12,.3]]}}),gobelin:()=>({body:{p:[0,0,0],g:[["s","#7a4b2a",0,.58,0,.6,.6,.5],["s","#6fce3f",0,1.08,.02,.74,.64,.66],...gn(1.12,.32,.16,.13,"#7a1020"),["k","#6fce3f",-.52,1.14,0,.2,.55,.16,0,0,1.35],["k","#6fce3f",.52,1.14,0,.2,.55,.16,0,0,-1.35],["k","#5ab532",0,1.02,.42,.14,.3,.14,1.5]]},...an("#6fce3f",.36,.76,.28,.15,[["i","#b9b3a6",0,-.3,.24,.3]]),...Yn("#7a4b2a",.16,.32,.2)}),ours:()=>({body:{p:[0,0,0],g:[["s","#8a5532",0,.98,-.1,1.35,1.15,1.75],["s","#9c6440",0,1.3,.78,.96,.88,.86],["s","#d9a878",0,1.14,1.16,.5,.4,.4],["q","#1b1330",0,1.26,1.36,.2,.15,.14,0,0,0,1],...gn(1.46,1.12,.2,.11),...An(1.62,1.12,.2),["s","#8a5532",-.38,1.7,.66,.32],["s","#8a5532",.38,1.7,.66,.32]]},...Nd("#754627",.44,.55,.5,.38)}),magebois:()=>({body:{p:[0,0,0],g:[["k","#3f7d3a",0,.8,0,1.15,1.6,1.05],["s","#e8c39a",0,1.4,.06,.64,.6,.6],...gn(1.44,.32,.14,.1),["k","#f3f0e4",0,1.02,.28,.5,.7,.25,3.14],["k","#5a3b22",0,1.98,-.04,.9,.8,.9,-.12],["c","#5a3b22",0,1.64,0,1.15,.07,1.1],["s","#ffd23b",.36,1.72,.3,.18]]},...an("#3f7d3a",.42,1.08,.36,.2,[["c","#7a4b2a",0,-.3,.24,.09,1.7,.09],["i","#ffd23b",0,.62,.24,.36]])}),arbre:()=>({body:{p:[0,0,0],g:[["t","#7a4f2c",0,1.3,0,1.7,2.6,1.5],...Rn(1.9,.56,.3,.3,"#ffd23b"),["b","#2a1810",0,1.35,.68,.7,.2,.16,0,0,0,1],...An(2.14,.6,.3,"#4a2d18"),["s","#3fa84a",0,3.4,0,2.5,1.7,2.3],["s","#56c25c",-.85,3,.3,1.5,1.2,1.4],["s","#56c25c",.85,3.1,.2,1.5,1.2,1.4],["s","#6fd66b",0,3.9,.3,1.4,1,1.3],["s","#ff5d6c",.5,3.3,1,.26],["s","#ff5d6c",-.6,3.6,.8,.26]]},...an("#7a4f2c",.95,1.9,1.1,.36),...Yn("#66401f",.42,.5,.6)}),spectre:()=>({float:1,body:{p:[0,.3,0],g:[["h","#d7f5ee",0,1,0,1.15,1.7,1.05],["c","#d7f5ee",0,.78,0,1.15,.5,1.05],["k","#b2e6dc",-.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",0,.38,.2,.4,.5,.4,3.14],...Rn(1.3,.42,.2,.27,"#1f6f6a"),["s","#1f6f6a",0,.98,.48,.22,.3,.1,0,0,0,1]]},...an("#d7f5ee",.6,1.2,.5,.2)}),golem:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,2.3,0,3.1,2.5,2.3],["i","#a3a9b8",0,3.55,.5,1.5,1.35,1.35],...Rn(3.62,1.12,.28,.32,"#ffd23b"),["b","#4a4f5e",0,3.2,1.08,.7,.16,.2],["s","#58b04e",-.8,3.3,-.1,1.2,.5,1.1],["s","#58b04e",.95,3.2,0,1,.45,1],["i","#747a8a",-.5,2,.85,.8],["i","#ffd23b",.35,2.2,1,.5]]},...an("#8d93a3",1.65,2.9,1.5,.75),...Yn("#747a8a",.65,1.2,.85)}),boss:()=>({body:{p:[0,0,0],g:[["i","#7d8496",-.45,2.7,0,3,3,2.7],["i","#4a2f3d",.55,2.7,0,2.9,2.9,2.6],["s","#58b04e",-1,3.7,-.1,1.6,.7,1.5],["i","#ff7a1f",.9,2.7,1,.7],["i","#ff7a1f",1.2,1.9,.8,.5],["i","#ffb13b",.3,2.2,1.15,.45],["i","#9aa1b3",0,4.35,.5,1.9,1.6,1.7],["s","#fff",0,4.45,1.25,.8,.8,.4,0,0,0,1],["s","#ff2f3f",0,4.45,1.42,.46,.5,.24,0,0,0,1],["q","#1b1330",0,4.45,1.53,.2,.34,.12,0,0,0,1],["b","#3a3550",0,4.95,1.2,1.2,.22,.3,.2],["b","#2a1810",0,3.85,1.2,.9,.18,.2,0,0,0,1],["k","#ffe9c4",-.95,5.1,.3,.4,1.3,.4,0,0,.55],["k","#ffe9c4",.95,5.1,.3,.4,1.3,.4,0,0,-.55],["p","#ffcb2e",0,5.45,.3,.6,.8,.6]]},...an("#7d8496",1.9,3.5,1.9,.85,[["i","#ff7a1f",0,-1.9,.3,1]],[["s","#58b04e",0,-.3,0,1.1,.7,1.1]]),...Yn("#5a5f70",.8,1.4,1)}),golemin:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,1.05,0,1.5,1.4,1.2],["i","#a3a9b8",0,1.72,.22,.85,.75,.75],...Rn(1.76,.56,.16,.19,"#ffd23b"),["s","#58b04e",.2,1.62,-.25,.8,.4,.7]]},...an("#8d93a3",.82,1.35,.6,.36),...Yn("#747a8a",.32,.5,.4)}),diablotin:()=>({body:{p:[0,0,0],g:[["s","#ff5a36",0,.56,0,.6,.6,.5],["s","#ff5a36",0,1.02,.02,.74,.66,.66],...gn(1.06,.32,.15,.13,"#5a0f00"),...An(1.26,.3,.15),["k","#ffd23b",-.24,1.45,0,.16,.4,.16,0,0,.35],["k","#ffd23b",.24,1.45,0,.16,.4,.16,0,0,-.35],["p","#b32814",-.5,.85,-.26,.7,.5,.08,0,0,1.2],["p","#b32814",.5,.85,-.26,.7,.5,.08,0,0,-1.2],["k","#b32814",0,.4,-.45,.14,.5,.14,-1.9]]},...an("#ff5a36",.36,.72,.28,.14,[["c","#3a2a20",0,-.2,.3,.06,.9,.06,.6],["p","#ffd23b",0,.2,.56,.3,.3,.08,.6]]),...Yn("#b32814",.16,.32,.18)}),sqarcher:()=>Xh(0,[["h","#6b3a3a",0,1.26,-.05,.8,.8,.74]],[],[["o","#7a4b2a",0,-.3,.24,.8,1.5,.5,0,1.57]]),scorpion:()=>({body:{p:[0,0,0],g:[["s","#7b3fa0",0,.5,0,1.2,.62,1.6],["s","#8f4dbb",0,.55,.7,.85,.55,.6],...gn(.76,.88,.17,.12,"#c2003a"),["s","#7b3fa0",0,.7,-.95,.5],["s","#7b3fa0",0,1.15,-1.15,.44],["s","#7b3fa0",0,1.6,-1,.4],["k","#a6e22e",0,1.8,-.66,.32,.65,.32,1.9]]},armL:{p:[-.55,.5,.6],g:[["c","#7b3fa0",-.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",-.14,0,.66,.5,.34,.56]]},armR:{p:[.55,.5,.6],g:[["c","#7b3fa0",.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",.14,0,.66,.5,.34,.56]]},...Nd("#5c2c7a",.66,.42,.28,.14)}),golave:()=>({body:{p:[0,0,0],g:[["i","#4a3440",0,1.3,0,1.8,1.7,1.4],["i","#ff7a1f",0,1.3,.1,1.5,1.5,1.35,.5,.6,0,1],["i","#5a4050",0,2.08,.25,.9,.8,.8],...Rn(2.12,.62,.17,.24,"#ffe14a"),["k","#ff9b2f",0,2.55,.1,.4,.6,.4]]},...an("#4a3440",.98,1.7,.8,.42,[["s","#ff7a1f",0,-.8,.16,.55]],[["s","#ff7a1f",0,-.8,.16,.55]]),...Yn("#4a3440",.36,.62,.5)}),troll:()=>({body:{p:[0,0,0],g:[["s","#d6362b",0,1.6,0,1.75,1.7,1.3],["s","#f0a07a",0,1.45,.32,1.15,1.1,.8],["s","#d6362b",0,2.55,.22,1,.9,.9],...gn(2.65,.62,.2,.13),...An(2.86,.6,.22),["k","#fff",-.22,2.36,.62,.14,.32,.14],["k","#fff",.22,2.36,.62,.14,.32,.14],["s","#d6362b",0,2.48,.7,.3,.24,.3],["k","#2a1512",0,3.1,.1,.4,.6,.8],["c","#5a3b22",0,.95,0,1.4,.3,1.05]]},...an("#d6362b",1.02,2.1,.95,.4,[["t",wi,0,-.7,.7,.45,1.6,.45,-1.2]]),...Yn("#a82318",.42,.85,.5)}),necro:()=>({body:{p:[0,0,0],g:[["k","#3a2358",0,.9,0,1.3,1.8,1.15],["s","#d8e8c8",0,1.62,.1,.6,.62,.56],...Rn(1.66,.36,.13,.19,"#c04bff"),["h","#3a2358",0,1.58,-.04,.92,1.15,.88],["k","#c04bff",-.42,2.1,0,.14,.5,.14,0,0,.5],["k","#c04bff",.42,2.1,0,.14,.5,.14,0,0,-.5]]},...an("#3a2358",.48,1.2,.4,.22,[["c","#2a1a30",0,-.3,.24,.09,1.9,.09],["s","#7dff6b",0,.74,.24,.4]])}),zombie:()=>({body:{p:[0,0,0],g:[["s","#5a6b7a",0,.68,0,.6,.66,.46],["s","#9bc27a",0,1.22,.04,.68,.64,.62],...gn(1.26,.32,.15,.11,"#8a1020"),["b","#4a2030",0,1.02,.32,.3,.1,.06,0,0,0,1]]},...an("#9bc27a",.38,.9,.36,.15),...Yn("#3a4450",.16,.4,.2)}),chevalier:()=>({body:{p:[0,0,0],g:[["s","#2b2b3a",0,1.5,0,1.4,1.4,1.05],["s","#3a3a4e",0,2.35,.06,.95,.95,.92],["b","#ff2f2f",0,2.38,.5,.6,.13,.1,0,0,0,1],["k","#ff2f2f",-.55,2.8,0,.26,.85,.26,0,0,.7],["k","#ff2f2f",.55,2.8,0,.26,.85,.26,0,0,-.7],["s","#454560",-.8,1.95,0,.7],["s","#454560",.8,1.95,0,.7],["b","#8a1020",0,1.35,-.56,1.2,1.8,.1,.15],["i","#ff2f2f",0,1.6,.5,.3]]},...an("#2b2b3a",.86,1.9,.75,.34,[["b","#6a6a86",0,-.2,.95,.1,.34,2.1,-.35],["b","#ff2f2f",0,-.62,.2,.5,.12,.14]]),...Yn("#2b2b3a",.36,.85,.42)}),squel:i=>Xh(i,[["h",i,0,1.3,-.02,.8,.66,.74],["b",i,0,.72,.02,.5,.42,.34]],[["b","#cfd9e8",0,-.1,.4,.06,.12,.8,-.3]]),geant:i=>Xh(i,[["k",re,-.2,1.68,.1,.12,.34,.12,0,0,.25],["k",re,0,1.74,.12,.12,.4,.12],["k",re,.2,1.68,.1,.12,.34,.12,0,0,-.25],["c",re,0,1.52,.02,.56,.1,.52],["b",i,0,.76,0,.56,.44,.4],["s",i,-.38,.96,0,.34,.26,.34],["s",i,.38,.96,0,.34,.26,.34]],[["b","#cfd9e8",0,-.1,.55,.1,.2,1.15,-.3],["b",re,0,-.28,.08,.3,.1,.1]]),dragon:i=>({float:1,body:{p:[0,.7,0],g:[["s",i,0,1,-.1,1.1,.95,1.7],["s","#ffd08a",0,.85,.15,.8,.7,1.2],["s",i,0,1.62,.95,.8,.72,.9],["s",i,0,1.5,1.4,.5,.36,.55],...gn(1.8,1.28,.22,.13),["k","#ffe9c4",-.26,2.1,.7,.16,.5,.16,-.6],["k","#ffe9c4",.26,2.1,.7,.16,.5,.16,-.6],["c","#ffe27a",0,1.36,.5,.62,.16,.6,.8],["k",i,0,.9,-1.35,.5,1.3,.45,-1.7]]},armL:{p:[-.5,1.75,-.1],wing:1,g:[["b",fe(i),-.85,.1,0,1.6,.07,.9,0,.2,-.2]]},armR:{p:[.5,1.75,-.1],wing:1,g:[["b",fe(i),.85,.1,0,1.6,.07,.9,0,-.2,.2]]}}),tourelle:i=>({body:{p:[0,0,0],g:[["c","#62646f",-.4,.3,.3,.16,.7,.16,.4,0,-.4],["c","#62646f",.4,.3,.3,.16,.7,.16,.4,0,.4],["c","#62646f",0,.3,-.42,.16,.7,.16,-.5],["s",i,0,.95,0,1,.8,1],["c",re,0,.95,0,1.06,.12,1.06],["c","#3a3550",-.2,1.05,.66,.22,.8,.22,1.57],["c","#3a3550",.2,1.05,.66,.22,.8,.22,1.57],["s","#c93a2a",0,1.42,-.05,.26]]}}),soldat:i=>Ne(i,{torso:i,leg:"#6b5a4a",extra:[["h","#b9c3d3",0,1.42,-.02,.98,.9,.94],["k",i,0,1.98,0,.14,.3,.14]],right:[["c",wi,.05,.1,.3,.07,1.9,.07,.6],["k",Vl,.05,.86,.84,.18,.4,.1,.6]]}),cheval:i=>({body:{p:[0,0,0],g:[["b",i,0,1.75,-.2,1.62,.8,1.3],["b","#b9793f",0,1.7,-.1,1.5,1.2,2.6],["b","#a5672f",0,1.7,-.1,1.56,.12,2.66],["b","#b9793f",0,2.6,1.05,.7,1.7,.7,.45],["b","#c98a4d",0,3.3,1.6,.66,.6,1.2,.25],...gn(3.45,1.95,.3,.13),["b",i,0,2.9,.72,.2,1.6,.3,.45],["p","#c98a4d",-.2,3.75,1.2,.2,.4,.16],["p","#c98a4d",.2,3.75,1.2,.2,.4,.16],["b",i,0,2.36,-.2,1.2,.12,1.3],["b","#8a5228",0,1.7,-1.5,.3,1.2,.2,.3],["b","#8a5228",-.55,.85,.9,.3,.9,.3],["b","#8a5228",.55,.85,.9,.3,.9,.3],["b","#8a5228",-.55,.85,-1.1,.3,.9,.3],["b","#8a5228",.55,.85,-1.1,.3,.9,.3]]},legL:{p:[0,.4,.9],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",re,0,0,0,1.86,.14,.14]]},legR:{p:[0,.4,-1.1],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",re,0,0,0,1.86,.14,.14]]}}),coeur:i=>({body:{p:[0,0,0],g:[["c","#c9c2b4",0,.25,0,3.4,.5,3.4],["c","#e6dfd0",0,.6,0,2.5,.4,2.5],["c",i,0,.82,0,2,.12,2]]},armL:{p:[0,2.3,0],gem:1,g:[["p",i,0,.75,0,1.7,1.5,1.7],["p",i,0,-.6,0,1.7,1.2,1.7,3.14],["p","#fff",-.2,.8,.3,.5,.8,.3,0,0,0,1]]}}),frog:()=>({hop:1,body:{p:[0,0,0],g:[["s","#58d66d",0,.42,0,.9,.7,.85],["s","#58d66d",-.24,.84,.2,.34],["s","#58d66d",.24,.84,.2,.34],...gn(.88,.32,.24,.12),["b","#1f7a33",0,.42,.42,.5,.05,.06,0,0,0,1],["s","#46b85a",-.44,.2,.1,.3,.3,.5],["s","#46b85a",.44,.2,.1,.3,.3,.5]]}})},Ud=new Map;function qh(i,t){let e=i+"|"+t,n=Ud.get(e);if(n)return n;let s=t<2?Ze[t]:"#c04bff",r=typeof i=="number"?P_[i](s):L_[i](s);n={parts:{},hop:r.hop,float:r.float};for(let a of["body","armL","armR","legL","legR"])r[a]&&(n.parts[a]={geo:Wl(r[a].g,i==="golem"||i==="boss"||i==="cheval"||i==="arbre"?.06:.042),p:r[a].p,wing:r[a].wing,wheel:r[a].wheel,gem:r[a].gem});return Ud.set(e,n),n}var ui={tree:i=>[["t","#8a5a34",0,.7,0,.8,1.4,.8],["s",i<.5?"#2fa457":"#3bb562",0,2,0,2.3,1.7,2.3],["s",i<.5?"#45bd68":"#56cc74",.1,2.8,.05,1.6,1.3,1.6]],mush:()=>[["t","#fff0d8",0,.7,0,.8,1.4,.8],["h","#b45bff",0,1.3,0,2.3,1.9,2.3],["s","#fff",.5,1.95,.5,.4,.2,.4,.6,0,-.5],["s","#fff",-.5,1.9,.4,.45,.2,.45,.4,0,.6]],rock:i=>[["i","#8d93a3",0,.75,0,2.3,1.9,2.2,i*3,i*6,0],["i","#a3a9b8",.3,1.25,.2,1.2,1,1.1,i,i*4,1]],basalt:i=>[["c","#4b3b4a",0,.8+i*.3,0,1.3,1.6+i*.6,1.3,0,i*6],["c","#5f4c5e",-.62,.55,.4,.9,1.1,.9,0,i*3],["c","#3d303d",.55,.65,-.45,.95,1.3,.95]],crystal:i=>[["p","#ff4d5e",0,.95,0,1,2.3,1,.1,i*6,.1],["p","#ff7a6b",.5,.6,.4,.65,1.4,.65,.3,i,-.4],["p","#d62f4c",-.5,.6,.2,.6,1.3,.6,.1,i,.45],["i","#4b3b4a",0,.2,0,2,.7,2]],wall:()=>[["b","#d9d1c0",0,.8,0,2,1.6,2],["b","#efe8d8",0,1.68,0,2.1,.22,2.1]],brick:()=>[["b","#e0b070",0,.7,0,2,1.4,2],["b","#f4cd92",0,1.46,0,2.08,.2,2.08]],bush:()=>[["s","#5fd045",-.45,.5,.35,1.25,1.15,1.2],["s","#52bd3c",.5,.45,-.3,1.3,1.1,1.25],["s","#74e056",.35,.55,.5,1.05,1.1,1],["s","#4bb238",-.5,.5,-.45,1.15,1.15,1.1]],dry:()=>[["s","#d98a3a",-.45,.5,.35,1.25,1.1,1.2],["s","#c4742c",.5,.45,-.3,1.3,1.05,1.25],["s","#eba24e",.35,.55,.5,1.05,1.05,1],["s","#b5681f",-.5,.5,-.45,1.15,1.1,1.1]]};var kd=new se,Yh=new tn,Bd=new F,zd=new F,ar=new Vt,Hd=new F(0,1,0),D_=new tn,ms=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},N_=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e,U_={16:1.18,5:1.25,6:1.35,12:1.22},Xl=class{constructor(t,e){let n=this.r=new Fl({canvas:t,antialias:!0,powerPreference:"high-performance"});this.labels=e,this.scene=new Hs,this.scene.background=new Vt("#2a1f45"),this.cam=new qe(34,2,5,70),this.look=new F,this.shake=0,this.scene.add(new Zs("#ffffff","#8a7fb0",2.3));let s=new $s("#fff1d0",1.7);s.position.set(-5,10,6),this.scene.add(s),this.mat=new ki({vertexColors:!0}),this.white=new fn({color:"#fff"}),this.ghost=new ki({vertexColors:!0,transparent:!0,opacity:.4}),this.ice=new ki({vertexColors:!0,color:"#8fd4ff",emissive:"#1f5f9f"}),this.gold=new ki({vertexColors:!0,emissive:"#8a6a10"}),this.pace=new Aa(window.devicePixelRatio||1),this.objs=new Map,this.shots=new Map,this.fx=[],this.zo=new Map,this.dmg=[],this.time=0,this.wait=[],this.ground(),this.decor(),this.pools(),this.resize(),addEventListener("resize",()=>{this.pace.calm(),this.resize()})}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.pace.pr),this.r.setSize(t,e,!1);let n=t/e;this.cam.aspect=n,this.dist=n>1.9?22:n>1.4?24:n>.9?27:36,this.cam.updateProjectionMatrix()}ground(){let t=[],e=[],n=[],s=[],r=(o,l,c,f,d,h,u,m)=>{o.push(c,u,f,c,u,f+h,c+d,u,f,c+d,u,f,c,u,f+h,c+d,u,f+h),ar.set(m);for(let y=0;y<6;y++)l.push(ar.r,ar.g,ar.b)};for(let o=0;o<54;o++)for(let l=0;l<50;l++){let c=Ke[o*50+l];if(c===9)continue;let f=-50+l*2,d=-34+o*2,h=o+l&1,u=f+1,m=d+1,y;if(o>=34?y=h?"#f0cf8e":"#e8c47f":Math.abs(u)>37&&Math.abs(m)<9?y=h?"#dcd3c2":"#d2c8b5":Math.abs(m)<3?y=h?"#e9c98f":"#e2bf82":Math.abs(m)<9?y=h?"#a4e066":"#99d75c":m<0?y=h?"#6fcf6a":"#64c561":y=h?"#8f6a72":"#856069",c===3){let g=m>0;r(t,e,f,d,2,2,0,g?"#5a3b45":"#3f9a63");let _=(E,p)=>bn(u+E,m+p)===3?0:.22,b=_(-2,0),x=_(2,0),M=_(0,-2),R=_(0,2);r(n,s,f+b,d+M,2-b-x,2-M-R,.02,g?h?"#ff8a1f":"#ff7a14":h?"#4fc8f0":"#43bdea"),ms(o,l)>.4&&r(n,s,f+.5+ms(l,o)*.5,d+.7,.6,.16,.03,g?"#ffd23b":"#d5f6ff")}else{r(t,e,f,d,2,2,0,y);let g=ms(l,o);if(c===0&&g>.84&&o<34&&Math.abs(m)>3){let _=f+.3+ms(o,l+9)*1.2,b=d+.3+ms(o+5,l)*1.2,x=m<0?g>.93?"#ffe45c":"#8be07a":m>9?g>.95?"#ff9b3b":"#6f4d58":"#c5ef7c";r(t,e,_,b,.22,.22,.015,x),r(t,e,_+.3,b+.14,.16,.16,.015,x)}}}let a=(o,l,c)=>{let f=new Pe;f.setAttribute("position",new $t(o,3)),f.setAttribute("color",new $t(l,3));let d=new be(f,c);return d.matrixAutoUpdate=!1,this.scene.add(d),d};for(let[o,l,c]of[[-52,34,"#3f9a4d"],[-18,36,"#7cbd4a"],[18,22,"#5a414b"]])for(let f of[-72,50])r(t,e,f,o,22,l,-.02,c);r(t,e,-72,-52,144,18,-.03,"#3f9a4d"),r(t,e,-72,34,144,8,-.03,"#5a414b"),a(t,e,new fn({vertexColors:!0})),this.liquid=a(n,s,new fn({vertexColors:!0}));for(let o of[0,1]){let l=new be(new Oi(9.3,9.6,56),new fn({color:Ze[o]}));l.rotation.x=-Math.PI/2,l.position.set(o?43:-43,.03,0),this.scene.add(l)}}decor(){let t=r=>r.map(a=>a[0]==="s"?["q",...a.slice(1)]:a),e=new Map,n={},s=(r,a,o,l,c)=>{let f=r+"|"+Math.floor((a+50)/20)+"|"+Math.floor((o+34)/17),d=e.get(f);d||e.set(f,d=[]),d.push([a,o,l,c])};for(let[r,a,o]of[["tree",ui.tree,2],["mush",ui.mush,1],["rock",ui.rock,2],["basalt",ui.basalt,2],["crystal",ui.crystal,2],["wall",ui.wall,1],["brick",ui.brick,1],["bush",ui.bush,1],["dry",ui.dry,1]])for(let l=0;l<o;l++)n[r+l]=Wl(t(a(l?.8:.2)),r==="wall"||r==="brick"?.035:.055);for(let r=0;r<54;r++)for(let a=0;a<50;a++){let o=Ke[r*50+a];if(o!==1&&o!==2)continue;let l=-50+a*2+1,c=-34+r*2+1,f=ms(a,r),d=f>.5?1:0,h=Math.floor(f*40)*.7;if(o===2){s(c>9&&r<34?"dry0":"bush0",l,c,.96,0);continue}r>=34?s("brick0",l,c,1,0):Math.abs(l)>38&&Math.abs(c)<11?s("wall0",l,c,1,0):c<-9?f>.86?s("mush0",l,c,.95,h):f<.12?s("rock"+d,l,c,.95,h):s("tree"+d,l,c,.95+f*.15,h):c>9?f>.75?s("crystal"+d,l,c,.95,h):s("basalt"+d,l,c,1+f*.1,h):s("rock"+d,l,c,.95,h)}for(let r=-4;r<38;r++)for(let a=-6;a<56;a++){if(r>=0&&r<34&&a>=0&&a<50)continue;let o=-50+a*2+1,l=-34+r*2+1,c=ms(a+60,r+60);c<.35||(Math.abs(l)<10?s("rock"+(c>.7?1:0),o,l,1,c*6):l<0?s("tree"+(c>.7?1:0),o,l,1.05,c*6):s("basalt"+(c>.7?1:0),o,l,1.05,c*6))}for(let[r,a]of e){let o=new Gs(n[r.split("|")[0]],this.mat,a.length);a.forEach(([l,c,f,d],h)=>o.setMatrixAt(h,kd.compose(Bd.set(l,0,c),Yh.setFromAxisAngle(Hd,d),zd.setScalar(f)))),o.computeBoundingSphere(),o.matrixAutoUpdate=!1,this.scene.add(o)}}pools(){let t=(r,a,o,l=0)=>{let c=new Gs(r,a,o);return c.frustumCulled=!1,c.count=0,c.renderOrder=l,c.instanceMatrix.setUsage(mh),c.setColorAt(0,ar.set("#fff")),this.scene.add(c),c},e=r=>r.rotateX(-Math.PI/2),n=r=>new fn(r);this.shadow=t(e(new Vs(1,16)),n({color:"#1b1330",transparent:!0,opacity:.28,depthWrite:!1}),96,1),this.rings=t(e(new Oi(.86,1.08,24)),n({depthWrite:!1,transparent:!0,opacity:.95}),8,2),this.bar=t(new Fi(1,1),n({depthTest:!1,transparent:!0}),260,20),this.parts=t(new cs(.5,0),n({}),180),this.bullet=t(new Hn(.5,8,6),n({}),80),this.bulletIn=t(new Hn(.5,6,5),n({color:"#1b1330",side:ze}),80),this.P=[],this.domeG=new Hn(1,24,8,0,Math.PI*2,0,Math.PI/2),this.disc=e(new Vs(1,36)),this.ringG=e(new Oi(.9,1,36)),this.rect=e(new Fi(1,1)).translate(.5,0,0);let s=new qs;s.moveTo(0,-.5),s.lineTo(.86,-.5),s.lineTo(.86,-.5),s.lineTo(1,0),s.lineTo(.86,.5),s.lineTo(0,.5),this.arrow=e(new Xr(s)),this.aimM=new be(this.arrow,n({color:"#fff",transparent:!0,opacity:.35,depthWrite:!1})),this.aimC=new be(this.disc,this.aimM.material),this.aimM.renderOrder=this.aimC.renderOrder=3,this.aimM.visible=this.aimC.visible=!1,this.scene.add(this.aimM,this.aimC),this.num=[];for(let r=0;r<26;r++){let a=document.createElement("b");a.className="dmg",this.labels.append(a),this.num.push({e:a,t:0})}this.ni=0,this.names=[0,1,2,3].map(()=>{let r=document.createElement("div");return r.className="name",this.labels.append(r),r})}put(t,e,n,s,r,a,o,l,c){if(t.count>=t.instanceMatrix.count)return;let f=t.count++;t.setMatrixAt(f,kd.compose(Bd.set(e,n,s),l||D_,zd.set(r,a,o))),c&&t.setColorAt(f,ar.set(c))}burst(t,e,n,s,r=8,a=4,o=.3){for(;r-- >0;){this.P.length>175&&this.P.shift();let l=Math.random()*6.3,c=a*(.4+Math.random()*.7);this.P.push({x:t,y:e,z:n,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:2+Math.random()*a,c:Array.isArray(s)?s[Math.random()*s.length|0]:s,s:o*(.6+Math.random()*.7),t:0,l:.35+Math.random()*.3})}}flat(t,e,n,s,r){this.fx.length>36&&this.kill(this.fx.shift());let a=new be(t,new fn({color:e,transparent:!0,opacity:n,depthWrite:!1}));a.renderOrder=3,a.position.y=.06,this.scene.add(a);let o={m:a,t:0,life:s,f:r,o:n};return r(o,0),this.fx.push(o),o}kill(t){this.scene.remove(t.m),t.keep||t.m.material.dispose()}number(t,e,n,s,r){let a=this.num[this.ni=(this.ni+1)%this.num.length];a.t=.7,a.x=t+(Math.random()-.5)*.8,a.y=e,a.z=n,a.e.textContent=s,a.e.className="dmg "+r}pos(t,e){return e<4?t.heroes[e]:t.units.get(e)}event(t,e,n){let[,s,r,a,o,l,c,f,d]=t,h=e.heroes[n];if(this.known(t,n))return!0;if(s==="s"){let u=Math.max(0,e.delay*.4);this.shots.set(r,{x:a,y:o,a:l,v:c,left:f,look:d,x0:a,t:0,to:t[10]??-1})}else if(s==="x"){let u=this.shots.get(r);if(u&&this.burst(a,1,o,Hl[u.look][0],l?12:4,l?5:3,l?.4:.22),l){let m=u?Hl[u.look][0]:"#fff";this.ringFx(a,o,l,m)}this.shots.delete(r)}else if(s==="d"){let u=this.pos(e,r);if(!u)return;this.time-(u.flash||0)>.16&&(u.flash=this.time+.07),(o===n||r===n||o>=0&&Math.hypot(u.x-this.look.x,u.y-this.look.z)<9&&a>200)&&this.number(u.x,2.2+(u.key?zt[u.key].h*.35:.6),u.y,a,r===n?"bad":o===n?a>900?"big":"":"soft"),r===n&&a>u.mhp*.12&&(this.shake=.3)}else if(s==="e"){let u=e.heroes[r];u&&this.number(u.x,2.8,u.y,"Esquiv\xE9","soft")}else if(s==="h"){let u=this.pos(e,r);u&&a>30&&(this.number(u.x,2.6,u.y,"+"+a,"heal"),this.burst(u.x,1,u.y,"#7dff8a",5,2,.22))}else if(s==="k"){let u=a>=200?1:zt[Xn[a]].rk;this.burst(o,1,l,a>=200?["#fff",Ze[this.teams?.[r]??0]]:["#fff","#d9c9ff","#b48cff"],10+u*8,4+u,.35+u*.12),(Xn[a]==="cheval"||Xn[a]==="coeur"||Xn[a]==="boss")&&(this.shake=.8,this.burst(o,2,l,["#ffb13b","#8a5228"],40,8,.6)),this.units?.delete(r)}else if(s==="g")l===n&&this.number(r,1.6,a,"+"+o,"gold"),this.burst(r,1,a,"#ffcb2e",6,3,.2);else if(s==="u"){let u=e.heroes[r];u&&(this.ringFx(u.x,u.y,2,"#ffe27a"),this.burst(u.x,1,u.y,["#ffe27a","#fff"],12,4,.25),r===n&&this.number(u.x,3.2,u.y,"Niveau "+a,"gold"))}else if(s==="c"){let u=e.heroes[r];u&&(this.ringFx(u.x,u.y,2.6,Si[En(a)]),this.burst(u.x,1,u.y,[Si[En(a)],"#fff"],22,5,.35))}else if(s==="v"){let u=e.heroes[r];u&&this.slash(u,a)}else if(s==="f"){for(let u=0;u<12;u++){let m=o+(Math.random()-.5)*.8,y=7+Math.random()*6;this.P.push({x:r+Math.cos(o)*.8,y:1,z:a+Math.sin(o)*.8,vx:Math.cos(m)*y,vz:Math.sin(m)*y,vy:.6,c:["#ffd23b","#ff8a1f","#ff4d1f"][u%3],s:.3+Math.random()*.4,t:0,l:l/13+.1,nog:1})}this.P.length>175&&this.P.splice(0,this.P.length-175)}else if(s==="l"){let u=t.slice(2);for(let m=0;m+3<u.length;m+=2)this.bolt(u[m],u[m+1],u[m+2],u[m+3])}else if(s==="a"){let u=[["#7dff6b",6],["#c9b28a",16],["#9fe4ff",20],["#fff3a8",16],["#ff7a1f",34],["#b48cff",8],["#ff2f4f",26],["#ff8a1f",14],["#5fe0c8",22],["#a566ff",26],["#3dffc0",26],["#d6fbff",10]][r];this.ringFx(a,o,l,u[0]),this.burst(a,.5,o,[u[0],"#fff"],u[1],3+l,.3+(r===4?.25:0)),(r===1||r===4)&&Math.hypot(a-this.look.x,o-this.look.z)<14&&(this.shake=Math.max(this.shake,r===4?.7:.4))}else if(s==="o"){let u=e.heroes[r];u&&r!==n&&this.roll(u)}else if(s==="j")this.sword(r,a),this.burst(r,.5,a,["#fff3a8","#ffcb2e"],10,5,.3),this.shake=Math.max(this.shake,.35);else if(s==="w")this.warn(r,a,o,l,c,f,d,t[9]);else if(s==="r")for(let u=1;u<l;u+=1.3)this.burst(r+Math.cos(o)*u,.3,a+Math.sin(o)*u,["#7a4f2c","#58b04e"],3,3,.5)}mineShot(t,e,n){let s=e.count||1;for(let r=0;r<s;r++){let a=n+(r-(s-1)/2)*(e.fan||0),o="p"+(this.pn=(this.pn||0)+1);this.shots.set(o,{x:t.x+Math.cos(a)*t.r0,y:t.y+Math.sin(a)*t.r0,a,v:e.v,left:e.range,look:e.look,t:0,pred:1,pierce:e.pierce,splash:e.splash}),this.wait.push({k:"s",look:e.look,id:o,t:this.time})}}mineHit(t,e,n,s){e.fire?this.event([0,"f",t.x,t.y,n,e.range,-1],{heroes:[]},-1):this.slash(t,e.range*(s?1.25:1)),this.wait.push({k:e.fire?"f":"v",t:this.time})}known(t,e){let n=t[1],s=n==="s"?t[9]:n==="v"?t[2]:n==="f"?t[6]:-1;if(s!==e||s<0||!this.wait.length)return!1;this.wait=this.wait.filter(o=>this.time-o.t<1.2);let r=this.wait.findIndex(o=>o.k===n&&(n!=="s"||o.look===t[8]));if(r<0)return!1;let a=this.wait.splice(r,1)[0];if(n==="s"){let o=this.shots.get(a.id);this.shots.delete(a.id),o&&(o.a+=Math.atan2(Math.sin(t[5]-o.a),Math.cos(t[5]-o.a))*.5,this.shots.set(t[2],o))}return!0}ringFx(t,e,n,s){this.flat(this.ringG,s,.9,.4,(r,a)=>{r.m.position.set(t,.08,e);let o=n*(.3+.7*Math.sqrt(a));r.m.scale.set(o,1,o),r.m.material.opacity=1-a}),this.flat(this.disc,s,.4,.35,(r,a)=>{r.m.position.set(t,.06,e),r.m.scale.set(n,1,n),r.m.material.opacity=.4*(1-a)})}slash(t,e){let n=this.slashG||(this.slashG={}),s=e.toFixed(1),r=n[s]||(n[s]=new Oi(e*.45,e,14,1,-1.1,2.2).rotateX(-Math.PI/2));this.flat(r,"#ffffff",.7,.16,(a,o)=>{a.m.position.set(t.x,.8,t.y),a.m.rotation.y=-t.ang+(o-.5)*.5,a.m.material.opacity=.7*(1-o)})}bolt(t,e,n,s){let a=t,o=e;for(let l=1;l<=5;l++){let c=l/5,f=l<5?1:0,d=t+(n-t)*c+(Math.random()-.5)*f,h=e+(s-e)*c+(Math.random()-.5)*f,u=Math.hypot(d-a,h-o),m=Math.atan2(h-o,d-a),y=a,g=o;this.flat(this.rect,l%2?"#fff":"#8fe9ff",1,.25,(_,b)=>{_.m.position.set(y,1,g),_.m.rotation.y=-m,_.m.scale.set(u,1,.22*(1-b))}),a=d,o=h}this.burst(n,1,s,["#8fe9ff","#fff"],8,4,.25)}warn(t,e,n,s,r,a,o,l){let c=o===2?"#ff2f3f":Ze[o]||"#fff";if(t===0)this.flat(this.disc,c,.2,r,f=>{f.m.position.set(e,.05,n),f.m.scale.set(s,1,s)}),this.flat(this.disc,c,.35,r,(f,d)=>{f.m.position.set(e,.055,n),f.m.scale.set(s*d,1,s*d)}),this.flat(this.ringG,c,.9,r,f=>{f.m.position.set(e,.06,n),f.m.scale.set(s,1,s)});else for(let f of[0,1])this.flat(this.rect,c,f?.35:.2,r,(d,h)=>{d.m.position.set(e,.05+f*.005,n),d.m.rotation.y=-a,d.m.scale.set(s*(f?h:1),1,l*2)})}obj(t,e,n){let s=this.objs.get(t);if(s&&s.key===e&&s.team===n)return s;s&&this.scene.remove(s.g);let r=qh(e,n),a=new ti;s={g:a,key:e,team:n,m:r,p:{},an:-1,swing:0,ph:Math.random()*6,a:void 0,mats:this.mat};for(let o in r.parts){let l=new be(r.parts[o].geo,this.mat);l.position.set(...r.parts[o].p),s.p[o]=l,a.add(l)}return this.scene.add(a),this.objs.set(t,s),s}draw(t,e,n,s,r){let a=e.p,o=e.m;e.ph+=n*(s?11:2.6);let l=Math.sin(e.ph);e.a=e.a===void 0?t.ang:N_(e.a,t.ang,Math.min(1,n*16)),e.g.rotation.y=Math.PI/2-e.a;let c=t.anL??t.an;e.an!==c&&(e.an>=0&&(e.swing=1),e.an=c),e.swing=Math.max(0,e.swing-n*4.2);let f=e.swing>0?Math.sin((1-e.swing)*Math.PI):0,d=0,h=1;if(o.hop){let y=s?Math.abs(Math.sin(e.ph*.55)):0;d=y*.55,h=1+(s?(y-.5)*.22:l*.04)}else o.float?d=Math.sin(e.ph*.5)*.15+.1:(d=s?Math.abs(l)*.1:0,h=1+(s?0:l*.018));e.g.position.set(t.x,d,t.y);let u=e.k=(e.k||1)+((t.scale||1)-(e.k||1))*Math.min(1,n*8);if(e.g.scale.set(u*(2-h),u*h,u*(2-h)),a.body.rotation.x=s&&!o.float?.1:0,a.body.rotation.x+=f*.22,a.body.rotation.y=f*-.25,a.legL&&(o.parts.legL.wheel?s&&(a.legL.rotation.x+=n*4,a.legR.rotation.x+=n*4):(a.legL.rotation.x=s?l*.8:0,a.legR.rotation.x=s?-l*.8:0)),a.armL)if(o.parts.armL.gem)a.armL.rotation.y+=n*1.2,a.armL.position.y=2.3+Math.sin(e.ph*.8)*.15;else if(o.parts.armL.wing){let y=Math.sin(this.time*9)*.5;a.armL.rotation.z=-y,a.armR.rotation.z=y}else a.armL.rotation.x=s?-l*.6:l*.05,a.armR.rotation.x=(s?l*.5:0)-f*1.9,e.key!==0&&f&&(a.armL.rotation.x-=f*.7);let m=t.flash>this.time?this.white:t.fl&64?this.ghost:t.fl&1&&!(t.fl&4)?this.ice:t.fl&32?this.gold:this.mat;if(e.mats!==m){e.mats=m;for(let y in a)a[y].material=m}}healthBar(t,e,n,s,r,a,o){let l=this.cam.quaternion,c=s+.14;this.put(this.bar,t,e,n,c,.34,1,l,"#1b1330"),this.put(this.bar,t,e,n,s,.2,1,l,"#4a3b63"),r=Math.max(0,Math.min(1,r)),r>0&&this.put(this.bar,t-s*(1-r)/2,e,n,s*r,.2,1,l,a),o>=0&&(this.put(this.bar,t-c/2-.14,e,n,.36,.36,1,l,"#1b1330"),this.put(this.bar,t-c/2-.14,e,n,.24,.24,1,l,Si[o]))}frame(t,e,n,s,r){this.time+=s,this.teams=n.map(x=>x.team),this.pace.step(s)&&this.resize();let a=t.heroes[e];if(!a)return;let o=a;(a.fl&128||a.dead>0)&&t.step===4&&(o=t.heroes.find(x=>x.id!==e&&n[x.id].team===n[e].team&&!(x.fl&128))||a);let l=Math.hypot(this.look.x-o.x,this.look.z-o.y)>12,c=l?1:Math.min(1,s*9);this.look.x+=(o.x-this.look.x)*c,this.look.z+=(o.y-this.look.z)*c,this.shake=Math.max(0,this.shake-s*1.8);let f=this.shake*.35,d=this.dist;this.cam.position.set(this.look.x+(Math.random()-.5)*f,d*.83,this.look.z+d*.56+(Math.random()-.5)*f),this.cam.lookAt(this.look.x,0,this.look.z-.6),this.cam.updateMatrixWorld();for(let x of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])x.count=0;let h=d*.34*Math.max(this.cam.aspect,1.2)+4,u=d*.42+4,m=x=>Math.abs(x.x-this.look.x)<h&&Math.abs(x.y-this.look.z)<u,y=this.seen||(this.seen=new Set);y.clear();let g=n[e].team,_=t.heroes.filter(x=>n[x.id].team===g&&!x.dead&&!(x.fl&128));t.heroes.forEach((x,M)=>{let R=n[M].team,E=this.names[M],p=R!==g,v=Ta(x.x,x.y);if(x.vis=!(x.dead>0||x.fl&128||x.hp<=0)&&!(p&&(x.fl&64||v)&&!_.some(B=>Math.hypot(B.x-x.x,B.y-x.y)<(x.fl&64?1.8:4))&&!(x.fireT>this.time)),x.lan!==x.an&&(x.lan=x.an,x.fireT=this.time+1),!x.vis||!m(x)){E.style.display="none";return}x.scale=x.fl&16?1.45:1,x.scale*=U_[x.cls]||1.08;let A=x.fl&4?"frog":x.cls,S=this.obj(M,A,R);y.add(M);let C=M===e?x.moving:Math.hypot(x.x-(x.ox??x.x),x.y-(x.oy??x.y))>s*1.2;if(x.ox=x.x,x.oy=x.y,this.draw(x,S,s,C),this.tumble(x,S),x.fl&2048&&(S.g.rotation.y=this.time*20,this.time-(x.spinT||0)>.16&&(x.spinT=this.time,this.ringFx(x.x,x.y,3.2,"#fff"))),x.fl&4096&&this.put(this.rings,x.x,.5,x.y,1.2,1,1.2,null,"#ff7a1f"),x.fl&8192&&(this.put(this.rings,x.x,.4,x.y,1.4,1,1.4,null,"#ffd23b"),Math.random()<s*25&&this.P.push({x:x.x+Math.random()-.5,y:.4,z:x.y+Math.random()-.5,vx:0,vz:0,vy:4,c:["#ffd23b","#ff8a1f"][Math.random()*2|0],s:.35,t:0,l:.45,nog:1})),x.fl&16384){let B=1.25+Math.sin(this.time*24)*.08;this.put(this.rings,x.x,.6,x.y,B,1,B,null,"#d6fbff"),this.put(this.rings,x.x,1.3,x.y,B*.9,1,B*.9,null,"#fff")}x.souls&&Math.random()<s*x.souls*2&&this.P.push({x:x.x+(Math.random()-.5)*1.4,y:.4,z:x.y+(Math.random()-.5)*1.4,vx:0,vz:0,vy:2.2,c:"#3dffc0",s:.26,t:0,l:.7,nog:1}),x.air&&(S.g.position.y+=x.air),this.put(this.shadow,x.x,.02,x.y,.7*x.scale,1,.7*x.scale),this.put(this.rings,x.x,.035,x.y,.85*x.scale,1,.85*x.scale,null,Ze[R]),t.g[R][5]&&this.put(this.rings,x.x,.045,x.y,.62*x.scale,1,.62*x.scale,null,"#ffb21f"),M===e&&this.put(this.rings,x.x,.04,x.y,1.08*x.scale,1,1.08*x.scale,null,"#fff"),x.fl&8&&this.put(this.rings,x.x,.9,x.y,1.3,1,1.3,null,"#cfe4ff");let P=2.5*x.scale+.25;this.healthBar(x.x,P,x.y,1.9,x.hp/x.mhp,Ze[R]);let L=this.proj(x.x,P+.45,x.y);E.style.display="",E.style.transform=`translate(${L.x|0}px,${L.y|0}px) translate(-50%,-100%)`;let U=x.lvl+"|"+n[M].name;E._t!==U&&(E._t=U,E.innerHTML="<i></i><span></span>",E.firstChild.textContent=x.lvl,E.lastChild.textContent=n[M].name,E.style.setProperty("--c",M===e?"#fff":R?"#ff9a9a":"#9fcaff"))});for(let x of t.units.values()){if(!m(x))continue;let M=zt[x.key];if(x.key==="spectre"&&!(x.hp<x.mhp)&&!_.some(E=>Math.hypot(E.x-x.x,E.y-x.y)<5.5))continue;let R=this.obj(x.id,x.fl&4?"frog":x.key,x.team);y.add(x.id),x.scale=Math.min(1,(this.time-(x.t0??(x.t0=this.time)))*4+.1)*(M.size||1),this.draw(x,R,s,!!(x.fl&512)),this.put(this.shadow,x.x,.02,x.y,x.team===2||!M.pet?M.r*1.1:M.r,1,M.r*1.1),(M.pet||M.army)&&this.put(this.shadow,x.x,.025,x.y,0,0,0),(x.hp<x.mhp||M.rk>0||x.key==="coeur"||x.key==="cheval"||M.keep)&&this.healthBar(x.x,M.h+.7+(x.key==="coeur"?.6:0),x.y,x.key==="boss"?5:x.key==="coeur"?3.6:M.rk===3||x.key==="cheval"||M.keep?3:M.rk===2?2.2:1.4,x.hp/x.mhp,x.team===2?"#ffc93b":Ze[x.team],x.team===2?M.rk:-1)}for(let[x,M]of this.objs)y.has(x)||(this.scene.remove(M.g),this.objs.delete(x));let b=new Set;for(let[x,M,R,E,p,v]of t.zones){b.add(x);let A=this.zo.get(x);if(!A){let S=M===3,C=M>8;if(A=new be(S?this.domeG:this.disc,new fn({color:M===9?"#8a3dff":M===10?"#1b0b33":Ze[v],transparent:!0,opacity:S?.26:M===9?.85:M===10?.6:.3,depthWrite:!1})),C){let P=new be(this.ringG,new fn({color:Ze[v],transparent:!0,opacity:.95,depthWrite:!1}));P.position.y=.02,P.renderOrder=3,A.add(P)}A.position.set(R,.05,E),A.scale.set(p,S?p*.8:1,p),S&&this.ringFx(R,E,p,"#fff3a8"),A.renderOrder=2,this.zo.set(x,A),this.scene.add(A)}if(M>8){if(Math.random()<s*(M===9?18:60)){let S=Math.random()*6.3,C=M===9?p*.8:p,P=M===9?0:-p/.5;this.P.push({x:R+Math.cos(S)*C,y:.3,z:E+Math.sin(S)*C,vx:Math.cos(S)*P,vz:Math.sin(S)*P,vy:M===9?3:.6,c:["#c58bff","#8a3dff","#fff"][Math.random()*3|0],s:.34,t:0,l:.48,nog:1})}}else if(M===4){if(Math.random()<s*45){let S=Math.random()*6.3,C=Math.sqrt(Math.random())*p;this.P.push({x:R+Math.cos(S)*C,y:.2,z:E+Math.sin(S)*C,vx:0,vz:0,vy:3.5,c:["#ffd23b","#ff8a1f","#ff4d1f"][Math.random()*3|0],s:.4,t:0,l:.45,nog:1})}}else if(M!==3&&Math.random()<s*40){let S=Math.random()*6.3,C=Math.sqrt(Math.random())*p;this.P.push({x:R+Math.cos(S)*C,y:4.5,z:E+Math.sin(S)*C,vx:0,vz:0,vy:-14,c:"#fff0c9",s:.16,t:0,l:.32,nog:1,tall:6})}}for(let[x,M]of this.zo)if(!b.has(x)){this.scene.remove(M);for(let R of M.children)R.material.dispose();M.material.dispose(),this.zo.delete(x)}for(let[x,M]of this.shots){let R=M.v*s,E=M.to>=0?this.pos(t,M.to):null;if(E){let S=Math.hypot(E.x-M.x,E.y-M.y);S>.1&&(M.a=Math.atan2(E.y-M.y,E.x-M.x)),R=Math.min(R,Math.max(0,S-.3)),M.left-=M.v*s-R}if(M.x+=Math.cos(M.a)*R,M.y+=Math.sin(M.a)*R,M.left-=R,M.left<-1){this.shots.delete(x);continue}if(M.pred&&!M.hide&&(M.hide=M.left<0||[1,9].includes(bn(M.x,M.y))||!M.pierce&&(t.heroes.some(S=>S.vis&&n[S.id].team!==g&&Math.hypot(S.x-M.x,S.y-M.y)<.9)||[...t.units.values()].some(S=>S.team!==g&&S.hp>0&&Math.hypot(S.x-M.x,S.y-M.y)<zt[S.key].r+.3))),M.hide)continue;let p=Hl[M.look],v=p[1]*1.7;Yh.setFromAxisAngle(Hd,-M.a);let A=Yh.clone();this.put(this.bulletIn,M.x,1,M.y,v*p[2]+.12,v+.12,v+.12,A),this.put(this.bullet,M.x,1,M.y,v*p[2],v,v,A,p[0]),M.look===1&&Math.random()<.5&&this.P.push({x:M.x,y:1,z:M.y,vx:0,vz:0,vy:1,c:"#ffd23b",s:.4,t:0,l:.25,nog:1})}this.P=this.P.filter(x=>{if(x.t+=s,x.t>x.l)return!1;x.nog||(x.vy-=14*s),x.x+=x.vx*s,x.y=Math.max(.1,x.y+x.vy*s),x.z+=x.vz*s;let M=x.s*(1-x.t/x.l*.9);return this.put(this.parts,x.x,x.y,x.z,M,M*(x.tall||1),M,null,x.c),!0}),this.fx=this.fx.filter(x=>(x.t+=s,x.t>=x.life?(this.kill(x),!1):(x.f(x,x.t/x.life),!0)));for(let x of this.num)if(x.t>0){x.t-=s;let M=this.proj(x.x,x.y+(.7-x.t)*1.8,x.z);x.e.style.transform=`translate(${M.x|0}px,${M.y|0}px) translate(-50%,-50%) scale(${Math.min(1,(.7-x.t)*9)})`,x.e.style.opacity=x.t<.2?x.t*5:1,x.t<=0&&(x.e.style.opacity=0)}this.aimM.visible=this.aimC.visible=!1,r&&(r.r&&(this.aimC.visible=!0,this.aimC.position.set(r.x,.07,r.y),this.aimC.scale.set(r.r,1,r.r)),r.len&&(this.aimM.visible=!0,this.aimM.position.set(a.x,.07,a.y),this.aimM.rotation.y=-r.a,this.aimM.scale.set(r.len,1,r.w))),this.liquid.material.color.setScalar(.92+Math.sin(this.time*1.6)*.08);for(let x of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0);this.r.render(this.scene,this.cam)}proj(t,e,n){let s=this._v||(this._v=new F);return s.set(t,e,n).project(this.cam),{x:(s.x*.5+.5)*this.w,y:(-s.y*.5+.5)*this.h}}clear(){for(let t of this.objs.values())this.scene.remove(t.g);this.objs.clear(),this.shots.clear(),this.wait=[],this.fx.forEach(t=>this.kill(t)),this.fx=[],this.P=[];for(let t of[...this.zo.values()])this.scene.remove(t);this.zo.clear()}sword(t,e){let n=new be(this.swordG||(this.swordG=Wl([["b","#fff3a8",0,1.6,0,.34,2.6,.12],["p","#fff3a8",0,.2,0,.34,.5,.12,3.14],["b","#ffcb2e",0,3,0,1.1,.2,.2],["c","#9a5b2c",0,3.4,0,.16,.7,.16]],.06)),this.mat);this.scene.add(n);let s={m:n,t:0,life:.6,keep:1,f:(r,a)=>{n.position.set(t,Math.max(0,6-a*30)-(a>.75?(a-.75)*12:0),e)}};s.f(s,0),this.fx.push(s)}roll(t){t.rollT=this.time,this.burst(t.x,.2,t.y,["#fff","#d9d2ea"],7,3,.25)}tumble(t,e){let n=(this.time-(t.rollT??-9))/(Tn.t+.06),s=n<1?n*Math.PI*2:0,r=.85*t.scale;if(e.g.rotation.order="YXZ",e.g.rotation.x=s,!s)return;let a=e.g.rotation.y,o=Math.sin(s)*r;e.g.position.y+=r*(1-Math.cos(s)),e.g.position.x-=Math.sin(a)*o,e.g.position.z-=Math.cos(a)*o}portraits(t,e){let s=this.r,r=new Hs,a=new qe(30,1,.1,20),o=[],l=document.createElement("canvas"),c=l.getContext("2d");l.width=l.height=224,r.add(new Zs("#fff","#8a7fb0",2.6));let f=new $s("#fff",2);f.position.set(-2,4,5),r.add(f),a.position.set(0,1.9,4.6),a.lookAt(0,1.12,0),s.setPixelRatio(1),s.setSize(224,224,!1);for(let d=0;d<t;d++){let h=new ti,u=qh(d,e);for(let m in u.parts){let y=new be(u.parts[m].geo,this.mat);y.position.set(...u.parts[m].p),h.add(y)}h.rotation.y=.35,h.scale.setScalar(.95),r.add(h),r.background=new Vt(Si[En(d)]),s.render(r,a),c.drawImage(s.domElement,0,0,224,224),o.push(l.toDataURL("image/jpeg",.85)),r.remove(h)}return this.resize(),o}};var ma=class{constructor(){this.heroes=[],this.units=new Map,this.p=[0,0,0,-1],this.g=[[0,0,0,0,0,0],[0,0,0,0,0,0]],this.zones=[],this.t=-1,this.lastEv=0,this.off=null,this.delay=.1,this.late=.03,this.every=.06,this.auto=!0,this.last=0,this.events=[],this.at=0}get stage(){return this.p[0]}get step(){return this.p[1]}apply(t,e){if(t.t<=this.t)return!1;let n=t.t-this.t;this.t=t.t,this.at=e;let s=t.t-e;this.off=this.off===null||Math.abs(s-this.off)>1?s:s>this.off?this.off+(s-this.off)*.3:this.off+(s-this.off)*.03,n<1&&(this.every+=(n-this.every)*.1);let r=Math.min(.4,Math.max(0,this.off-s));this.late=r>this.late?this.late+(r-this.late)*.5:this.late+(r-this.late)*.02,this.p=t.p,this.left=t.p[2],this.g=t.g,this.zones=t.z,t.h.forEach((o,l)=>{var B;let c=(B=this.heroes)[l]||(B[l]={id:l,q:[]}),[f,d,h,u,m,y,g,_,b,x,M,R,E,p,v,A,S,C,P,L,U]=o;c.tp!==void 0&&c.tp!==p&&(c.q=[]),Object.assign(c,{cls:f,lvl:d,xp:h,hp:u,mhp:m,an:b,cdS:x/10,sup:M,fl:R,dead:E/10,tp:p,k:v,d:A,dmgOut:S,gold:C,has:P,purse:L,souls:U,tx:y/50,ty:g/50}),this.sample(c,t.t,y/50,g/50,_/50,n)});for(let o of t.x)this.units.delete(o);let a=t.F?new Set:null;for(let o of t.u){let[l,c,f,d,h,u,m,y,g,_,b]=o;a?.add(l);let x=this.units.get(l);x||this.units.set(l,x={id:l,q:[],born:e}),Object.assign(x,{kind:c,key:Xn[c],team:f,hp:u,mhp:m,an:g,fl:_,own:b}),this.sample(x,t.t,d/20,h/20,y/20,n)}if(a)for(let o of this.units.keys())a.has(o)||this.units.delete(o);for(let o of t.v)o[0]>this.lastEv&&(this.lastEv=o[0],this.events.push(o));return!0}sample(t,e,n,s,r,a){let o=t.q,l=o[o.length-1];for(l&&Math.hypot(l.x-n,l.y-s)>6?o.length=0:l&&e-l.t>a*1.6&&o.push({t:e-a,x:l.x,y:l.y,a:l.a}),o.push({t:e,x:n,y:s,a:r});o.length>8;)o.shift();t.x===void 0&&(t.x=n,t.y=s,t.ang=r)}update(t){let e=Math.min(.1,t-this.last);if(this.last=t,this.auto){let r=Math.max(.06,Math.min(.4,this.every*1.1+this.late+.01)),a=r-this.delay;this.delay+=Math.sign(a)*Math.min(Math.abs(a),e*(a>0?.25:.06))}let n=t+(this.off||0)-this.delay,s=r=>{let a=r.q;if(!a.length)return;let o=a.length-1;for(;o>0&&a[o].t>n;)o--;let l=a[o],c=a[o+1]||l,f=c===l?0:Math.max(0,Math.min(1,(n-l.t)/(c.t-l.t)));if(r.x=l.x+(c.x-l.x)*f,r.y=l.y+(c.y-l.y)*f,c===l&&o>0&&n>l.t){let h=a[o-1],u=l.t-h.t,m=Math.min(.09,n-l.t),y=(l.x-h.x)/u,g=(l.y-h.y)/u;u>0&&y*y+g*g<90&&(r.x+=y*m,r.y+=g*m)}let d=c.a-l.a;d=Math.atan2(Math.sin(d),Math.cos(d)),r.ang=l.a+d*f};for(let r of this.heroes)s(r);for(let r of this.units.values())s(r);this.step!==7&&(this.left=Math.max(0,this.p[2]-(t-this.at)))}};var Te=Math.random,Ht=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y),Gd=i=>Math.atan2(Math.sin(i),Math.cos(i)),ql=i=>i[Te()*i.length|0],ga={x:0,y:0},Yl=i=>({x:i?Dn-5:5-Dn,y:0}),Wd=[[],[]];for(let i=1;i<34;i++)for(let t=6;t<44;t++){let e=-50+t*2+1,n=-34+i*2+1,s=bu(n);s<0||Ke[i*50+t]||Wd[s].push({x:e,y:n})}var ne=i=>i.cls!==void 0,xa=class i{constructor(t){this.t=0,this.units=new Map,this.next=10,this.evs=[],this.evId=1,this.shots=[],this.zones=[],this.later=[],this.stage=0,this.step=ot.COUNT,this.left=ha.COUNT,this.winner=-1,this.spawnT=0,this.bossCame=!1,this.teams=[0,1].map(()=>({up:[0,0,0,0],wins:0,boss:0})),this.gone=[];let e=[0,0];this.heroes=t.map((n,s)=>{let r=e[n.team]++,a={id:s,pid:n.pid,team:n.team,slot:r,cls:0,has:1,lvl:1,xp:0,x:Yl(n.team).x,y:r?2:-2,ang:n.team?Math.PI:0,an:0,sup:0,cdA:0,cdS:0,cdR:0,roll:0,stun:0,slow:0,frog:0,guard:0,titan:0,invul:0,hid:0,dead:0,out:0,tp:1,k:0,d:0,dmgOut:0,gold:0,goldOut:0,hurt:-9,seen:-9,inp:null,casts:new Set,br:{t:Te(),goal:null,str:1},mx:0,my:0,r:.6};return a.mhp=a.hp=this.hpMax(a),a.r=Ct[a.cls].r,this.units.set(s,a),a}),this.hearts=[0,1].map(n=>this.mk("coeur",n,n?Dn:-Dn,0,{id:4+n}));for(let n of[0,1])for(let s=0;s<4;s++)for(let r=0;r<qn(0).q[s];r++)this.spawnWild(n,s)}mk(t,e,n,s,r={}){let a=zt[t],o={id:r.id??this.next++,key:t,team:e,x:n,y:s,r:a.r,ang:e===1?Math.PI:0,an:0,mhp:Math.round(a.hp*(r.mh||1)),mul:r.md||1,cd:Te(),sp:3+Te()*3,stun:0,slow:0,frog:0,wind:0,think:Te()*.3,tgt:null,hx:n,hy:s,own:r.own??-1,life:a.life||0,wx:n,wy:s,hurt:-9,mx:0,my:0,side:n<0?-1:1};return o.hp=o.mhp,this.units.set(o.id,o),o}spawnWild(t,e){let n=Xn.filter(l=>zt[l].b===t&&zt[l].rk===e&&!zt[l].extra),s=ql(n),r=0,a=0;for(let l of this.units.values())l.key&&zt[l.key].b===t&&zt[l.key].rk===e&&(l.side<0?r++:a++);let o=r===a?Te()<.5?-1:1:r<a?-1:1;for(let l=0;l<40;l++){let c=ql(Wd[t]),f=Math.abs(c.y);if(!(e<3&&c.x*o<0)&&!(e===0?f>28:e===3?Math.abs(c.x)>14||f<20:f<15+e*3)&&!this.heroes.some(d=>!d.dead&&Ht(d,c)<10))return this.mk(s,2,c.x,c.y)}}ev(...t){this.evs.push([this.evId++,...t])}say(...t){this.ev("m",...t)}hpMax(t){return Math.round(Ct[t.cls].hp*(1+.05*(t.lvl-1))*(1+.08*(this.teams?.[t.team].up[1]||0)))}mult(t){return(1+.05*(t.lvl-1))*(1+.08*this.teams[t.team].up[0])*(t.titan>0?1.5:1)*(t.rage>0?1.3:1)*(1+(Ct[t.cls].atk.soul||0)*(t.souls||0))}soul(t,e){t&&Ct[t.cls].atk.soul&&(t.souls=Math.min(10,(t.souls||0)+e))}refresh(t){let e=t.hp/t.mhp;t.mhp=this.hpMax(t),t.hp=Math.round(t.mhp*e),t.r=Ct[t.cls].r}get frozen(){return this.step>=ot.INTRO&&this.step<=ot.RESULT}get playing(){return this.step===ot.FARM||this.step===ot.FIGHT}hittable(t){return t.hp<=0?!1:ne(t)?!t.dead&&!t.out&&t.invul<=0&&!(t.roll>0):!this.frozen||t.own>=0}foe(t,e){return t.team!==e.team&&this.hittable(e)}hidden(t,e){return ne(t)&&(t.hid>0||Ta(t.x,t.y))&&Ht(t,e)>(t.hid>0?1.8:4)&&this.t-(t.lastFire||-9)>1}hurt(t,e,n){if(!this.hittable(t)||e<=0)return 0;if(t.parry>0)return n&&n!==t&&!(n.parry>0)&&(this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+n.x.toFixed(1),+n.y.toFixed(1)),this.hurt(n,e*Ct[t.cls].s.refl,t)),0;if(t.guard>0&&(e*=.5),this.step===ot.FIGHT&&(e*=Vh),n&&this.teams[n.team]?.boss>0&&(e*=1+hi.bonus),t.key==="coeur"){let a=n&&n.own<0&&!ne(n);e*=a?1:.55}e=Math.max(1,Math.round(e));let s=Math.min(e,t.hp);t.hp-=e,t.hurt=this.t;let r=n?ne(n)?n:n.own>=0?this.heroes[n.own]:null:null;return r&&t.team===2&&((t.by||(t.by={}))[r.id]=this.t),r&&(r.dmgOut+=s,!zt[t.key]?.army&&t.key!=="coeur"&&!this.giant(r)&&(r.sup=Math.min(100,r.sup+e/(Ct[r.cls].atk.dmg*this.mult(r))*(ne(n)?5:1.6))),t.team===2&&(!t.tgt||Te()<.15)&&(t.tgt=n)),r&&ne(t)&&this.defend(t,r),this.ev("d",t.id,e,r?r.id:-1),t.hp<=0&&(t.phx>0?this.rebirth(t):this.die(t,n,r)),s}rebirth(t){let e=Ct[t.cls].u;t.phx=0,t.hp=Math.round(t.mhp*e.back),t.invul=1,t.stun=t.slow=t.pois=0,this.ev("h",t.id,t.hp),this.ev("a",4,+t.x.toFixed(1),+t.y.toFixed(1),e.r),this.area(t,t.x,t.y,e.r,e.dmg*this.mult(t))}heal(t,e,n){t.hp<=0||t.dead||zt[t.key]?.keep||(this.step===ot.FIGHT&&ne(t)&&!n&&(e*=Vh),e=Math.min(Math.round(e),t.mhp-t.hp),e>0&&(t.hp+=e,this.ev("h",t.id,e)))}area(t,e,n,s,r,a={}){for(let o of[...this.units.values()])this.foe(t,o)&&this.near(t,o,e,n,s+o.r*.85)&&(this.hurt(o,r,t),a.stun&&this.stun(o,a.stun,a.frog),a.slow&&(o.slow=Math.max(o.slow||0,a.slow)))}stun(t,e,n){t.key==="coeur"||t.key==="cheval"||t.guard>0||t.titan>0||t.parry>0||t.blade>0||(t.key&&zt[t.key].rk===3&&(e*=.4),t.stun=Math.max(t.stun,e),t.wind=0,t.act=null,n&&(t.frog=e))}die(t,e,n){if(t.hp=0,this.ev("k",t.id,ne(t)?200+t.cls:zt[t.key].i,+t.x.toFixed(1),+t.y.toFixed(1),n?n.id:-1),ne(t)){t.d++,t.souls=0,this.soul(n,3);for(let r of[...this.units.values()])r.own===t.id&&(zt[r.key].keep?this.die(r):this.drop(r));n&&(n.k++,this.gain(n,Pd)),this.step===ot.FIGHT?t.out=1:t.dead=qn(this.stage).respawn;return}if(this.drop(t),t.key==="boss"){if(!n)return;this.teams[n.team].boss=hi.time,this.say("bossDead",n.team);return}if(t.key==="coeur")return this.winner=1-t.team,this.go(ot.END);let s=zt[t.key];if(s.split)for(let r of[-1,1]){let a=this.mk(s.split,2,t.x+r,t.y);a.tgt=t.tgt}if(n&&t.team===2){if(this.soul(n,1),!s.extra||s.rk){let a=this.heroes.filter(l=>l===n||l.team===n.team&&this.t-(t.by?.[l.id]??-9)<6),o=Math.round(Id[s.rk]/a.length);for(let l of a)l.gold+=o,l.goldOut+=o,this.ev("g",+t.x.toFixed(1),+t.y.toFixed(1),o,l.id)}let r=s.extra?6:Hh[s.rk];this.gain(n,r);for(let a of this.heroes)a!==n&&a.team===n.team&&!a.dead&&Ht(a,t)<14&&this.gain(a,r*.8)}else n&&zt[t.key].army&&this.gain(n,t.key==="cheval"?150:30)}giant(t){let e=t.big;return e&&e.hp>0&&this.units.get(e.id)===e?e:null}drop(t){this.units.delete(t.id),this.gone.push([t.id,this.t])}gain(t,e){if(!(t.lvl>=15)){for(t.xp+=e;t.lvl<15&&t.xp>=ca(t.lvl);)t.xp-=ca(t.lvl),t.lvl++,this.refresh(t),t.dead||(t.hp=Math.min(t.mhp,t.hp+t.mhp*.25|0)),this.ev("u",t.id,t.lvl);t.lvl>=15&&(t.xp=0)}}go(t){this.step=t,this.left=ha[F_[t]]||0,this.shots=[],this.later=[];let e=()=>{for(let n of[...this.units.values()])n.own>=0&&this.drop(n);this.zones=[]};if(t===ot.FARM&&e(),t===ot.FARM&&this.say("farm",this.stage),t===ot.PREP){e();for(let n of[...this.units.values()])n.key&&zt[n.key].army&&n.team<2&&n.key!=="coeur"&&this.drop(n);for(let n of this.heroes)this.home(n);this.say("prep",this.stage)}if(t===ot.INTRO){e();for(let n of this.heroes)n.dead=n.out=0,this.cure(n),n.hp=n.mhp,this.warp(n,es.x+(n.team?12:-12),es.y+(n.slot?3:-3)),n.ang=n.team?Math.PI:0;this.winner=-1,this.say("battle",this.stage)}if(t===ot.INTRO||t===ot.FIGHT)for(let n of this.heroes)n.cdS=n.cdA=n.cdR=0,n.sup=50;t===ot.FIGHT&&this.say("fight"),t===ot.RESULT&&(this.winner>=0&&this.teams[this.winner].wins++,this.say("won",this.winner)),t===ot.END&&this.say("end",this.winner)}cure(t){t.stun=t.slow=t.frog=t.pois=t.hid=t.phx=t.guard=t.titan=t.rage=t.whirl=t.parry=t.blade=0,t.pend=null}home(t){t.dead=t.out=0,this.cure(t),t.hp=t.mhp;let e=Yl(t.team);this.warp(t,e.x,t.slot?2.5:-2.5)}warp(t,e,n){t.x=e,t.y=n,t.tp=(t.tp+1)%1e3,t.dash=t.sw=null,t.past=[],t.hist&&(t.hist.length=0),t.br.goal=null,t.inp&&(t.inp.fire=0)}army(t,e,n=4,s=1){let r=t?1:-1;this.mk("cheval",t,r*36,0,{mh:e*s,md:e});for(let a=0;a<n;a++)this.mk("soldat",t,r*(34-(a>>1)*1.6),a%2?2.2:-2.2,{mh:e,md:e});this.say("horse",t)}phases(t){if(this.step!==ot.END){if(this.left-=t,this.step===ot.COUNT&&this.left<=0)this.go(ot.FARM);else if(this.step===ot.FARM&&this.left<=0)this.go(ot.PREP);else if(this.step===ot.PREP&&this.left<=0)this.go(ot.INTRO);else if(this.step===ot.INTRO&&this.left<=0)this.go(ot.FIGHT);else if(this.step===ot.FIGHT){let e=[0,0],n=[0,0];for(let s of this.heroes)s.out||(e[s.team]++,n[s.team]+=s.hp/s.mhp);(!e[0]||!e[1]||this.left<=0)&&(this.winner=!e[0]&&!e[1]?-1:e[0]?e[1]?Math.abs(n[0]-n[1])<.02?-1:n[0]>n[1]?0:1:0:1,this.go(ot.RESULT))}else if(this.step===ot.RESULT&&this.left<=0){let e=this.winner,n=qn(this.stage).horse;this.winner=-1;for(let s of this.heroes)this.home(s);this.stage++,this.go(ot.FARM),e>=0&&this.army(e,n)}}}wildSpawn(t){if(!this.bossCame&&this.step===ot.FARM&&this.stage>=hi.stage&&this.left<ha.FARM-hi.after&&(this.bossCame=!0,this.mk("boss",2,0,0),this.say("boss")),this.step!==ot.FARM||(this.spawnT-=t)>0)return;this.spawnT=1.1;let e=[[0,0,0,0],[0,0,0,0]];for(let n of this.units.values())n.team===2&&n.key&&!zt[n.key].extra&&e[zt[n.key].b][zt[n.key].rk]++;for(let n of[0,1]){let s=-1,r=0;qn(this.stage).q.forEach((a,o)=>{a&&1-e[n][o]/a>r&&(r=1-e[n][o]/a,s=o)}),s>=0&&this.spawnWild(n,s)}}atHome(t){return this.step===ot.PREP||this.step!==ot.END&&!this.frozen&&!t.dead&&Math.abs(t.x-(t.team?1:-1)*Dn)<10&&Math.abs(t.y)<8}buy(t,e){let n=this.teams[t.team],s=ua(e,n.up[e]);if(!s||t.gold<s||!this.atHome(t)||e===3&&this.step!==ot.FARM)return!1;if(t.gold-=s,n.up[e]++,this.ev("b",t.id,e,n.up[e]),e===1)for(let r of this.heroes)r.team===t.team&&this.refresh(r);if(e===2){let r=this.hearts[t.team];r.mhp=Math.round(zt.coeur.hp*(1+.15*n.up[2])),r.hp=Math.min(r.mhp,r.hp+r.mhp*.35|0)}return e===3&&this.army(t.team,qn(this.stage).horse*.8,2,s/sr[3].cost[0]),!0}become(t,e){let n=Ct[e],s=!(t.has>>e&1);if(!n||e===t.cls||!this.atHome(t)||s&&t.gold<n.cost)return!1;s&&(t.gold-=n.cost,t.has|=1<<e),t.cls=e,t.whirl=t.rage=t.titan=t.hid=t.phx=t.parry=t.blade=t.souls=0;for(let r of[...this.units.values()])r.own===t.id&&r.key&&this.drop(r);return this.refresh(t),this.ev("c",t.id,e,s?1:0),!0}aim(t,e,n,s){if(n||s)return{a:Math.atan2(s,n),d:Math.min(1,Math.hypot(n,s))*e};let r=[];for(let a of this.units.values())this.foe(t,a)&&!this.hidden(a,t)&&r.push({u:a,x:a.x,y:a.y,r:a.r,hero:ne(a)});return Ea(t.x,t.y,r,e)||{a:t.ang,d:e*.7}}track(t){let e=t.hist||(t.hist=[]);e.length>9?e.push(e.shift()):e.push([0,0,0]);let n=e[e.length-1];n[0]=this.t,n[1]=t.x,n[2]=t.y}seenAt(t,e){let n=e?.lag||0,s=t.hist;if(n<.03||!s?.length)return t;let r=s[0];for(let a of s)a[0]<=this.t-n&&(r=a);return{x:r[1],y:r[2]}}near(t,e,n,s,r){if(Math.hypot(e.x-n,e.y-s)<r)return!0;let a=this.seenAt(e,t);return a!==e&&Math.hypot(a.x-n,a.y-s)<r}dodged(t,e){ne(e)&&ne(t)&&e.team!==t.team&&e.roll>0&&!e.dead&&!e.out&&this.t-(e.dodgeT??-9)>.5&&(e.dodgeT=this.t,this.ev("e",e.id))}blow(t){let e=t.sw;if(e){if(this.t>e.t||t.stun>0){t.sw=null;return}for(let n of[...this.units.values()]){if(n.team===t.team||e.hit.has(n.id))continue;let s=ne(n)?.25:0;if(![n,this.seenAt(n,t)].some(o=>{let l=Ht(t,o);return l<e.rg+n.r+s&&(l<n.r+.8||Math.abs(Gd(Math.atan2(o.y-t.y,o.x-t.x)-e.a))<e.arc+Math.asin(Math.min(1,n.r/l)))}))continue;if(!this.foe(t,n)){this.dodged(t,n);continue}e.hit.add(n.id);let a=this.hurt(n,e.dmg,t);e.steal&&this.heal(t,a*e.steal,1)}}}attack(t,e,n){if(t.cdA>0||t.stun>0||t.dash||t.whirl>0||t.blade>0)return;let s=Ct[t.cls].atk,r=this.aim(t,s.range,e,n),a=this.mult(t);if(t.cdA=s.cd*(t.rage>0?.75:1),t.ang=r.a,t.an=(t.an+1)%100,t.lastFire=this.t,t.fireAng=r.a,t.hid>0&&(a*=Ct[t.cls].u.mul||1,t.hid=0),s.k==="melee"){s.fire?this.ev("f",+t.x.toFixed(1),+t.y.toFixed(1),+r.a.toFixed(2),s.range,t.id):this.ev("v",t.id,s.range*(t.titan>0?1.25:1));let o=s.range*(t.titan>0?1.25:1);t.sw={t:this.t+.12,a:r.a,rg:o,arc:s.arc,dmg:s.dmg*a,steal:s.steal,hit:new Set},this.blow(t),s.combo&&(t.combo=this.t-(t.comboT??-9)<s.cd+.6?t.combo+1:1,t.comboT=this.t,t.combo>=3&&(t.combo=0,this.shoot(t,s.combo,r.a,s.combo.dmg*a)))}else this.shoot(t,s,r.a,s.dmg*a)}shoot(t,e,n,s,r=null){let a=e.count||1;for(let o=0;o<a;o++){let l=n+(o-(a-1)/2)*(e.fan||0),c={id:this.next++,x:t.x+Math.cos(l)*t.r,y:t.y+Math.sin(l)*t.r,dx:Math.cos(l),dy:Math.sin(l),v:e.v,left:e.range+(ne(t)?0:2),dmg:s,splash:e.splash||0,src:t,team:t.team,pierce:e.pierce,stun:e.stun||0,r:e.r>.4&&ne(t)?e.r:.32,look:e.look,slow:e.slow||0,poison:e.poison?e.poison*t.mul:0,hit:new Set,home:r,tp:r?.tp};r&&(c.left=60),this.shots.push(c),this.ev("s",c.id,+c.x.toFixed(1),+c.y.toFixed(1),+l.toFixed(3),c.v,c.left,c.look,ne(t)?t.id:-1,r?r.id:-1)}}cast(t,e,n=0,s=0){let r=e===1?Ct[t.cls].s:Ct[t.cls].u;if(t.stun>0||t.dead||t.out||t.dash||t.blade>0)return!1;let a=e===2&&r.k==="giant"&&this.giant(t);if(a)return this.t-a.t0>1&&(this.ev("a",5,+a.x.toFixed(1),+a.y.toFixed(1),3),this.die(a)),!0;if(e===1?t.cdS>0:t.sup<100)return!1;e===1?t.cdS=r.cd:t.sup=0;let o=this.aim(t,r.range||r.dist||8,n,s),l=this.mult(t),c=t.x+Math.cos(o.a)*o.d,f=t.y+Math.sin(o.a)*o.d;t.ang=t.fireAng=o.a,t.an=(t.an+1)%100,t.lastFire=r.k==="stealth"?-9:this.t,this.ev("p",t.id,e,+o.a.toFixed(2));let d=(h,u,m,y)=>this.ev("a",h,+u.toFixed(1),+m.toFixed(1),y);switch(r.k){case"shot":this.shoot(t,r,o.a,r.dmg*l);break;case"dash":t.dash={a:o.a,v:22,t:r.dist/22,dmg:r.dmg*l,stun:r.stun,steal:r.steal,hit:new Set};break;case"jump":{t.dash={a:o.a,v:o.d/.5,t:.5,jump:1},t.invul=Math.max(t.invul,.5),this.later.push({t:.5,f:()=>{if(t.hp<=0)return;let h=this.free(c,f);t.inp||(t.x=h.x,t.y=h.y),d(1,c,f,r.r),this.area(t,c,f,r.r,r.dmg*l,r),r.burn&&this.zones.push({id:this.next++,look:4,x:c,y:f,r:r.r,t:r.burn,dps:r.dps*l,src:t,tick:.5})}});break}case"guard":t.guard=r.t,this.heal(t,t.mhp*r.heal);break;case"titan":t.titan=r.t,this.heal(t,t.mhp*r.heal);break;case"rebirth":t.phx=r.t,this.heal(t,t.mhp*r.heal),d(4,t.x,t.y,2.5);break;case"rewind":{let h=t.past?.[0]||{x:t.x,y:t.y,hp:t.hp},u=()=>{d(8,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*l,{slow:1.5})};u(),this.warp(t,h.x,h.y),t.invul=Math.max(t.invul,.4),this.heal(t,h.hp-t.hp,1),u();break}case"parry":t.parry=r.t,d(11,t.x,t.y,1.8);break;case"blink":{let h=m=>[...this.units.values()].filter(y=>this.foe(t,y)&&y.key!=="coeur"&&Ht(y,t)<r.r+(m?3:0)).sort((y,g)=>(y===m)-(g===m)||ne(g)-ne(y)||Ht(y,t)-Ht(g,t));if(!h().length)return t.sup=100,!1;t.blade=r.hits*r.gap+.25,t.invul=Math.max(t.invul,t.blade);let u=null;for(let m=0;m<r.hits;m++)this.later.push({t:.08+m*r.gap,f:()=>{if(t.dead||t.out||!(t.blade>0))return;let y=h(u)[0];if(!y)return;u=y;let g=m*2.4+o.a,_=this.free(y.x+Math.cos(g)*(y.r+1),y.y+Math.sin(g)*(y.r+1));this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+_.x.toFixed(1),+_.y.toFixed(1)),this.warp(t,_.x,_.y),t.ang=t.fireAng=Math.atan2(y.y-_.y,y.x-_.x),t.an=(t.an+1)%100,t.lastFire=this.t,d(11,y.x,y.y,1.4),this.hurt(y,r.dmg*l,t)}});break}case"hook":{let h=[...this.units.values()].filter(u=>this.foe(t,u)&&u.key!=="coeur"&&u.key!=="cheval"&&u.key!=="boss"&&!(u.parry>0)&&[u,this.seenAt(u,t)].some(m=>{let y=m.x-t.x,g=m.y-t.y,_=y*Math.cos(o.a)+g*Math.sin(o.a);return _>-.3&&_<r.range+u.r&&Math.abs(g*Math.cos(o.a)-y*Math.sin(o.a))<r.w/2+u.r})&&ys(t.x,t.y,u.x,u.y)).sort((u,m)=>ne(m)-ne(u)||Ht(u,t)-Ht(m,t)).slice(0,r.max);h.length||this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+c.toFixed(1),+f.toFixed(1)),h.forEach((u,m)=>{this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+u.x.toFixed(1),+u.y.toFixed(1));let y=o.a+(m?m%2?.8:-.8:0),g=Math.min(Ht(u,t),t.r+u.r+.7),_=this.free(t.x+Math.cos(y)*g,t.y+Math.sin(y)*g);this.hurt(u,r.dmg*l,t),!(u.hp<=0)&&(ne(u)?this.warp(u,_.x,_.y):(u.x=_.x,u.y=_.y),this.stun(u,r.stun))});break}case"reap":d(10,t.x,t.y,r.r);for(let h of[...this.units.values()])this.foe(t,h)&&Ht(h,t)<r.r+h.r*.7&&(this.hurt(h,r.dmg*l,t),h.hp>0&&h.key!=="coeur"&&h.key!=="boss"&&!(h.parry>0)&&h.hp<h.mhp*r.exec&&(t.dmgOut+=h.hp,h.hp=1,d(10,h.x,h.y,1.6),this.hurt(h,9999,t)));break;case"portal":{this.zones=this.zones.filter(y=>!(y.gate&&y.src===t));let h=this.free(c,f),u={x:t.x,y:t.y};t.gate=t.human?1:0;for(let[y,g]of[[u,h],[h,u]])this.zones.push({id:this.next++,look:9,x:y.x,y:y.y,r:1.2,t:r.t,dps:0,src:t,tick:0,gate:g});let m=new Set;for(let y of[h,u]){d(9,y.x,y.y,r.r);for(let g of[...this.units.values()])this.foe(t,g)&&!m.has(g)&&Ht(g,y)<r.r+g.r*.7&&(m.add(g),this.hurt(g,r.dmg*l,t),this.stun(g,r.stun))}break}case"hole":this.zones.push({id:this.next++,look:10,x:c,y:f,r:r.r,t:r.t,dps:r.dps*l,src:t,tick:0,pull:r.pull}),this.later.push({t:r.t,f:()=>{d(9,c,f,r.r),this.area(t,c,f,r.r,r.dmg*l,r)}});break;case"rage":t.rage=r.t,this.heal(t,t.mhp*r.heal);break;case"whirl":t.whirl=r.t,t.whT=0;break;case"drain":{d(6,t.x,t.y,r.r);let h=0;for(let u of[...this.units.values()])this.foe(t,u)&&Ht(u,t)<r.r+u.r*.7&&(this.hurt(u,r.dmg*l,t),h++);this.heal(t,t.mhp*Math.min(.6,h*r.heal));break}case"dome":this.zones.push({id:this.next++,look:3,x:t.x,y:t.y,r:r.r,t:r.t,dps:r.dps*l,src:t,tick:0,ally:1}),d(3,t.x,t.y,r.r);break;case"barrage":for(let h=0;h<r.bombs;h++){let u=Te()*6.28,m=h?Math.sqrt(Te())*(r.r-1):0,y=c+Math.cos(u)*m,g=f+Math.sin(u)*m,_=r.wait+h*.13;this.ev("w",0,+y.toFixed(1),+g.toFixed(1),r.rad,+_.toFixed(2),0,t.team),this.later.push({t:_,f:()=>{d(7,y,g,r.rad),this.area(t,y,g,r.rad,r.dmg*l,r)}})}break;case"judge":for(let h of[...this.units.values()].filter(u=>this.foe(t,u)&&u.key!=="coeur"&&Ht(u,t)<r.r).sort((u,m)=>ne(m)-ne(u)||m.hp-u.hp).slice(0,r.max)){let u=h.x,m=h.y;this.ev("w",0,+u.toFixed(1),+m.toFixed(1),1.6,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{this.ev("j",+u.toFixed(1),+m.toFixed(1)),this.units.has(h.id)&&this.foe(t,h)&&Math.hypot(h.x-u,h.y-m)<1.7+h.r&&this.hurt(h,r.dmg*l,t)}})}break;case"stealth":t.hid=r.t;for(let h of this.units.values())h.tgt===t&&(h.tgt=null);d(5,t.x,t.y,1.5);break;case"nova":d(r.look??2,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*l,r);break;case"taunt":d(1,t.x,t.y,r.r),t.guard=Math.max(t.guard,r.t),this.area(t,t.x,t.y,r.r,r.dmg*l,r);for(let h of this.units.values())!ne(h)&&this.foe(t,h)&&Ht(h,t)<r.r+3&&(h.tgt=t);break;case"wall":d(3,t.x,t.y,r.r);for(let h of this.heroes)h.team===t.team&&!h.dead&&!h.out&&Ht(h,t)<r.r&&(h.guard=Math.max(h.guard,r.t),this.heal(h,h.mhp*r.heal));break;case"zone":this.zones.push({id:this.next++,look:r.look,x:c,y:f,r:r.r,t:r.t,dps:r.dps*l,src:t,tick:0});break;case"meteor":this.ev("w",0,+c.toFixed(1),+f.toFixed(1),r.r,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{d(4,c,f,r.r),this.area(t,c,f,r.r,r.dmg*l,r)}});break;case"chain":{let h=t,u=[+t.x.toFixed(1),+t.y.toFixed(1)],m=new Set;for(let y=0;y<r.hops;y++){let g=null,_=y?5.5:r.range+1;for(let b of this.units.values())if(this.foe(t,b)&&!m.has(b)&&!this.hidden(b,h)){let x=Ht(h,b);x<_&&(y||!(n||s)||Math.abs(Gd(Math.atan2(b.y-t.y,b.x-t.x)-o.a))<.5)&&(_=x,g=b)}if(!g)break;m.add(g),u.push(+g.x.toFixed(1),+g.y.toFixed(1)),this.hurt(g,r.dmg*l*(1-y*.12),t),h=g}u.length<4&&u.push(+c.toFixed(1),+f.toFixed(1)),this.ev("l",...u);break}case"giant":{let h=this.free(t.x+Math.cos(o.a)*2.2,t.y+Math.sin(o.a)*2.2);t.big=this.mk(r.pet,t.team,h.x,h.y,{own:t.id,mh:l,md:l}),t.big.t0=this.t,d(5,h.x,h.y,3);break}case"sum":{let h=[...this.units.values()].filter(u=>u.own===t.id&&!zt[u.key]?.keep);if(r.count===1)for(let u of h.splice(0))this.drop(u);for(;h.length+r.count>9;)this.drop(h.shift());for(let u=0;u<r.count;u++){let m=o.a+(u-(r.count-1)/2)*.7,y=this.free(t.x+Math.cos(m)*1.8,t.y+Math.sin(m)*1.8);this.mk(r.pet,t.team,y.x,y.y,{own:t.id,mh:l,md:l}),d(5,y.x,y.y,1.2)}}}return!0}roll(t,e,n){if(t.cdR>.3||t.stun>0||t.dead||t.out||t.dash||t.blade>0||this.step===ot.INTRO||this.step===ot.RESULT||this.step===ot.END)return!1;let s=e||n?Math.atan2(n,e):t.ang;return t.cdR=Tn.cd,t.roll=Tn.t,t.ang=s,t.dash={a:s,v:Tn.v,t:Tn.t},this.ev("o",t.id),!0}free(t,e){let n={x:t,y:e};for(let s=0;s<6&&(je(n,.6),!!$n(bn(n.x,n.y)));s++);return n}tick(t){if(this.t+=t,this.phases(t),this.step===ot.END)return;for(let n of this.heroes)this.hero(n,t);if(this.playing)for(let n of[...this.units.values()])!ne(n)&&this.units.has(n.id)&&(!this.frozen||n.own>=0)&&this.unit(n,t);if(this.wildSpawn(t),this.playing)for(let n of this.teams)n.boss>0&&(n.boss=Math.max(0,n.boss-t));for(let n of this.later.splice(0))n.t-=t,n.t<=0?n.f():this.later.push(n);let e=this.shots;for(let n=e.length-1;n>=0;n--)this.fly(e[n],t)&&e.splice(n,1);if(this.step!==ot.END){this.gates();for(let n of this.zones){if(n.t-=t,n.gate)continue;n.pull&&this.suck(n,t),n.tick-=t;let s=n.tick<=0;s&&(n.tick=.5);for(let r of[...this.units.values()])this.foe(n.src,r)&&Ht(r,n)<n.r+r.r*.5&&(r.slow=.4,s&&this.hurt(r,n.dps*.5,n.src));if(n.ally)for(let r of this.heroes)r.team===n.src.team&&!r.dead&&!r.out&&Ht(r,n)<n.r&&(r.guard=Math.max(r.guard,.3))}this.zones=this.zones.filter(n=>n.t>0),this.push();for(let n of this.units.values())this.track(n);this.gone=this.gone.filter(n=>this.t-n[1]<1.2)}}gates(){let t=this.zones.filter(e=>e.gate);for(let e of this.heroes){if(e.dead||e.out||e.blade>0)continue;let n=t.find(r=>r.src.team===e.team&&Ht(r,e)<r.r);if(!n){e.gate=0;continue}if(e.gate)continue;e.gate=1;let s=this.free(n.gate.x,n.gate.y);this.ev("a",9,+e.x.toFixed(1),+e.y.toFixed(1),1.3),this.warp(e,s.x,s.y),this.ev("a",9,+s.x.toFixed(1),+s.y.toFixed(1),1.3)}}suck(t,e){for(let n of this.units.values()){if(!this.foe(t.src,n)||n.key==="coeur"||n.key==="boss"||n.key==="cheval"||ne(n)&&n.human)continue;let s=Ht(n,t);s>t.r||s<.4||(n.x+=(t.x-n.x)/s*t.pull*e,n.y+=(t.y-n.y)/s*t.pull*e,je(n,Math.min(n.r,.8)))}}fly(t,e){if(t.home){let r=t.home,a=Math.hypot(r.x-t.x,r.y-t.y),o=t.v*e;if(t.left-=o,t.left<=0||!this.units.has(r.id)||r.hp<=0||r.dead||r.out||r.tp!==t.tp)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0;if(a<=o+r.r+t.r)return t.x=r.x,t.y=r.y,this.hittable(r)?(this.hurt(r,t.dmg,t.src),this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0):void 0;t.x+=(r.x-t.x)/a*o,t.y+=(r.y-t.y)/a*o;return}let n=t.v*e,s=Math.ceil(n/.5);for(;s--;){let r=n/Math.ceil(n/.5);t.x+=t.dx*r,t.y+=t.dy*r,t.left-=r;let a=bn(t.x,t.y),o=t.left<=0||a===1||a===9;if(!o){for(let l of this.units.values())if(l.team!==t.team&&!t.hit.has(l.id)&&this.near(t.src,l,t.x,t.y,l.r+t.r+(ne(l)&&ne(t.src)?.15:0))){if(!this.hittable(l)){this.dodged(t.src,l);continue}if(t.hit.add(l.id),t.splash||(this.hurt(l,t.dmg,t.src),t.stun&&this.stun(l,t.stun),t.poison&&(l.pois=4,l.poisN=t.poison,l.poisS=t.src)),!t.pierce){o=!0;break}}}if(o)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),t.splash),t.splash&&this.area(t.src,t.x,t.y,t.splash,t.dmg,{slow:t.slow}),!0}}push(){let t=[...this.units.values()].filter(e=>e.key!=="coeur"&&!(e.dead||e.out)&&(!this.frozen||ne(e)||e.own>=0));for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=r.x-s.x,o=(s.r+r.r)*.9;if(a>o||a<-o)continue;let l=r.y-s.y,c=Math.hypot(a,l);if(c>=o||c<.001)continue;let f=(o-c)*.5,d=ne(s)||s.key==="cheval",h=ne(r)||r.key==="cheval",u=a/c,m=l/c;d&&h||(d||(s.x-=u*f,s.y-=m*f,je(s,Math.min(s.r,.9))),h||(r.x+=u*f,r.y+=m*f,je(r,Math.min(r.r,.9))))}}status(t,e){for(let n of["stun","slow","frog","guard","titan","invul","hid","cdA","cdS","cdR","roll","whirl","rage","phx","parry","blade"])t[n]>0&&(t[n]=Math.max(0,t[n]-e));if(t.pois>0){let n=Math.ceil(t.pois);t.pois-=e,Math.ceil(t.pois)<n&&this.hurt(t,t.poisN,t.poisS)}}hero(t,e){if(t.dead){t.dead-=e,t.dead<=0&&(t.dead=0,this.home(t),t.invul=1.5);return}if(t.out)return;let n=t.x,s=t.y;if(this.status(t,e),t.hp<=0)return;this.playing&&!this.giant(t)&&(t.sup=Math.min(100,t.sup+e*1.2)),Ct[t.cls].s.k==="rewind"&&(t.pastT=(t.pastT||0)-e)<=0&&(t.pastT=.25,(t.past||(t.past=[])).push({x:t.x,y:t.y,hp:t.hp}),t.past.length>12&&t.past.shift());let r=this.atHome(t)&&this.step!==ot.PREP;this.t-t.hurt>(r?1.5:4)&&this.step!==ot.FIGHT&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*(r?.22:.07)*e));let a=!!t.inp&&this.t-t.seen<3;if(a&&t.human===!1&&(t.tp=(t.tp+1)%1e3),t.human=a,t.pend&&(this.t>t.pend.t||t.pend.f())&&(t.pend=null),a){if(t.inp.tp===t.tp&&!(t.blade>0)){let o=t.inp,l=Math.hypot(o.x-t.x,o.y-t.y);if(t.loc||t.dash||l>1.6){let c=1.2+26*e,f=l>c?c/l:1;t.x+=(o.x-t.x)*f,t.y+=(o.y-t.y)*f}else{let c=Ct[t.cls].spd*(t.slow>0||t.pois>0?.6:1)*(t.rage>0?1.25:1),f=Math.max(-.04,Math.min(.12,this.t-t.at)),d=this.t-t.at<.25?e:0,h=Math.min(1,e*7);t.x+=o.mx*c*d,t.y+=o.my*c*d,t.x+=(o.x+o.mx*c*f-t.x)*h,t.y+=(o.y+o.my*c*f-t.y)*h}t.dash?.jump||je(t,.5)}t.inp.mx||t.inp.my?(this.t-(t.lastFire||-9)>.35&&(t.ang=Math.atan2(t.inp.my,t.inp.mx)),t.mv=1):t.mv=0,t.inp.fire&&this.playing&&this.t-t.seen<.6&&this.attack(t,t.inp.ax,t.inp.ay)}else this.bot(t,e);if(t.sw&&this.playing&&this.blow(t),t.whirl>0&&this.playing&&(t.whT-=e)<=0){t.whT=.25;let o=Ct[t.cls].s;this.area(t,t.x,t.y,o.r,o.dps*.25*this.mult(t)),t.lastFire=this.t,t.fireAng=t.ang}if(this.step===ot.PREP||this.step===ot.COUNT){let o=Yl(t.team);a||(t.x=Math.max(o.x-7,Math.min(o.x+7,t.x)),t.y=Math.max(-7,Math.min(7,t.y)))}if(t.dash){let o=t.dash;if(o.t-=e,!a)for(let c=0;c<3;c++)t.x+=Math.cos(o.a)*o.v*e/3,t.y+=Math.sin(o.a)*o.v*e/3,o.jump||je(t,.5);if(o.dmg){for(let l of[...this.units.values()])if(this.foe(t,l)&&!o.hit.has(l.id)&&this.near(t,l,t.x,t.y,t.r+l.r+.7)){o.hit.add(l.id);let c=this.hurt(l,o.dmg,t);o.steal&&this.heal(t,c*o.steal,1),o.stun&&this.stun(l,o.stun)}}o.t<=(a?-.12:0)&&(t.dash=null,a||Object.assign(t,this.free(t.x,t.y)))}a||(t.mv=Math.hypot(t.x-n,t.y-s)>.02?1:0)}walk(t,e,n,s,r){if(t.stun>0)return;Su(t.x,t.y,e,n,ga);let a=s*(t.slow>0?.6:1)*r,o=Math.hypot(e-t.x,n-t.y),l=Math.min(a,o);t.x+=ga.x*l,t.y+=ga.y*l,je(t,Math.min(t.r,.8)),this.t-(t.lastFire||-9)<.35||(t.ang=Math.atan2(ga.y,ga.x)),t.mv=1}unit(t,e){let n=zt[t.key];if(this.status(t,e),t.hp<=0)return;if(t.mv=0,t.cd-=e,t.sp-=e,t.life&&(t.life-=e,t.life<=0))return this.drop(t);if(t.stun>0)return;if(t.act){if(t.act.t-=e,t.act.go){let r=t.act;for(let a=0;a<2;a++)t.x+=Math.cos(r.a)*15*e/2,t.y+=Math.sin(r.a)*15*e/2,je(t,Math.min(t.r,.9));for(let a of[...this.units.values()])this.foe(t,a)&&!r.hit.has(a.id)&&Ht(t,a)<t.r+a.r+.3&&(r.hit.add(a.id),this.hurt(a,r.dmg,t),this.stun(a,.35))}if(t.act.t<=0){let r=t.act.f;t.act=null,r?.()}return}if(t.key==="coeur")return this.tower(t,n);t.think-=e,t.think<=0&&(t.think=.25+Te()*.1,this.retarget(t,n));let s=t.tgt;if(t.key==="cheval"){let r=this.hearts[1-t.team];Ht(t,r)<t.r+r.r+1?this.swing(t,n,r):this.walk(t,r.x,0,n.spd,e);return}if(s){let r=Ht(t,s)-t.r-s.r,a=n.range||n.reach,o=n.sp2&&t.alt?n.sp2:n.sp;if(o&&t.sp<=0&&r<(o.k==="charge"?o.dist-1:o.k==="sum"?9:o.k==="line"?o.len-2:o.rad-.8))return this.special(t,o,s);if(r<=a&&(!n.range||ys(t.x,t.y,s.x,s.y))){if(this.swing(t,n,s),n.range&&r<2.5&&n.spd&&t.own<0){let l=Math.atan2(t.y-s.y,t.x-s.x);this.walk(t,t.x+Math.cos(l)*2,t.y+Math.sin(l)*2,n.spd*.6,e)}}else n.spd&&this.walk(t,s.x,s.y,n.spd,e);return}if(!(t.own>=0&&!n.spd)){if(t.own>=0){let r=this.heroes[t.own],a=t.id*2.4,o=r.x+Math.cos(a)*2,l=r.y+Math.sin(a)*2;if(Math.hypot(o-t.x,l-t.y)>.8){let c=$n(bn(o,l));this.walk(t,c?r.x:o,c?r.y:l,n.spd,e)}return}if(n.army&&t.team<2){let r=this.hearts[1-t.team];return this.walk(t,r.x,0,n.spd,e)}if(n.spd){if(Math.hypot(t.x-t.hx,t.y-t.hy)>5)this.walk(t,t.hx,t.hy,n.spd*1.3,e);else if(Math.hypot(t.x-t.wx,t.y-t.wy)>.5)this.walk(t,t.wx,t.wy,n.spd*.4,e);else if(Te()<e*.35){let r=this.free(t.hx+(Te()-.5)*6,t.hy+(Te()-.5)*6);t.wx=r.x,t.wy=r.y}this.t-t.hurt>5&&t.hp<t.mhp&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*.12*e))}}}inZone(t,e){return this.units.has(e.id)&&e.team!==t.team&&e.hp>0&&!e.dead&&!e.out&&!(e.team===2&&e.own<0)&&Ht(t,e)-e.r<zt.coeur.range}tower(t,e){let n=t.line=(t.line||[]).filter(r=>this.inZone(t,r)),s=[];for(let r of this.units.values())this.inZone(t,r)&&!n.includes(r)&&s.push(r);n.push(...s.sort((r,a)=>Ht(t,r)-r.r-Ht(t,a)+a.r)),n.includes(t.tgt)||(t.tgt=n[0]||null,t.angry=!1),t.tgt&&this.swing(t,e,t.tgt)}defend(t,e){let n=this.hearts[t.team];e.team===t.team||!this.inZone(n,e)||Ht(n,t)-t.r>=zt.coeur.range||n.angry&&n.tgt&&this.inZone(n,n.tgt)||(n.tgt=e,n.angry=!0)}retarget(t,e){let n=t.team===2,s=t.tgt;if(s&&(!this.units.has(s.id)||!this.foe(t,s)||this.hidden(s,t)||Ht(t,s)>(e.ag||8)+6||n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)&&(t.tgt=null,n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)){t.think=2;return}if(t.own>=0&&e.spd){let o=this.heroes[t.own];if(Ht(t,o)>13){t.tgt=null,Ht(t,o)>22&&Object.assign(t,this.free(o.x+Te()-.5,o.y+Te()-.5));return}}if(t.tgt&&Te()<.7)return;let r=null,a=e.ag;for(let o of this.units.values())if(this.foe(t,o)&&!this.hidden(o,t)){if(o.team===2&&t.own<0||n&&o.own<0&&!ne(o))continue;let l=Ht(t,o)-o.r;l<a&&(a=l,r=o)}t.tgt=r||t.tgt}swing(t,e,n){t.cd>0||(t.cd=e.cd*(t.slow>0?1.4:1),t.an=(t.an+1)%100,t.ang=Math.atan2(n.y-t.y,n.x-t.x),t.lastFire=this.t,t.act={t:e.range?.18:.22,f:()=>{let s=t.mul;e.range?this.shoot(t,e,Math.atan2(n.y-t.y,n.x-t.x),e.dmg*s,t.key==="coeur"?n:null):this.units.has(n.id)&&Ht(t,n)<e.reach+t.r+n.r+.7&&this.hurt(n,e.dmg*s,t)}})}special(t,e,n){t.alt=!t.alt;let s=Math.atan2(n.y-t.y,n.x-t.x);t.sp=e.cd,t.ang=s,t.lastFire=this.t,t.an=(t.an+1)%100;let r=+t.x.toFixed(1),a=+t.y.toFixed(1);e.k==="charge"&&(this.ev("w",1,r,a,e.dist,e.w,+s.toFixed(2),2,t.r),t.act={t:e.w,f:()=>{t.act={t:e.dist/15,go:1,a:s,dmg:e.dmg*t.mul,hit:new Set}}}),e.k==="line"&&(this.ev("w",1,r,a,e.len,e.w,+s.toFixed(2),2,e.wd),t.act={t:e.w,f:()=>{this.ev("r",r,a,+s.toFixed(2),e.len);for(let o of[...this.units.values()])if(this.foe(t,o)){let l=o.x-t.x,c=o.y-t.y,f=l*Math.cos(s)+c*Math.sin(s),d=Math.abs(c*Math.cos(s)-l*Math.sin(s));f>0&&f<e.len&&d<e.wd+o.r*.6&&this.hurt(o,e.dmg,t)}}}),e.k==="slam"&&(this.ev("w",0,r,a,e.rad,e.w,0,2),t.act={t:e.w,f:()=>{this.ev("a",t.key==="golave"?4:1,r,a,e.rad),this.area(t,t.x,t.y,e.rad,e.dmg)}}),e.k==="sum"&&(t.act={t:e.w,f:()=>{for(let o=0;o<e.count;o++){let l=this.free(t.x+Math.cos(o*1.6)*2,t.y+Math.sin(o*1.6)*2),c=this.mk(e.pet,2,l.x,l.y);c.tgt=n,this.ev("a",5,+l.x.toFixed(1),+l.y.toFixed(1),1.2)}}})}bot(t,e){let n=Ct[t.cls],s=t.br;if(t.dash||t.blade>0||(s.t-=e,s.t<=0&&(s.t=.3+Te()*.2,Te()<.2&&(s.str*=-1),this.plan(t,n,s)),!this.playing||t.stun>0))return;let r=s.goal;if(!r)return;let a=n.spd*(t.rage>0?1.2:.95);if(r.k==="go"){Math.hypot(r.x-t.x,r.y-t.y)>.6&&this.walk(t,r.x,r.y,a,e);let h=this.aim(t,n.atk.range,0,0);h.u&&Ht(t,h.u)-h.u.r<n.atk.range&&this.attack(t,0,0);return}let o=r.u;if(!this.units.has(o.id)||!this.foe(t,o)){s.goal=null,s.t=0;return}let l=Ht(t,o)-o.r,c=n.atk.k==="melee",f=c?n.atk.range*.55:n.atk.range*.75,d=ys(t.x,t.y,o.x,o.y);if(l>f+.6||!d)this.walk(t,o.x,o.y,a,e);else{let h=Math.atan2(t.y-o.y,t.x-o.x)+s.str*.9,u=l<f*.6&&!c?1:.35;(!c||this.step===ot.FIGHT)&&this.walk(t,t.x+Math.cos(h)*2*u,t.y+Math.sin(h)*2*u,a*(u<1?.55:.9),e)}if(l<n.atk.range&&d&&!this.hidden(o,t)){let h=o.x-t.x,u=o.y-t.y,m=(Te()-.5)*.22,y=Math.hypot(h,u)||1,g=Math.cos(m),_=Math.sin(m),b=(h*g-u*_)/y,x=(h*_+u*g)/y;this.attack(t,b,x);let M=ne(o)||o.hp>n.atk.dmg*this.mult(t)*4,R=v=>v.k==="parry"?l<4.5&&this.t-t.hurt<.6:v.k==="blink"?l<v.r-1:v.k==="reap"?l<v.r-.5&&o.hp<o.mhp*.35:v.k==="portal"?l<2.8:v.k==="rewind"?t.past?.length>8&&t.past[0].hp-t.hp>t.mhp*.22:v.k==="rebirth"?t.hp<t.mhp*.55:v.k==="guard"||v.k==="wall"?t.hp<t.mhp*.6||this.heroes.some(A=>A.team===t.team&&!A.dead&&!A.out&&Ht(A,t)<7&&A.hp<A.mhp*.5):["nova","taunt","whirl","drain","dome"].includes(v.k)?l<v.r-.5:v.k==="dash"?l<v.dist&&t.hp>t.mhp*.35:M;if(ne(o)&&t.cdR<=0&&Te()<.01)return void this.roll(t,-x*s.str,b*s.str);let E=v=>v.range||8,p=v=>Math.min(1,(l+o.r)/E(v));t.cdS<=0&&Te()<.04&&R(n.s)?this.cast(t,1,...n.s.k==="portal"?[-b,-x]:[b*p(n.s),x*p(n.s)]):t.sup>=100&&Te()<.03&&M&&R(n.u)&&this.cast(t,2,b*p(n.u),x*p(n.u))}}plan(t,e,n){let s=this.teams[t.team],r=this.stage>=3&&this.step===ot.FARM&&En(t.cls)<3;if((this.step===ot.PREP||this.step===ot.FARM&&this.atHome(t))&&this.t-(n.buy||0)>2){let x=Ct.map((R,E)=>E).filter(R=>Ct[R].rk>En(t.cls)&&Ct[R].cost<=t.gold),M=Math.max(...x.map(En));if(x.length)return n.buy=this.t,this.become(t,ql(x.filter(R=>En(R)===M))),void(n.t=0)}if((this.step===ot.PREP||this.step===ot.FARM&&this.atHome(t))&&!r&&this.t-(n.buy||0)>2){n.buy=this.t;let x=[0,1,2,3].filter(R=>ua(R,s.up[R])<=t.gold),M=this.hearts[t.team];x.length&&this.buy(t,M.hp<M.mhp*.5&&x.includes(2)?2:ql(x))}if(this.step===ot.FIGHT){let x=null,M=1e9;for(let R of this.units.values())if(this.foe(t,R)&&!(this.hidden(R,t)&&Ht(R,t)>9)){let E=Ht(t,R)+(ne(R)?R.hp/R.mhp*4:3);E<M&&(M=E,x=R)}n.goal=x?{u:x}:null;return}if(!this.playing)return void(n.goal=null);let a=t.hp/t.mhp,o=Yl(t.team),l=this.hearts[t.team];if(n.flee&&a<.85){n.goal={k:"go",x:o.x,y:t.slot*2-1};return}if(n.flee=0,a<.28){n.flee=1,n.goal={k:"go",x:o.x,y:t.slot*2-1};return}let c=null,f=9;for(let x of this.heroes)this.foe(t,x)&&!this.hidden(x,t)&&Ht(t,x)<f&&x.hp/x.mhp<a+.25&&x.lvl<=t.lvl+3&&(f=Ht(t,x),c=x);if(c)return void(n.goal={u:c});let d=null,h=1e9;for(let x of this.units.values())if(x.key&&zt[x.key].army&&x.team!==t.team&&Ht(x,l)<40){let M=Ht(x,t)-(x.key==="cheval"?6:0);M<h&&(h=M,d=x)}if(d&&(t.slot===0||Ht(d,l)<14))return void(n.goal={u:d});let u=this.stage>=5&&[...this.units.values()].find(x=>x.team===t.team&&x.key==="cheval");if(u){let x=this.hearts[1-t.team];return Ht(u,x)>12?void(n.goal={k:"go",x:u.x+(t.team?-2:2),y:u.y+(t.slot?2.5:-2.5)}):void(n.goal={u:x})}if(t.gold>(r?5e3:1800)&&this.left>25)return void(n.goal={k:"go",x:o.x,y:0});let m=this.step===ot.FARM&&[...this.units.values()].find(x=>x.key==="boss");if(m&&a>.5&&(this.left<70||m.hp<m.mhp*.35||this.heroes.some(x=>x!==t&&x.team===t.team&&!x.dead&&Ht(x,m)<9)))return void(n.goal={u:m});let y=null,g=-1e9,_=e.atk.dmg/e.atk.cd*this.mult(t),b=[...this.units.values()].filter(x=>{let M=zt[x.key];return x.team===2&&x.key!=="boss"&&!M.extra&&M.dmg/M.cd*x.hp/_>t.mhp*.8});if(b.some(x=>x.tgt===t||x.tgt?.id===t.id))return void(n.goal={k:"go",x:o.x,y:0});for(let x of this.units.values())if(x.team===2&&x.key!=="boss"){let M=zt[x.key],R=x.hp/_;if(R>24+t.lvl||b.includes(x))continue;let E=(M.extra?15:Hh[M.rk])*(M.rk===qn(this.stage).focus?1.6:1)/(R+Ht(t,x)/4.5+1.2)+(n.goal?.u===x?3:0)-(Math.sign(x.y)!==(t.slot?1:-1)?.8:0)-(x.x*(t.team?-1:1)>8?3:0);E>g&&(g=E,y=x)}n.goal=y?{u:y}:{k:"go",x:o.x*.3,y:t.slot?16:-16}}packHero(t){return[t.cls,t.lvl,t.lvl>=15?100:t.xp/ca(t.lvl)*100|0,Math.ceil(t.hp),t.mhp,Math.round(t.x*50),Math.round(t.y*50),Math.round((this.t-(t.lastFire||-9)<.35?t.fireAng??t.ang:t.ang)*50),t.an,Math.ceil(t.cdS*10),t.sup|0,Vd(t)|(t.human?256:0),Math.ceil(t.dead*10),t.tp,t.k,t.d,t.dmgOut|0,t.goldOut,t.has,t.gold,t.souls||0]}packUnit(t){return[t.id,zt[t.key].i,t.team,Math.round(t.x*20),Math.round(t.y*20),Math.ceil(t.hp),t.mhp,Math.round(t.ang*20),t.an,Vd(t),t.own]}snap(t,e=[],n=null){let s=[];for(let r of this.units.values())if(!ne(r)){let a=this.packUnit(r);if(n){let o=a.join();if(!t&&n.get(r.id)===o)continue;n.set(r.id,o)}s.push(a)}if(n)for(let r of this.gone)n.delete(r[0]);return{t:+this.t.toFixed(3),F:t?1:0,p:[this.stage,this.step,+this.left.toFixed(1),this.winner],g:this.teams.map(r=>[r.wins,...r.up,Math.ceil(r.boss)]),h:this.heroes.map(r=>this.packHero(r)),u:s,x:this.gone.map(r=>r[0]),z:this.zones.map(r=>[r.id,r.look,+r.x.toFixed(1),+r.y.toFixed(1),r.r,r.src.team]),v:e}}static restore(t,e){let n=new i(t);for(let s of[...n.units.keys()])s>5&&n.units.delete(s);n.t=e.t,n.evId=e.lastEv+50,[n.stage,n.step,n.left,n.winner]=e.p,e.g.forEach((s,r)=>{n.teams[r]={wins:s[0],up:s.slice(1,5),boss:s[5]}}),e.heroes.forEach((s,r)=>{let a=n.heroes[r];Object.assign(a,{cls:s.cls,has:s.has,lvl:s.lvl,x:s.x,y:s.y,tp:s.tp,k:s.k,d:s.d,dmgOut:s.dmgOut,gold:s.purse,goldOut:s.gold,souls:s.souls||0,sup:s.sup,cdS:s.cdS,dead:s.dead,out:s.fl&128?1:0,r:Ct[s.cls].r}),a.mhp=n.hpMax(a),a.hp=a.dead||a.out?0:Math.min(a.mhp,Math.max(1,s.hp)),a.xp=s.xp/100*ca(s.lvl)});for(let s of e.units.values()){let r=Xn[s.kind];if(r==="coeur"){let o=n.hearts[s.team];o.hp=s.hp,o.mhp=s.mhp;continue}let a=n.mk(r,s.team,s.x,s.y,{id:s.id,own:s.own,mh:s.mhp/zt[r].hp,md:s.own>=0||zt[r].army?Math.min(s.mhp/zt[r].hp,r==="cheval"?qn(e.p[0]).horse:99):1});a.hp=s.hp,zt[r].keep&&s.own>=0&&(n.heroes[s.own].big=a,a.t0=n.t),n.next=Math.max(n.next,s.id+1e3)}return n.bossCame=n.stage>hi.stage||n.teams.some(s=>s.boss>0)||[...n.units.values()].some(s=>s.key==="boss")||n.stage===hi.stage&&(n.step!==ot.FARM||n.left<ha.FARM-hi.after),n}},F_=["COUNT","FARM","PREP","INTRO","FIGHT","RESULT","","END"],Vd=i=>(i.stun>0?1:0)|(i.slow>0||i.pois>0?2:0)|(i.frog>0?4:0)|(i.guard>0?8:0)|(i.titan>0?16:0)|(i.invul>0?32:0)|(i.hid>0?64:0)|(i.out?128:0)|(i.mv?512:0)|(i.act?1024:0)|(i.whirl>0?2048:0)|(i.rage>0?4096:0)|(i.phx>0?8192:0)|(i.parry>0?16384:0)|(i.blade>0?32768:0);var O_=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],k_=["localhost","127.0.0.1"].includes(location.hostname),Xd=k_&&new URLSearchParams(location.search).get("relay"),qd=new TextEncoder,B_=new TextDecoder,Jl=i=>{let t=qd.encode(i);return[t.length>>8,t.length&255,...t]};function Kl(i,t){let e=[],n=t.length;do{let r=n%128;n=n>>7,n&&(r|=128),e.push(r)}while(n);let s=new Uint8Array(1+e.length+t.length);return s[0]=i,s.set(e,1),s.set(t,1+e.length),s}var Zh=class{constructor(t,e,n,s){Object.assign(this,{url:t,topic:e,onText:n,onState:s,ready:!1,wait:500,closed:!1}),this.open()}open(){if(this.closed)return;this.buf=new Uint8Array(0),this.lastIn=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.retry()}t.binaryType="arraybuffer",t.onopen=()=>t.send(Kl(16,[...Jl("MQTT"),4,2,0,30,...Jl("rd"+Math.random().toString(36).slice(2,14))])),t.onmessage=e=>{this.ws===t&&this.read(new Uint8Array(e.data))},t.onclose=()=>{this.ws===t&&this.retry()},clearInterval(this.beat),this.beat=setInterval(()=>{if(Date.now()-this.lastIn>16e3)return this.kick();this.ready&&t.readyState===1&&t.send(Kl(192,[]))},5e3)}retry(){clearInterval(this.beat),clearTimeout(this.timer),this.ready=!1,this.onState(),!this.closed&&(this.timer=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,8e3))}kick(){let t=this.ws;this.ws=null;try{t?.close()}catch{}this.wait=500,clearTimeout(this.timer),clearInterval(this.beat),this.ready=!1,this.onState(),this.open()}read(t){this.lastIn=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n+2<=e.length;){let s=n+1,r=0,a=1,o;do{if(s>=e.length){this.buf=e.slice(n);return}o=e[s++],r+=(o&127)*a,a*=128}while(o&128&&a<3e8);if(s+r>e.length)break;let l=e[n]>>4,c=e.subarray(s,s+r);if(l===2){if(c[1]!==0){this.ws.close();return}this.ws.send(Kl(130,[0,1,...Jl(this.topic),0]))}else if(l===9)this.ready=!0,this.wait=500,this.onState();else if(l===3){let f=c[0]<<8|c[1];this.onText(B_.decode(c.subarray(2+f)))}n=s+r}this.buf=e.slice(n)}send(t){this.ready&&this.ws?.readyState===1&&this.ws.bufferedAmount<6e4&&this.ws.send(Kl(48,[...Jl(this.topic),...qd.encode(t)]))}close(){this.closed=!0,clearInterval(this.beat),clearTimeout(this.timer);try{this.ws?.close()}catch{}}},jl=class{constructor(t,e,n,s){this.me=e,this.seq=0,this.run=Math.random().toString(36).slice(2,6),this.seen=new Set;let r=o=>{let l;try{l=JSON.parse(o)}catch{return}if(!l||typeof l!="object"||typeof l.f!="string"||l.f===e||l.f.length>20)return;let c=l.f+l.r+l.q;this.seen.has(c)||(this.seen.add(c),this.seen.size>1500&&(this.seen=new Set([...this.seen].slice(-500))),n(l))},a=()=>s(this.connected);this.relays=[],this.relays=(Xd?Xd.split(","):O_).map(o=>new Zh(o,"rdd-mini/v10/"+t,r,a)),this.wake=()=>{document.hidden||this.relays.forEach(o=>{(!o.ready||Date.now()-o.lastIn>7e3)&&o.kick()})},document.addEventListener("visibilitychange",this.wake),addEventListener("online",this.wake)}get connected(){return this.relays.some(t=>t.ready)}send(t){let e=JSON.stringify({...t,f:this.me,r:this.run,q:this.seq++});this.relays.forEach(n=>n.send(e))}close(){document.removeEventListener("visibilitychange",this.wake),removeEventListener("online",this.wake),this.relays.forEach(t=>t.close())}},z_={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]},Ql=class{constructor(t,e,n,s){Object.assign(this,{id:t,host:e,signal:n,onMessage:s,tries:0,last:0,asked:0}),e&&this.offer()}get open(){return this.dc?.readyState==="open"&&performance.now()-this.last<1200}check(){this.host&&!this.ended&&!this.open&&performance.now()-this.asked>(this.tries<4?7e3:2e4)&&this.offer()}fresh(){this.close();let t=this.pc=new RTCPeerConnection(z_);return t.ondatachannel=e=>this.use(e.channel),t}use(t){this.dc=t,t.onopen=()=>{this.last=performance.now(),this.tries=0},t.readyState==="open"&&t.onopen(),t.onmessage=e=>{this.last=performance.now();try{this.onMessage(JSON.parse(e.data))}catch{}}}async full(t){return t.iceGatheringState!=="complete"&&await new Promise(e=>{let n=setTimeout(e,1500);t.onicegatheringstatechange=()=>{t.iceGatheringState==="complete"&&(clearTimeout(n),e())}}),t.localDescription.sdp}async offer(){if(this.asked=performance.now(),this.tries++,!(typeof RTCPeerConnection>"u"))try{let t=this.fresh();this.use(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer());let e=await this.full(t);this.pc===t&&this.signal({k:"o",sdp:e})}catch{}}async got(t){try{if(t.k==="o"&&!this.host){let e=this.fresh();await e.setRemoteDescription({type:"offer",sdp:String(t.sdp)}),await e.setLocalDescription(await e.createAnswer());let n=await this.full(e);this.pc===e&&this.signal({k:"a",sdp:n})}else t.k==="a"&&this.host&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:String(t.sdp)})}catch{}}send(t){if(this.dc?.readyState!=="open"||this.dc.bufferedAmount>6e4)return!1;try{return this.dc.send(t),this.open}catch{return!1}}close(){try{this.dc?.close(),this.pc?.close()}catch{}this.dc=this.pc=null}end(){this.ended=!0,this.close()}};var lr=function(i,t){let s=i,r=_a[t],a=null,o=0,l=null,c=[],f={},d=function(p,v){o=s*4+17,a=(function(A){let S=new Array(A);for(let C=0;C<A;C+=1){S[C]=new Array(A);for(let P=0;P<A;P+=1)S[C][P]=null}return S})(o),h(0,0),h(o-7,0),h(0,o-7),y(),m(),_(p,v),s>=7&&g(p),l==null&&(l=M(s,r,c)),b(l,v)},h=function(p,v){for(let A=-1;A<=7;A+=1)if(!(p+A<=-1||o<=p+A))for(let S=-1;S<=7;S+=1)v+S<=-1||o<=v+S||(0<=A&&A<=6&&(S==0||S==6)||0<=S&&S<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=S&&S<=4?a[p+A][v+S]=!0:a[p+A][v+S]=!1)},u=function(){let p=0,v=0;for(let A=0;A<8;A+=1){d(!0,A);let S=qi.getLostPoint(f);(A==0||p>S)&&(p=S,v=A)}return v},m=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},y=function(){let p=qi.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let A=0;A<p.length;A+=1){let S=p[v],C=p[A];if(a[S][C]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[S+P][C+L]=!0:a[S+P][C+L]=!1}},g=function(p){let v=qi.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let S=!p&&(v>>A&1)==1;a[Math.floor(A/3)][A%3+o-8-3]=S}for(let A=0;A<18;A+=1){let S=!p&&(v>>A&1)==1;a[A%3+o-8-3][Math.floor(A/3)]=S}},_=function(p,v){let A=r<<3|v,S=qi.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let P=!p&&(S>>C&1)==1;C<6?a[C][8]=P:C<8?a[C+1][8]=P:a[o-15+C][8]=P}for(let C=0;C<15;C+=1){let P=!p&&(S>>C&1)==1;C<8?a[8][o-C-1]=P:C<9?a[8][15-C-1+1]=P:a[8][15-C-1]=P}a[o-8][8]=!p},b=function(p,v){let A=-1,S=o-1,C=7,P=0,L=qi.getMaskFunction(v);for(let U=o-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let B=0;B<2;B+=1)if(a[S][U-B]==null){let q=!1;P<p.length&&(q=(p[P]>>>C&1)==1),L(S,U-B)&&(q=!q),a[S][U-B]=q,C-=1,C==-1&&(P+=1,C=7)}if(S+=A,S<0||o<=S){S-=A,A=-A;break}}},x=function(p,v){let A=0,S=0,C=0,P=new Array(v.length),L=new Array(v.length);for(let O=0;O<v.length;O+=1){let Y=v[O].dataCount,W=v[O].totalCount-Y;S=Math.max(S,Y),C=Math.max(C,W),P[O]=new Array(Y);for(let Bt=0;Bt<P[O].length;Bt+=1)P[O][Bt]=255&p.getBuffer()[Bt+A];A+=Y;let Q=qi.getErrorCorrectPolynomial(W),bt=ya(P[O],Q.getLength()-1).mod(Q);L[O]=new Array(Q.getLength()-1);for(let Bt=0;Bt<L[O].length;Bt+=1){let K=Bt+bt.getLength()-L[O].length;L[O][Bt]=K>=0?bt.getAt(K):0}}let U=0;for(let O=0;O<v.length;O+=1)U+=v[O].totalCount;let B=new Array(U),q=0;for(let O=0;O<S;O+=1)for(let Y=0;Y<v.length;Y+=1)O<P[Y].length&&(B[q]=P[Y][O],q+=1);for(let O=0;O<C;O+=1)for(let Y=0;Y<v.length;Y+=1)O<L[Y].length&&(B[q]=L[Y][O],q+=1);return B},M=function(p,v,A){let S=Yd.getRSBlocks(p,v),C=Zd();for(let L=0;L<A.length;L+=1){let U=A[L];C.put(U.getMode(),4),C.put(U.getLength(),qi.getLengthInBits(U.getMode(),p)),U.write(C)}let P=0;for(let L=0;L<S.length;L+=1)P+=S[L].dataCount;if(C.getLengthInBits()>P*8)throw"code length overflow. ("+C.getLengthInBits()+">"+P*8+")";for(C.getLengthInBits()+4<=P*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=P*8||(C.put(236,8),C.getLengthInBits()>=P*8));)C.put(17,8);return x(C,S)};f.addData=function(p,v){v=v||"Byte";let A=null;switch(v){case"Numeric":A=H_(p);break;case"Alphanumeric":A=G_(p);break;case"Byte":A=V_(p);break;case"Kanji":A=W_(p);break;default:throw"mode:"+v}c.push(A),l=null},f.isDark=function(p,v){if(p<0||o<=p||v<0||o<=v)throw p+","+v;return a[p][v]},f.getModuleCount=function(){return o},f.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=Yd.getRSBlocks(p,r),A=Zd();for(let C=0;C<c.length;C++){let P=c[C];A.put(P.getMode(),4),A.put(P.getLength(),qi.getLengthInBits(P.getMode(),p)),P.write(A)}let S=0;for(let C=0;C<v.length;C++)S+=v[C].dataCount;if(A.getLengthInBits()<=S*8)break}s=p}d(!1,u())},f.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+v+"px;",A+='">',A+="<tbody>";for(let S=0;S<f.getModuleCount();S+=1){A+="<tr>";for(let C=0;C<f.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+p+"px;",A+=" height: "+p+"px;",A+=" background-color: ",A+=f.isDark(S,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},f.createSvgTag=function(p,v,A,S){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,v=C.margin,A=C.alt,S=C.title),p=p||2,v=typeof v>"u"?p*4:v,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let P=f.getModuleCount()*p+v*2,L,U,B,q,O="",Y;for(Y="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=C.scalable?"":' width="'+P+'px" height="'+P+'px"',O+=' viewBox="0 0 '+P+" "+P+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=S.text||A.text?' role="img" aria-labelledby="'+R([S.id,A.id].join(" ").trim())+'"':"",O+=">",O+=S.text?'<title id="'+R(S.id)+'">'+R(S.text)+"</title>":"",O+=A.text?'<description id="'+R(A.id)+'">'+R(A.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',B=0;B<f.getModuleCount();B+=1)for(q=B*p+v,L=0;L<f.getModuleCount();L+=1)f.isDark(B,L)&&(U=L*p+v,O+="M"+U+","+q+Y);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},f.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let A=f.getModuleCount()*p+v*2,S=v,C=A-v;return Z_(A,A,function(P,L){if(S<=P&&P<C&&S<=L&&L<C){let U=Math.floor((P-S)/p),B=Math.floor((L-S)/p);return f.isDark(B,U)?0:1}else return 1})},f.createImgTag=function(p,v,A){p=p||2,v=typeof v>"u"?p*4:v;let S=f.getModuleCount()*p+v*2,C="";return C+="<img",C+=' src="',C+=f.createDataURL(p,v),C+='"',C+=' width="',C+=S,C+='"',C+=' height="',C+=S,C+='"',A&&(C+=' alt="',C+=R(A),C+='"'),C+="/>",C};let R=function(p){let v="";for(let A=0;A<p.length;A+=1){let S=p.charAt(A);switch(S){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=S;break}}return v},E=function(p){p=typeof p>"u"?2:p;let A=f.getModuleCount()*1+p*2,S=p,C=A-p,P,L,U,B,q,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},W="";for(P=0;P<A;P+=2){for(U=Math.floor((P-S)/1),B=Math.floor((P+1-S)/1),L=0;L<A;L+=1)q="\u2588",S<=L&&L<C&&S<=P&&P<C&&f.isDark(U,Math.floor((L-S)/1))&&(q=" "),S<=L&&L<C&&S<=P+1&&P+1<C&&f.isDark(B,Math.floor((L-S)/1))?q+=" ":q+="\u2588",W+=p<1&&P+1>=C?Y[q]:O[q];W+=`
`}return A%2&&p>0?W.substring(0,W.length-A-1)+Array(A+1).join("\u2580"):W.substring(0,W.length-1)};return f.createASCII=function(p,v){if(p=p||1,p<2)return E(v);p-=1,v=typeof v>"u"?p*2:v;let A=f.getModuleCount()*p+v*2,S=v,C=A-v,P,L,U,B,q=Array(p+1).join("\u2588\u2588"),O=Array(p+1).join("  "),Y="",W="";for(P=0;P<A;P+=1){for(U=Math.floor((P-S)/p),W="",L=0;L<A;L+=1)B=1,S<=L&&L<C&&S<=P&&P<C&&f.isDark(U,Math.floor((L-S)/p))&&(B=0),W+=B?q:O;for(U=0;U<p;U+=1)Y+=W+`
`}return Y.substring(0,Y.length-1)},f.renderTo2dContext=function(p,v){v=v||2;let A=f.getModuleCount();for(let S=0;S<A;S++)for(let C=0;C<A;C++)p.fillStyle=f.isDark(S,C)?"black":"white",p.fillRect(C*v,S*v,v,v)},f};lr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};lr.createStringToBytes=function(i,t){let e=(function(){let s=q_(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),f=r(),d=r(),h=String.fromCharCode(l<<8|c),u=f<<8|d;o[h]=u,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var $e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},_a={L:1,M:0,Q:3,H:2},Xi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},qi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Xi.PATTERN000:return function(o,l){return(o+l)%2==0};case Xi.PATTERN001:return function(o,l){return o%2==0};case Xi.PATTERN010:return function(o,l){return l%3==0};case Xi.PATTERN011:return function(o,l){return(o+l)%3==0};case Xi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Xi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Xi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Xi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=ya([1],0);for(let l=0;l<a;l+=1)o=o.multiply(ya([1,Yi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case $e.MODE_NUMBER:return 10;case $e.MODE_ALPHA_NUM:return 9;case $e.MODE_8BIT_BYTE:return 8;case $e.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case $e.MODE_NUMBER:return 12;case $e.MODE_ALPHA_NUM:return 11;case $e.MODE_8BIT_BYTE:return 16;case $e.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case $e.MODE_NUMBER:return 14;case $e.MODE_ALPHA_NUM:return 13;case $e.MODE_8BIT_BYTE:return 16;case $e.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let h=0;h<o;h+=1){let u=0,m=a.isDark(d,h);for(let y=-1;y<=1;y+=1)if(!(d+y<0||o<=d+y))for(let g=-1;g<=1;g+=1)h+g<0||o<=h+g||y==0&&g==0||m==a.isDark(d+y,h+g)&&(u+=1);u>5&&(l+=3+u-5)}for(let d=0;d<o-1;d+=1)for(let h=0;h<o-1;h+=1){let u=0;a.isDark(d,h)&&(u+=1),a.isDark(d+1,h)&&(u+=1),a.isDark(d,h+1)&&(u+=1),a.isDark(d+1,h+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let h=0;h<o-6;h+=1)a.isDark(d,h)&&!a.isDark(d,h+1)&&a.isDark(d,h+2)&&a.isDark(d,h+3)&&a.isDark(d,h+4)&&!a.isDark(d,h+5)&&a.isDark(d,h+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let h=0;h<o-6;h+=1)a.isDark(h,d)&&!a.isDark(h+1,d)&&a.isDark(h+2,d)&&a.isDark(h+3,d)&&a.isDark(h+4,d)&&!a.isDark(h+5,d)&&a.isDark(h+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let h=0;h<o;h+=1)a.isDark(h,d)&&(c+=1);let f=Math.abs(100*c/o/o-50)/5;return l+=f*10,l},s})(),Yi=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),ya=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Yi.gexp(Yi.glog(n.getAt(a))+Yi.glog(s.getAt(o)));return ya(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Yi.glog(n.getAt(0))-Yi.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Yi.gexp(Yi.glog(s.getAt(o))+r);return ya(a,0).mod(s)},n},Yd=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case _a.L:return i[(s-1)*4+0];case _a.M:return i[(s-1)*4+1];case _a.Q:return i[(s-1)*4+2];case _a.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let f=a[c*3+0],d=a[c*3+1],h=a[c*3+2];for(let u=0;u<f;u+=1)l.push(t(d,h))}return l},e})(),Zd=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},H_=function(i){let t=$e.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},G_=function(i){let t=$e.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},V_=function(i){let t=$e.MODE_8BIT_BYTE,e=i,n=lr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},W_=function(i){let t=$e.MODE_KANJI,e=i,n=lr.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},$d=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},X_=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},q_=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Y_=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,f,d){s[f*e+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let f=2,d=o(f);c.writeByte(f);let h=0;for(;d.length-h>255;)c.writeByte(255),c.writeBytes(d,h,255),h+=255;c.writeByte(d.length-h),c.writeBytes(d,h,d.length-h),c.writeByte(0),c.writeString(";")};let a=function(c){let f=c,d=0,h=0,u={};return u.write=function(m,y){if(m>>>y)throw"length over";for(;d+y>=8;)f.writeByte(255&(m<<d|h)),y-=8-d,m>>>=8-d,h=0,d=0;h=m<<d|h,d=d+y},u.flush=function(){d>0&&f.writeByte(h)},u},o=function(c){let f=1<<c,d=(1<<c)+1,h=c+1,u=l();for(let b=0;b<f;b+=1)u.add(String.fromCharCode(b));u.add(String.fromCharCode(f)),u.add(String.fromCharCode(d));let m=$d(),y=a(m);y.write(f,h);let g=0,_=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let b=String.fromCharCode(s[g]);g+=1,u.contains(_+b)?_=_+b:(y.write(u.indexOf(_),h),u.size()<4095&&(u.size()==1<<h&&(h+=1),u.add(_+b)),_=b)}return y.write(u.indexOf(_),h),y.write(d,h),y.flush(),m.toByteArray()},l=function(){let c={},f=0,d={};return d.add=function(h){if(d.contains(h))throw"dup key:"+h;c[h]=f,f+=1},d.size=function(){return f},d.indexOf=function(h){return c[h]},d.contains=function(h){return typeof c[h]<"u"},d};return r},Z_=function(i,t,e){let n=Y_(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=$d();n.write(s);let r=X_(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Jd=lr,zb=lr.stringToBytes;var va={feather:'<path d="M22 2c-9 0-16 5-17 13l-3 7 3-1 2-4c8 0 14-6 15-15zM8 15l8-8-6 9z"/>',wing:'<path d="M2 3c9-1 17 3 20 10-2-1-4-1-5 0 1 1 2 3 2 5-2-1-4-1-5 0 0 1 0 2-1 4C7 20 2 12 2 3z"/>',phoenix:'<path d="M12 1l2.500 5C18 5 21 3 23 1c0 8-3 12-7 13l3 8-7-5-7 5 3-8C4 13 1 9 1 1c2 2 5 4 8.500 5z"/>',clock:'<path fill-rule="evenodd" d="M12 1a11 11 0 100 22 11 11 0 000-22zm-1.500 5h3v5.500l4 2.500-1.500 2.500-5.500-3.500z"/>',rewind:'<path d="M12 4v16L1 12zM23 4v16l-11-8z"/>',hourglass:'<path d="M4 1h16v3h-2c0 4-2 6-4 8 2 2 4 4 4 8h2v3H4v-3h2c0-4 2-6 4-8-2-2-4-4-4-8H4z"/>',axe:'<path d="M4 22l-2-2L13 9l-3-3c3-4 8-5 12-4 1 4 0 9-4 12l-3-3z"/>',spin:'<path d="M12 2a10 10 0 019.500 7l-3 1A7 7 0 0012 5V9L6 4.500 12 0zM12 22a10 10 0 01-9.500-7l3-1A7 7 0 0012 19v-4l6 4.500L12 24z"/>',bomb:'<path d="M10 8a7.500 7.500 0 107 7c0-2-.7-3.500-1.700-4.700l2-2 1.200 1.200 3-3-4-4-3 3 1 1-2 2A7.500 7.500 0 0010 8z"/>',turret:'<path d="M2 7h11V4h4v3a5 5 0 013 9l3 6h-4l-3-5h-4l-3 5H5l3-6a5 5 0 01-1-5H2z"/>',claw:'<path d="M3 2c3 6 3 12 1 20C9 16 9 8 3 2zM10 2c3 6 3 12 1 20 5-6 5-14-1-20zM17 2c3 6 3 12 1 20 5-6 5-14-1-20z"/>',drop:'<path d="M12 1c4 6 7 10 7 14a7 7 0 01-14 0c0-4 3-8 7-14z"/>',katana:'<path d="M22 1C20 9 14 15 8 18l-2-2C10 11 16 5 22 1zM3 13l8 8-1.500 1.500L7 20l-4 3-2-2 3-4-2.500-2.500z"/>',slashes:'<path d="M23 1L8 11l3 2L1 23l15-10-3-2z"/><path d="M3 2l7 5-1 1zM21 22l-7-5 1-1z"/>',scythe:'<path d="M5 23l-2-1L14 5C9 3 5 4 1 8 3 2 10-1 17 2l2-1 2 1-1 3c2 2 3 4 3 7-2-3-4-4-6-4z"/>',hook:'<path d="M10 1h4v9h-4zM10 12h4v3.500a3 3 0 105-1l-2 1 1-6 5 3-1.500 1a7 7 0 11-11.500 4z"/>',portal:'<path fill-rule="evenodd" d="M12 1c5 0 8 5 8 11s-3 11-8 11-8-5-8-11S7 1 12 1zm0 5c-2.500 0-4 3-4 6s1.500 6 4 6 4-3 4-6-1.500-6-4-6z"/>',hole:'<path d="M12 8a4 4 0 110 8 4 4 0 010-8zM12 1c7 0 11 5 11 10-2-4-6-6-10-6zM12 23C5 23 1 18 1 13c2 4 6 6 10 6zM1 11C1 5 5 1 9 1 6 4 5 7 5 11zM23 13c0 6-4 10-8 10 3-3 4-6 4-10z"/>',orb:'<circle cx="12" cy="12" r="8"/>',roll:'<path d="M12 3a9 9 0 11-8.500 6l3 1A6 6 0 1012 6v3.500L5.500 5 12 .5z"/>',sword:'<path d="M20 2l2 2-10 11 2 2-2 2-2.500-2.500L5 21l-2-2 4.500-4.500L5 12l2-2 2 2z"/>',bow:'<path d="M4 20L20 4M20 4h-6M20 4v6M5 6c6 0 13 7 13 13l-3-1C14 13 11 10 6 9z"/>',bolt:'<path d="M14 1L4 14h6l-2 9 12-14h-7z"/>',fire:'<path d="M12 1c1 5 7 7 7 14a7 7 0 01-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-10z"/>',shield:'<path d="M12 1l9 3v8c0 6-4 9-9 11-5-2-9-5-9-11V4z"/>',dash:'<path d="M2 6h9v-4l11 10-11 10v-4H2l5-6z"/>',snow:'<path d="M10.500 1h3v7l6-3.500 1.500 2.600L15 10.700v2.600l6 3.600-1.500 2.600-6-3.500v7h-3v-7l-6 3.500L3 16.900l6-3.600v-2.600L3 7.100l1.500-2.600 6 3.500z"/>',skull:'<path d="M12 2c6 0 9 4 9 9 0 3-1 5-3 6v4H6v-4c-2-1-3-3-3-6 0-5 3-9 9-9zM8 9.500a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z"/>',eye:'<path d="M1 12c4-7 18-7 22 0-4 7-18 7-22 0zm11-3.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z"/>',plus:'<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>',sun:'<circle cx="12" cy="12" r="5.500"/><path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 4.500L4.500 3l3 3L6 7.500zM16.500 18l1.500-1.500 3 3-1.500 1.500zM19.500 3L21 4.500l-3 3L16.500 6zM6 16.500L7.500 18l-3 3L3 19.500z"/>',fist:'<path d="M4 9l2-4h12l3 5v6l-4 5H8l-4-4z"/>',star:'<path d="M12 1l3.300 7.200 7.700.9-5.700 5.300 1.500 7.800L12 18.300 5.200 22.200l1.500-7.800L1 9.100l7.700-.9z"/>',dragon:'<path d="M2 14c2-8 8-11 14-10l5-3-1 6 2 4-6 1-3 4 4 5H7c3-2 3-4 1-6z"/>',rain:'<path d="M5 1l3 10H2zM12 5l3 10H9zM19 1l3 10h-6zM5 14l2 8H3zM19 14l2 8h-4z"/>',armor:'<path d="M7 2l5 3 5-3 5 4-3 5v10H5V11L2 6z"/>',castle:'<path d="M2 3h4v3h3V3h6v3h3V3h4v19h-7v-6H9v6H2z"/>',horse:'<path d="M7 22c0-6 2-8 4-9l-6 2-3-4 8-8 1-2 3 3c5 2 7 8 6 18z"/>'},$h=[["sword","dash","shield"],["fire","fire","snow"],["bow","bow","rain"],["skull","skull","skull"],["sword","dash","eye"],["sword","fist","shield"],["fist","fist","star"],["bolt","bolt","fire"],["fire","dash","dragon"],["axe","spin","fist"],["bomb","turret","rain"],["claw","dash","drop"],["sword","castle","sun"],["feather","wing","phoenix"],["clock","rewind","hourglass"],["katana","shield","slashes"],["scythe","hook","skull"],["orb","portal","hole"]];var it=i=>document.getElementById(i),Yt=()=>performance.now()/1e3,nu=i=>Array.from({length:i},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),sp={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},xs={get(i){try{return sessionStorage.getItem(i)}catch{return null}},set(i,t){try{sessionStorage.setItem(i,t)}catch{}}},nc=i=>String(i??"").replace(/[<>&"]/g,"").trim().slice(0,12)||"Joueur",rp=["Chatounette","Baby Jo","Testo","JawLine","Giga Chad","Poire"],Xt={id:xs.get("rddId")||nu(8),name:nc(sp.get("rddName")||"Joueur "+(Math.random()*90+10|0)),j:null,want:null};xs.set("rddId",Xt.id);var He,$i=[],de=null,ap="",Fe=new Map,V=null;var di,$_=()=>{try{di||(di=new(window.AudioContext||window.webkitAudioContext)),di.state!=="running"&&di.resume()}catch{}},Kd={};function xn(i,t,e="square",n=.05,s=i,r=e+i){if(!di||di.state!=="running")return;let a=di.currentTime;if(a-(Kd[r]||0)<.06)return;Kd[r]=a;let o=di.createOscillator(),l=di.createGain();o.type=e,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(30,s),a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(8e-4,a+t),o.connect(l).connect(di.destination),o.start(),o.stop(a+t)}var Zi=(i,t=.11)=>i.forEach((e,n)=>setTimeout(()=>xn(e,.22,"triangle",.12,e,"t"+n),n*t*1e3));addEventListener("pointerdown",$_,!0);var jd=Ct.find(i=>i.u.k==="hole").u.pull,jh=class{constructor(t,e){Object.assign(this,{id:e.id,seats:t,host:e.host,ep:e.ep||1,hostId:e.hostId,solo:!!e.solo,view:new ma,sim:null,acc:0,ch:[{per:.05,keep:.18},{per:.1,keep:.36}],log:[],links:new Map,casts:[],castId:Date.now()%1e6*100,inT:0,heard:Yt(),over:!1}),this.me=t.findIndex(n=>n.pid===Xt.id),this.my={x:0,y:0,tp:-1,dash:null,ang:0},this.host&&(this.sim=new xa(t),this.view.auto=!1),this.connect()}connect(){if(!this.solo){for(let t of this.links.values())t.end();if(this.links.clear(),this.host)for(let t of this.seats)t.human&&t.pid!==Xt.id&&this.link(t.pid);this.host||this.link(this.hostId)}}link(t){this.links.has(t)||this.links.set(t,new Ql(t,this.host,e=>de?.send({t:"rtc",to:t,g:this.id,...e}),e=>this.got(e,t)))}got(t,e){if(t.g===this.id&&(t.t==="s"&&!this.host&&e===this.hostId&&t.ep===this.ep&&(this.heard=Yt(),this.view.apply(t.s,Yt())),t.t==="i"&&this.host)){let n=this.seats.findIndex(r=>r.pid===e),s=this.sim.heroes[n];s&&t.n>(s.inN||0)&&(s.inN=t.n,this.input(s,t.i,t.c),s.loc=0)}}input(t,e,n){if(!Array.isArray(e)||e.some(u=>typeof u!="number"||!isFinite(u)))return;t.seen=this.sim.t,t.at=this.sim.t+this.acc+Math.min(.1,Yt()-(this.tickT||Yt()));let[s,r,a,o,l,c,f,d,h]=e;if(t.lag=h?Math.max(0,Math.min(.25,this.sim.t-h)):0,t.inp={x:s/50,y:r/50,tp:a,mx:o,my:l,fire:c,ax:f,ay:d},Array.isArray(n))for(let u of n.slice(0,8))Array.isArray(u)&&!t.casts.has(u[0])&&(t.casts.add(u[0]),t.casts.size>60&&(t.casts=new Set([...t.casts].slice(-30))),u[1]===1||u[1]===2?this.soon(t,()=>this.sim.playing&&this.sim.cast(t,u[1],+u[2]||0,+u[3]||0)):u[1]===3?this.sim.buy(t,u[2]|0):u[1]===4?this.sim.become(t,u[2]|0):u[1]===5&&this.soon(t,()=>this.sim.roll(t,+u[2]||0,+u[3]||0)))}soon(t,e){e()||(t.pend={f:e,t:this.sim.t+.3})}order(...t){let e=[this.castId++,...t];this.casts.push({c:e,t:Yt()}),this.inT=0,this.host&&this.input(this.sim.heroes[this.me],this.packIn(),[e])}packIn(){let t=this.my,e=gt,n=this.view,s=n.heroes[this.me],r=e.ax,a=e.ay;if(!r&&!a&&s&&tc()){let o=Ct[s.cls].atk,l=this.auto(o.range).a;r=Math.cos(l),a=Math.sin(l)}return[Math.round(t.x*50),Math.round(t.y*50),t.tp,+e.mx.toFixed(2),+e.my.toFixed(2),tc()?1:0,+r.toFixed(3),+a.toFixed(3),this.host||n.off===null?0:+(Yt()+n.off-n.delay).toFixed(3)]}tick(t){let e=Yt();if(this.tickT=e,this.host){let n=this.sim,s=n.heroes[this.me];for(this.acc=Math.min(this.acc+t,.2);this.acc>=1/30;){this.acc-=1/30,this.my.tp>=0&&(this.input(s,this.packIn(),null),s.loc=1),n.tick(1/30);let r=n.evs;if(n.evs=[],!this.solo)for(let a of r)this.log.push([e,a]);this.view.apply(n.snap(!0,r),e)}this.view.off=n.t+this.acc-e,this.view.delay=1/30,this.solo||this.broadcast(e)}else{this.casts=this.casts.filter(o=>e-o.t<.8);let n=this.links.get(this.hostId),s=n?.open;if(e-this.inT>(s?.05:.085)){this.inT=e;let o={t:"i",g:this.id,n:this.inN=Math.max((this.inN||0)+1,Date.now()%1e9),i:this.packIn(),c:this.casts.map(l=>l.c)};n?.send(JSON.stringify(o))||de?.send(o)}let r=Fe.get(this.hostId),a=e-this.heard;this.view.t>0&&(a>12||a>3.5&&!(r&&e-r.seen<2.5))&&this.takeOver(e)}this.view.update(e),this.move(t),this.host||this.strike(t)}broadcast(t){let e=this.sim;for(;this.log.length&&t-this.log[0][0]>.4;)this.log.shift();let n=[[],[]];for(let s of this.seats)if(s.human&&s.pid!==Xt.id&&Fe.has(s.pid)){let r=this.links.get(s.pid);r?.check(),n[r?.open?0:1].push(r)}this.ch.forEach((s,r)=>{if(!n[r].length)return void(s.fullT=0);if(t-(s.t||0)<s.per)return;s.t=t-(s.t||0)<s.per*2?s.t+s.per:t;let a=t-(s.fullT||0)>1;a&&(s.fullT=t);let o={t:"s",g:this.id,ep:this.ep,s:e.snap(a,this.log.filter(c=>t-c[0]<s.keep).map(c=>c[1]),s.sent||(s.sent=new Map))};r&&de?.send(o);let l=JSON.stringify(o);for(let c of n[r])c?.send(l)})}strike(t){let e=this.my,n=this.view.heroes[this.me];if(!n)return;e.cdA=Math.max(0,(e.cdA||0)-t);let s=this.view.step;if(!tc()||e.stop||e.dash||e.cdA>0||n.fl&2048||!(s===ot.FARM||s===ot.FIGHT))return;let r=Ct[n.cls],a=r.atk,o=gt.ax||gt.ay?{a:Math.atan2(gt.ay,gt.ax)}:this.auto(a.range),l=o.a;this.lunge(a,o),e.cdA=Math.ceil(a.cd*(n.fl&4096?.75:1)*30)/30+.01,this.pose(n,l),n.r0=r.r,a.k==="melee"?(He.mineHit(n,a,l,n.fl&16),xn(220,.1,"triangle",.1,90)):(He.mineShot(n,a,l),xn(520+a.look*30,.09,"square",.022,260,"shot"))}lunge(t,e){let n=e.u&&t.k==="melee"?e.gap-t.range*.8:0;n>0&&gt.mx*Math.cos(e.a)+gt.my*Math.sin(e.a)>-.2&&(this.my.step={a:e.a,v:Math.min(1,n)/.12,t:.12})}pose(t,e){let n=this.my;n.shotN=(n.shotN||0)+1,t.anL=n.shotN%100,n.fireA=n.ang=e,n.fire=Yt()+.35,t.ang=e}takeOver(t){if([Xt,...Fe.values()].filter(s=>s.id!==this.hostId&&this.seats.some(r=>r.pid===s.id)&&(s===Xt||t-s.seen<3.2)).sort((s,r)=>s.j-r.j)[0]!==Xt||!de?.connected)return;let n=this.seats.find(s=>s.pid===this.hostId);n&&(n.away=!0),this.host=!0,this.ep++,this.hostId=Xt.id,this.sim=xa.restore(this.seats,this.view),this.view.auto=!1;for(let s of this.view.heroes)s.anL=void 0;this.log=[],this.connect(),Ei(),Ma("Tu h\xE9berges maintenant la partie")}adopt(t,e){if(t.ep<this.ep||t.ep===this.ep&&e>this.hostId)return;let n=e!==this.hostId||t.ep!==this.ep;if(this.ep=t.ep,this.hostId=e,this.seats=t.s,this.me=t.s.findIndex(s=>s.pid===Xt.id),n){this.heard=Yt(),this.host=!1,this.sim=null;let s=new ma;s.lastEv=this.view.lastEv,this.view=s,this.my.tp=-1,this.connect()}}move(t){let e=this.view.heroes[this.me],n=this.my;if(!e)return;let s=Ct[e.cls],r=this.view.step;r===ot.INTRO&&(n.cdR=n.cdA=0,n.lock={},n.want=null),e.tp!==n.tp&&(n.tp=e.tp,n.x=e.tx,n.y=e.ty,n.dash=null,n.ang=e.ang);let a=!(e.dead>0||e.fl&1||e.fl&128||e.fl&32768)&&r!==ot.INTRO&&r!==ot.RESULT&&r!==ot.END;if(e.air=0,n.stop=!a,n.cdR=Math.max(0,(n.cdR||0)-t),n.dash){let l=n.dash;l.t-=t;for(let c=0;c<3;c++)n.x+=Math.cos(l.a)*l.v*t/3,n.y+=Math.sin(l.a)*l.v*t/3,l.jump||je(n,.5);if(l.jump&&(e.air=Math.sin(Math.max(0,1-l.t/l.T)*Math.PI)*2.6),l.t<=0){n.dash=null;for(let c=0;c<6&&(c===0||$n(bn(n.x,n.y)));c++)je(n,.55)}}else if(a&&(gt.mx||gt.my)){let l=s.spd*(e.fl&2?.6:1)*(e.fl&4096?1.25:1)*t;n.x+=gt.mx*l,n.y+=gt.my*l,je(n,.5),n.ang=Math.atan2(gt.my,gt.mx)}if(n.step){let l=n.step,c=Math.min(t,l.t);a&&!n.dash&&(n.x+=Math.cos(l.a)*l.v*c,n.y+=Math.sin(l.a)*l.v*c,je(n,.5)),((l.t-=t)<=0||!a)&&(n.step=null)}for(let l of this.view.zones)if(l[1]===10&&l[5]!==this.seats[this.me].team&&a&&!n.dash&&!(e.fl&32)){let c=l[2]-n.x,f=l[3]-n.y,d=Math.hypot(c,f);d<l[4]&&d>.4&&(n.x+=c/d*jd*t,n.y+=f/d*jd*t,je(n,.5))}if(r===ot.PREP||r===ot.COUNT){let l=this.seats[this.me].team?Dn-5:5-Dn;n.x=Math.max(l-7,Math.min(l+7,n.x)),n.y=Math.max(-7,Math.min(7,n.y))}e.moving=a&&!!(gt.mx||gt.my||n.dash),e.x=n.x,e.y=n.y,this.host?(e.pan!==e.an&&(e.pan=e.an,n.fire=Yt()+.35,tc()&&!gt.ax&&!gt.ay&&this.lunge(s.atk,this.auto(s.atk.range)),n.ang=this.sim.heroes[this.me].ang),n.fire>Yt()||(e.ang=n.ang)):n.fire>Yt()?e.ang=n.fireA:e.ang=n.ang,n.lock?.[1]>Yt()&&(e.cdS=Math.max(e.cdS,s.s.cd-.8)),n.lock?.[2]>Yt()&&(e.sup=Math.min(e.sup,20));let o=n.want;o&&(n.want=null,Yt()<o.t&&o.f(o.t))}giant(){for(let t of this.view.units.values())if(t.own===this.me&&t.hp>0&&zt[t.key].keep)return t}cast(t,e,n,s=Yt()+.3){var f,d;let r=this.view.heroes[this.me];if(!r)return;if(t===2&&Ct[r.cls].u.k==="giant"&&this.giant()){let h=(f=this.my).lock||(f.lock={});return this.my.stop||this.my.dash||h[2]>Yt()||!(this.view.step===ot.FARM||this.view.step===ot.FIGHT)?void 0:(h[2]=Yt()+.8,this.order(2,0,0),xn(180,.4,"sawtooth",.07,60))}let a=t===1?Ct[r.cls].s:Ct[r.cls].u,o=(d=this.my).lock||(d.lock={});if(Yt()<s&&!this.my.stop&&!(o[t]>Yt())&&(t===1?r.cdS<.3:r.sup>=100)&&(this.my.dash||t===1&&r.cdS>0))return void(this.my.want={t:s,f:h=>this.cast(t,e,n,h)});if(this.my.stop||o[t]>Yt()||this.my.dash||(t===1?r.cdS>0:r.sup<100)||!(this.view.step===ot.FARM||this.view.step===ot.FIGHT))return xn(140,.1,"sine",.06);if(!e&&!n){let h=a.range||a.dist||8,u=this.auto(h);e=Math.cos(u.a)*u.d/h,n=Math.sin(u.a)*u.d/h}let l=Math.atan2(n,e),c=this.my;if(c.ang=l,a.k==="dash"&&(c.dash={a:l,v:22,t:a.dist/22}),a.k==="jump"){let h=Math.min(1,Math.hypot(e,n))*a.range;c.dash={a:l,v:h/.5,t:.5,T:.5,jump:1}}t===1?r.cdS=a.cd:r.sup=0,o[t]=Yt()+.8,this.host||(this.pose(r,l),a.k==="shot"&&(r.r0=Ct[r.cls].r,He.mineShot(r,a,l))),this.order(t,+e.toFixed(3),+n.toFixed(3)),xn(t===1?420:260,.3,"sawtooth",.06,t===1?900:1200)}roll(t=Yt()+.3){let e=this.view.heroes[this.me],n=this.my,s=this.view.step;if(e&&!n.stop&&Yt()<t&&(n.dash||n.cdR>0)&&n.cdR<.3)return void(n.want={t,f:a=>this.roll(a)});if(!e||n.stop||n.dash||n.cdR>0||s===ot.INTRO||s===ot.RESULT||s===ot.END)return;let r=gt.mx||gt.my?Math.atan2(gt.my,gt.mx):n.ang;n.ang=r,n.fire=0,n.cdR=Tn.cd,n.dash={a:r,v:Tn.v,t:Tn.t},He.roll(e),this.order(5,+Math.cos(r).toFixed(3),+Math.sin(r).toFixed(3)),xn(300,.18,"triangle",.07,620)}auto(t){let e=this.my,n=this.seats[this.me].team,s=this.view,r=[],a=(o,l,c)=>r.push({x:o.x,y:o.y,r:l,hero:c});s.heroes.forEach((o,l)=>{this.seats[l].team!==n&&o.vis&&a(o,Ct[o.cls].r,!0)});for(let o of s.units.values())o.team!==n&&o.hp>0&&!(s.step===ot.FIGHT&&o.own<0)&&a(o,zt[o.key].r);return Ea(e.x,e.y,r,t)||{a:e.ang,d:t*.7}}end(){for(let t of this.links.values())t.end()}},gt={mx:0,my:0,fire:!1,tap:0,ax:0,ay:0,aim:null},ic=new Set,tc=()=>gt.fire||Yt()<gt.tap,Qh=i=>{try{navigator.vibrate?.(i)}catch{}};function J_(){let i=it("stickZone"),t=it("stick"),e=t.firstElementChild,n=null,s,r,a,o=()=>{t.style.left=t.style.top="",t.style.bottom="",e.style.transform=""};i.onpointerdown=c=>{n===null&&(n=c.pointerId,i.setPointerCapture(n),a=t.offsetWidth/2,s=Math.max(a*.9,c.clientX),r=Math.min(innerHeight-a*.7,c.clientY),t.style.left=s-a+"px",t.style.top=r-a+"px",t.style.bottom="auto")},i.onpointermove=c=>{if(c.pointerId!==n)return;let f=c.clientX-s,d=c.clientY-r,h=Math.hypot(f,d),u=a*.75;h>u&&(f*=u/h,d*=u/h,h>u*1.6&&(s+=(c.clientX-s)*(1-u*1.6/h),r+=(c.clientY-r)*(1-u*1.6/h),t.style.left=s-a+"px",t.style.top=r-a+"px")),e.style.transform=`translate(${f}px,${d}px)`;let m=Math.min(1,h/u);if(m<.18)gt.mx=gt.my=0;else{let y=Math.min(1,m*1.25);gt.mx=f/(h>u?u:h)*y,gt.my=d/(h>u?u:h)*y}};let l=c=>{c.pointerId===n&&(n=null,gt.mx=gt.my=0,o())};i.onpointerup=i.onpointercancel=i.onlostpointercapture=l}function iu(i,t){let e=null,n,s,r=0,a=()=>innerHeight*.2;i.onpointerdown=o=>{e===null&&(e=o.pointerId,i.setPointerCapture(e),n=o.clientX,s=o.clientY,t?gt.aim={slot:t,x:0,y:0}:(gt.fire=!0,gt.tap=0,r=Yt(),gt.ax=gt.ay=0,V&&(V.inT=0)),o.preventDefault())},i.onpointermove=o=>{var d;if(o.pointerId!==e)return;let l=(o.clientX-n)/a(),c=(o.clientY-s)/a(),f=Math.hypot(l,c);f>1&&(l/=f,c/=f),f<.22&&(l=c=0),t?gt.aim&&(gt.aim.x=l,gt.aim.y=c,(d=gt.aim).moved||(d.moved=f>.3)):(gt.ax=l,gt.ay=c)},i.onpointerup=o=>{if(o.pointerId===e){if(e=null,t){let l=gt.aim;gt.aim=null,l&&!(l.moved&&!l.x&&!l.y)&&V?.cast(t,l.x,l.y)}else if(gt.fire=!1,Yt()-r<.2){let l=V?.host?V.sim.heroes[V.me].cdA:V?.my.cdA||0;gt.tap=r+.24+(l<.4?l:0)}}},i.onpointercancel=()=>{e=null,t?gt.aim=null:gt.fire=!1}}J_();iu(it("bA"),0);iu(it("bS"),1);iu(it("bU"),2);it("bR").querySelector("svg").innerHTML=va.roll;it("bR").onpointerdown=i=>{V?.roll(),Qh(8),i.preventDefault()};var op=()=>{let i=s=>ic.has(s),t=(i("KeyD")||i("ArrowRight")?1:0)-(i("KeyA")||i("ArrowLeft")?1:0),e=(i("KeyS")||i("ArrowDown")?1:0)-(i("KeyW")||i("ArrowUp")?1:0),n=Math.hypot(t,e)||1;gt.mx=t/n,gt.my=e/n};addEventListener("keydown",i=>{!V||i.repeat||i.target.tagName==="INPUT"||(ic.add(i.code),op(),i.code==="Space"&&(gt.fire=!0,gt.ax=gt.ay=0,i.preventDefault()),i.code==="KeyE"&&V.cast(1,0,0),i.code==="KeyR"&&V.cast(2,0,0),i.code.startsWith("Shift")&&V.roll(),i.code==="KeyF"&&!it("act").hidden&&it("act").click())});addEventListener("keyup",i=>{ic.delete(i.code)&&(op(),i.code==="Space"&&(gt.fire=!1))});addEventListener("blur",()=>{ic.clear(),gt.mx=gt.my=0,gt.fire=!1});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Ki=i=>{it("info").hidden=!0;for(let t of["home","lobby","end"])it(t).hidden=t!==i;it("hud").hidden=i!=="play",it("labels").hidden=i!=="play",document.body.classList.toggle("play",i==="play"),_s=i},_s="home",Qd,Ti=(i,t="",e=3)=>{let n=it("banner");n.firstElementChild.textContent=i,n.lastElementChild.textContent=t,n.classList.add("on"),clearTimeout(Qd),Qd=setTimeout(()=>n.classList.remove("on"),e*1e3)},Ma=i=>Ti("",i,3),tp=i=>(i=Math.max(0,Math.ceil(i)),(i/60|0)+":"+String(i%60).padStart(2,"0"));async function su(){try{matchMedia("(pointer:coarse)").matches&&!document.fullscreenElement&&await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}try{lp=await navigator.wakeLock?.request("screen")}catch{}}var lp;document.addEventListener("visibilitychange",async()=>{if(He.pace.calm(),!document.hidden&&V&&!V.over)try{lp=await navigator.wakeLock?.request("screen")}catch{}});function ru(i,t){V?.end(),He.clear(),gt.aim=null,gt.tap=0,it("banner").classList.remove("on"),it("shop").hidden=it("info").hidden=!0,V=new jh(i,t),hr={},Ki("play"),He.pace.calm(4),He.resize()}var K_={farm:i=>Ti(qn(i).farm,`Manche ${i+1} : chasse, puis ach\xE8te une classe au ch\xE2teau`,4),prep:()=>{Ti("Pr\xE9paration","D\xE9pense ton or au ch\xE2teau",1.5),V.view.heroes[V.me]?.purse>=500&&it("info").hidden&&(it("shop").hidden=!1,hr.shop=null)},battle:i=>{it("info").hidden=it("shop").hidden=!0,Ti(qn(i).battle,"Combat 2 contre 2, sans retour en jeu",3.2)},fight:()=>Ti("Combattez !","",1.2),won:i=>{let t=V.seats[V.me].team;Ti(i<0?"\xC9galit\xE9":i===t?"Bataille gagn\xE9e !":"Bataille perdue",i<0?"":i===t?"Votre cheval de bois part \xE0 l'attaque":"Un cheval de bois arrive : d\xE9fendez votre C\u0153ur",3.6),Zi(i===t?[523,659,784,1046]:[392,330,262])},horse:i=>{V.view.step!==ot.RESULT&&Ma(i===V.seats[V.me].team?"Votre cheval de bois avance sur la route":"Un cheval de bois ennemi arrive !")},end:()=>{},boss:()=>{Ti(zt.boss.n+" est l\xE0 !","Au centre de la carte : l'\xE9quipe qui le tue gagne +25 % de d\xE9g\xE2ts pendant 2 min",4.5),Zi([196,185,175,165],.16)},bossDead:i=>{let t=i===V.seats[V.me].team;Ti(t?"Colosse vaincu !":"Les "+zh[i]+" ont tu\xE9 le Colosse",(t?"Ton \xE9quipe a":"Ils ont")+" +25 % de d\xE9g\xE2ts pendant 2 min",4),Zi(t?[523,659,784,1046]:[392,330,262])}},hr={},Ue=(i,t,e)=>{hr[i]!==t&&(hr[i]=t,e(t))};function j_(){let i=V.view;for(let t of i.events.splice(0)){let[,e,n,s]=t;He.event(t,i,V.me)||(e==="k"&&n===V.me?Qh([60,40,90]):e==="d"&&n===V.me&&s>i.heroes[n]?.mhp*.1&&Qh(25),e==="m"?(K_[n]?.(s),(n==="farm"||n==="battle")&&Zi([392,523])):e==="v"&&n===V.me?xn(220,.1,"triangle",.1,90):e==="s"?Math.hypot(t[3]-He.look.x,t[4]-He.look.z)<11&&xn(520+t[8]*30,.09,"square",.022,260,"shot"):e==="d"&&n===V.me?xn(150,.12,"sawtooth",.07,70):e==="d"&&t[4]===V.me?xn(300,.05,"square",.025,180,"hit"):e==="g"&&t[5]===V.me?xn(880,.1,"square",.03,1320):e==="u"&&n===V.me?Zi([659,880],.08):e==="c"&&n===V.me?(Zi([523,659,784],.08),Ti(Ct[s].n+" !",Ct[s].role,2.4),it("info").hidden=it("shop").hidden=!0):e==="c"&&V.seats[n].team===V.seats[V.me].team?Ma(`${V.seats[n].name} devient ${Ct[s].n}`+(t[4]?` : ${Ct[s].cost} or`:"")):e==="b"&&V.seats[n].team===V.seats[V.me].team&&(Zi([600,900],.07),Ma(`${n===V.me?"":V.seats[n].name+" : "}${sr[s].n} niveau ${t[4]} pour l'\xE9quipe`),hr.shop=null))}}function Q_(){let i=V.view,t=i.heroes[V.me];if(!t)return;let e=Ct[t.cls],n=V.seats[V.me],s=i.g[n.team],r=i.step;Ue("pic",t.cls,d=>{it("mePic").src=$i[n.team][d],it("hud").style.setProperty("--team",Ze[n.team]),it("mePic").style.borderColor=Si[En(d)],["bA","bS","bU"].forEach((h,u)=>it(h).querySelector("svg").innerHTML=va[$h[d][u]])}),Ue("nom",e.n+(t.souls?` \xB7 ${t.souls} \xE2me${t.souls>1?"s":""}`:""),d=>it("meName").textContent=d),Ue("xp",t.lvl+"|"+t.xp,()=>{it("xp").firstElementChild.style.width=t.xp+"%",it("xp").lastElementChild.textContent=t.lvl>=15?"Niveau max":"Niveau "+t.lvl}),Ue("gold",t.purse,d=>it("purse").querySelector("b").textContent=d);for(let d of[0,1]){let h=i.units.get(4+d),u=h?Math.ceil(h.hp/h.mhp*100):0;Ue("h"+d,u+"|"+i.g[d][0],()=>{let m=document.querySelector(".h"+d);m.firstElementChild.style.width=u+"%",m.lastElementChild.textContent=u+" %"+(i.g[d][0]?" \xB7 "+"\u2605".repeat(i.g[d][0]):"")})}Ue("clk",tp(i.left),d=>{it("clock").firstElementChild.textContent=d,it("clock").classList.toggle("hurry",i.left<10)}),Ue("stg",i.stage+"|"+r,()=>it("clock").lastElementChild.textContent=["Pr\xEAts ?",`Farm \xB7 manche ${i.stage+1}`,"Pr\xE9paration","Combat 2v2","Combat 2v2","Combat 2v2","","Fin"][r]),t.cdS=Math.max(0,t.cdS),Ue("cd",Math.ceil(t.cdS),d=>{it("bS").lastElementChild.textContent=d||"",it("bS").classList.toggle("wait",d>0)}),Ue("cdf",Math.round((1-t.cdS/e.s.cd)*25)*4,d=>it("bS").firstElementChild.style.setProperty("--f",d>=100?0:d));let a=e.u.k==="giant"&&V.giant();Ue("sup",(a?"g":"")+(a?Math.ceil(a.hp/a.mhp*100):t.sup),d=>{it("bU").firstElementChild.style.setProperty("--f",a?d.slice(1):d),it("bU").classList.toggle("give",!!a),it("bU").classList.toggle("on",!a&&d>=100)});let o=V.my.cdR||0;Ue("cr",Math.ceil(o),d=>{it("bR").lastElementChild.textContent=d||"",it("bR").classList.toggle("wait",d>0)}),Ue("crf",Math.round((1-o/Tn.cd)*25)*4,d=>it("bR").firstElementChild.style.setProperty("--f",d>=100?0:d)),Ue("buff",s[5],d=>{it("buff").hidden=!d,it("buff").textContent="+25 % d\xE9g\xE2ts "+tp(d)}),Ue("dead",t.dead>0?"Retour dans "+Math.ceil(t.dead):t.fl&128&&r===ot.FIGHT?"\xC9limin\xE9 : ton \xE9quipe continue":"",d=>it("deadMsg").textContent=d);let l=r===ot.PREP||r!==ot.END&&(r<ot.INTRO||r>ot.RESULT)&&!t.dead&&Math.abs(t.x-(n.team?Dn:-Dn))<10&&Math.abs(t.y)<8,c=!it("shop").hidden;c&&!l&&(it("shop").hidden=!0),xp=l,Ue("act",l&&!c,d=>{let h=it("act");h.hidden=!d,h.innerHTML="Boutique<small>Classes et am\xE9liorations</small>",h.onclick=()=>{it("shop").hidden=!1,hr.shop=null}}),it("info").hidden||Ue("sheet",[eu,t.purse,s[1],s[5]>0,t.cls,t.has,t.lvl,l].join(),()=>ur(eu)),it("shop").hidden||Ue("shop",s.slice(0,5).join()+"|"+t.purse+"|"+r+"|"+t.cls,()=>{let d=Ct.map((m,y)=>y).filter(m=>Ct[m].rk>En(t.cls)&&!(t.has>>m&1)&&Ct[m].cost<=t.purse).sort((m,y)=>Ct[y].cost-Ct[m].cost||(m*7+V.id.charCodeAt(0)+V.me)%5-(y*7+V.id.charCodeAt(0)+V.me)%5)[0],h=it("shop");h.innerHTML=`<h2><span><i class="coin"></i> ${t.purse} or pour toi</span><button class="x">Fermer</button></h2><div class="two">${d===void 0?"":`<button class="it up"><img src="${$i[n.team][d]}" alt=""><div>Devenir ${Ct[d].n}<small>Rang ${zl[Ct[d].rk]} \xB7 ${Ct[d].cost} or</small></div></button>`}<button class="it cl"><img src="${$i[n.team][t.cls]}" alt=""><div>${d===void 0?"Changer de classe":"Autres classes"}<small>${Ct.length-1} classes, du rang C au rang S</small></div></button></div><div class="two">`+sr.map((m,y)=>{let g=s[1+y],_=ua(y,g),b=!_||t.purse<_||y===3&&r!==ot.FARM;return`<button class="it" data-i="${y}" ${b?"disabled":""}><svg viewBox="0 0 24 24">${va[m.ic]}</svg><div>${m.n}${g?" "+g:""}<small>${y===3&&r===ot.PREP?"Pendant le farm seulement":m.d}</small></div><b>${_?_+" or":"Max"}</b></button>`}).join("")+"</div>",h.querySelector(".x").onclick=()=>{h.hidden=!0};let u=h.querySelector(".up");u&&(u.onclick=()=>{u.disabled=!0,V.order(4,d)}),h.querySelector(".cl").onclick=()=>{h.hidden=!0,ur(t.cls)};for(let m of h.querySelectorAll(".it[data-i]"))m.onclick=()=>V.order(3,+m.dataset.i)});let f=V.links.get(V.hostId);Ue("net",V.solo?"":V.host?"H\xF4te":Yt()-V.heard>1.5?"Connexion\u2026":f?.open?"Direct":"Relais",d=>Jh=d),Ue("fps",Jh+(Jh&&" \xB7 ")+Math.round(1e3/He.pace.ft/5)*5+" i/s \xB7 \xD7"+He.pace.pr.toFixed(1),d=>it("net").textContent=d)}var Jh="",cr;function ty(){let i=it("map"),t=V.view.step>=ot.INTRO&&V.view.step<=ot.RESULT;if(i.style.visibility=t?"hidden":"",t)return;let e=i.getContext("2d");if(e.setTransform(2,0,0,2,0,0),e.imageSmoothingEnabled=!1,!cr){cr=document.createElement("canvas"),cr.width=200,cr.height=136;let r=cr.getContext("2d");for(let a=0;a<34;a++)for(let o=0;o<50;o++){let l=Ke[a*50+o],c=a<12,f=a>21;r.fillStyle=l===1?c?"#237a45":f?"#3b2a38":"#8d8577":l===3?f?"#ff8a1f":"#4fc8f0":c?"#6fcf6a":f?"#8f6a72":a>15&&a<18?"#e9c98f":"#a4e066",r.fillRect(o*4,a*4,4,4)}}e.drawImage(cr,0,0);let n=V.view,s=(r,a,o,l="#1b1330")=>{e.fillStyle=l,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a+1.6,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a,0,7),e.fill()};for(let r of n.units.values()){let a=zt[r.key];r.key==="boss"?s(r,7,"#ff2f3f","#fff"):r.team===2?a.rk&&!a.extra&&s(r,1.6+a.rk,Si[a.rk]):r.key==="coeur"?s(r,6,Ze[r.team]):a.army&&s(r,r.key==="cheval"?6:2,Ze[r.team])}n.heroes.forEach((r,a)=>{let o=V.seats[a].team===V.seats[V.me].team;!r.dead&&(o||r.vis)&&s(r,4.5,Ze[V.seats[a].team],a===V.me?"#fff":void 0)})}function ey(){V.over=!0,V.overT=Yt(),gt.fire=!1,it("info").hidden=it("shop").hidden=!0;let i=V.view,t=i.p[3],e=V.seats[V.me].team;Zi(t===e?[523,659,784,1046,1318]:[440,392,330,262]),it("endTitle").textContent=t<0?"\xC9galit\xE9":t===e?"Victoire !":"D\xE9faite";let n=[0,1].map(o=>{let l=i.units.get(4+o);return l?Math.ceil(l.hp/l.mhp*100):0});it("endWhy").textContent=`C\u0153ur des Bleus : ${n[0]} %. C\u0153ur des Rouges : ${n[1]} %.`;let s=(o,l=1)=>{let c=-1,f=l-1;return i.heroes.forEach((d,h)=>{d[o]>f&&(f=d[o],c=h)}),c},r=["","","",""];[[s("gold"),"Roi du Butin"],[s("dmgOut"),"D\xE9molisseur"],[s("k"),"Terreur de l'ar\xE8ne"]].forEach(([o,l])=>{o>=0&&(r[o]||(r[o]=l))});let a=it("endTable");a.innerHTML='<div class="hd"><span></span><span>Joueur</span><span>Niveau</span><span>K.-O.</span><span>D\xE9g\xE2ts</span><span>Or</span></div>',[...i.heroes].sort((o,l)=>V.seats[o.id].team-V.seats[l.id].team||l.dmgOut-o.dmgOut).forEach(o=>{let l=document.createElement("div");V.seats[o.id].team&&(l.className="r"),l.innerHTML=`<img src="${$i[V.seats[o.id].team][o.cls]}" alt=""><span></span><span>${o.lvl}</span><span>${o.k}/${o.d}</span><span>${Math.round(o.dmgOut/1e3)}k</span><span>${o.gold}</span>`;let c=l.children[1];if(c.textContent=V.seats[o.id].name,r[o.id]){let f=document.createElement("small");f.textContent=r[o.id],c.append(f)}a.append(l)}),setTimeout(()=>{V?.over&&(Ki("end"),cp())},1800)}var cp=()=>{let i=V?.solo||de&&hp();it("again").hidden=!i},sc=()=>[...Xt.j===null?[]:[Xt],...Fe.values()].sort((i,t)=>i.j-t.j||(i.id<t.id?-1:1)),hp=()=>sc()[0]===Xt;function au(){let i=[[],[]];return sc().slice(0,4).forEach((t,e)=>{let n=t.want===0||t.want===1?t.want:i[0].length<=i[1].length?0:1;i[n].length>1&&(n=1-n),i[n].push(t)}),i}function ny(){let i=au(),t=rp.slice().sort(()=>Math.random()-.5),e=[];for(let n of[0,1])for(let s=0;s<2;s++){let r=i[n][s];e.push(r?{pid:r.id,name:r.name,team:n,human:1}:{pid:"bot"+e.length,name:t.pop(),team:n,human:0})}return e}var gs,up=0;function ou(i,t){ba(),ap=i,Fe=new Map,Xt.want=null,Xt.j=t?0:null,xs.set("rddRoom",i);let e=Yt();de=new jl(i,Xt.id,sy,r=>{r&&(de.send({t:"q"}),Xt.j!==null?Ei():gs||(gs=setTimeout(n,1500))),Ji()});let n=()=>{if(gs=null,!(!de||Xt.j!==null)){if(!de.connected)return void(gs=setTimeout(n,800));if(!Fe.size&&Yt()-e<6)return de.send({t:"q"}),void(gs=setTimeout(n,1e3));Xt.j=Math.max(-1,...[...Fe.values()].map(r=>r.j))+1,Ei(),Ji()}};try{history.replaceState(null,"","#"+i)}catch{}it("codeBig").textContent=i;let s=Jd(0,"M");s.addData(tu()),s.make(),it("qr").innerHTML=s.createSvgTag({cellSize:4,margin:8,scalable:!0}),Ki("lobby"),Ji()}var tu=()=>location.href.split("#")[0].split("?")[0]+"#"+ap;function ba(){if(clearTimeout(gs),gs=null,de){de.send({t:"bye"});let i=de;setTimeout(()=>i.close(),200),de=null}V?.end(),V=null,Fe=new Map,Xt.j=null}function Ei(){if(!de||Xt.j===null)return;up=Yt();let i={t:"p",n:Xt.name,j:Xt.j,w:Xt.want};V&&V.host&&!V.over&&(i.go={g:V.id,ep:V.ep,s:V.seats}),de.send(i)}var iy=i=>Array.isArray(i)&&i.length===4&&i.every(t=>t&&typeof t.pid=="string"&&(t.team===0||t.team===1))?i.map(t=>({pid:t.pid.slice(0,20),name:nc(t.name),team:t.team,human:t.human?1:0})):null;function sy(i){let t=i.f;if(i.t==="q")return Ei();if(i.t==="bye"||i.t==="away"){if(i.t==="bye"?Fe.delete(t):Fe.has(t)&&(Fe.get(t).seen=Yt()-4),V?.host){let n=V.sim.heroes[V.seats.findIndex(s=>s.pid===t)];n&&(n.seen=-9)}return V?.hostId===t&&!V.host&&(V.heard=Math.min(V.heard,Yt()-5)),Ji()}let e=Fe.get(t);if(e&&(e.seen=Yt()),i.t==="p")return!e&&Fe.size>10?void 0:(Fe.set(t,{id:t,name:nc(i.n),j:Math.max(0,+i.j||0),want:i.w,seen:Yt()}),e||(Ei(),_s==="lobby"&&xn(520,.12,"triangle",.1,780),V?.host&&!V.over&&dp(t)),i.go&&ep(i.go,t),Ji());if(i.t==="go")return ep(i,t);if(i.t==="rtc"){if(i.to===Xt.id&&V&&i.g===V.id){if(V.host&&!V.links.has(t))return;V.links.get(t)?.got(i)}return}V&&V.got(i,t)}function ep(i,t){let e=iy(i.s);if(!(!e||typeof i.g!="string")){if(V&&V.id===i.g){JSON.stringify(e)!==JSON.stringify(V.seats)&&t===V.hostId&&(V.seats=e,V.me=e.findIndex(s=>s.pid===Xt.id)),V.adopt({ep:+i.ep||1,s:e},t),V.me<0&&(V.end(),V=null,Ki("lobby"),Ji());return}V&&V.host&&!V.over||fp===i.g||!e.some(n=>n.pid===Xt.id)||(ru(e,{id:i.g,ep:+i.ep||1,host:!1,hostId:t}),su())}}var fp;function dp(i){let t=Fe.get(i),e=V.seats.find(s=>s.pid===i);if(!e){if(e=V.seats.find(s=>!s.human)||V.seats.find(s=>s.human&&s.pid!==Xt.id&&!Fe.has(s.pid)),!e)return;e.pid=i,e.name=t.name,e.human=1}let n=V.sim.heroes[V.seats.indexOf(e)];n.inp=null,n.inN=0,n.tp=(n.tp+1)%1e3,V.links.get(i)?.end(),V.links.delete(i),V.link(i),Ei()}function pp(){let i=ny(),t=nu(6),e={id:t,ep:1,host:!0,hostId:Xt.id};de.send({t:"go",g:t,ep:1,s:i}),setTimeout(()=>de?.send({t:"go",g:t,ep:1,s:i}),350),ru(i,e),Ei(),su()}function mp(){ba();let i=rp.slice().sort(()=>Math.random()-.5);ru([{pid:Xt.id,name:Xt.name,team:0,human:1},...[0,1,1].map((t,e)=>({pid:"b"+e,name:i[e],team:t}))],{id:nu(6),host:!0,hostId:Xt.id,solo:!0}),su()}function Ji(){if(_s==="end"&&cp(),_s!=="lobby")return;let i=au(),t=sc(),e=Xt.j!==null&&t.indexOf(Xt)>3,n=hp();for(let s of[0,1])it("t"+s).replaceChildren(...[0,1].map(r=>{let a=i[s][r],o=document.createElement("li"),l=document.createElement("img"),c=document.createElement("span"),f=document.createElement("small");return l.alt="",a?(l.src=$i[s][0],c.textContent=a.name,f.textContent=a===Xt?"Toi":zh[s],c.append(f),o.append(l,c)):(o.className="free",c.textContent="Bot",f.textContent="Place libre",c.append(f),o.append(c)),o}));it("start").hidden=!n||e||!de?.connected,it("swap").hidden=e,it("status").textContent=de?.connected?Xt.j===null?"Recherche de la partie\u2026":e?"La partie est compl\xE8te.":n?t.length<2?Xt.j?"Personne ici : v\xE9rifie le code ou attends.":"Invite tes amis avec le code ou le QR code.":t.length+" joueurs. Lance quand vous \xEAtes pr\xEAts.":t[0].name+" lance la partie.":"Connexion en cours\u2026"}addEventListener("pagehide",()=>de?.send({t:"bye"}));document.addEventListener("visibilitychange",()=>{document.hidden?(gt.fire=!1,gt.tap=gt.mx=gt.my=0,V&&!V.solo&&!V.over&&de?.send({t:"away"})):(de?.send({t:"q"}),gp())});async function gp(){if(window.RDD_SOLO||_s!=="home"||de||document.activeElement?.tagName==="INPUT")return;let i=/game\.js\?v=(\w+)/,t=document.querySelector('script[src*="game.js"]')?.src.match(i)?.[1];try{let e=(await(await fetch(location.pathname+"?t="+Date.now(),{cache:"no-store"})).text()).match(i)?.[1];e&&t&&e!==t&&xs.get("rddMaj")!==e&&_s==="home"&&!de&&document.activeElement?.tagName!=="INPUT"&&(xs.set("rddMaj",e),location.replace(location.pathname+"?maj="+e+location.hash))}catch{}}it("upright").onclick=()=>document.body.classList.add("up");var lu=()=>{Xt.name=nc(it("name").value),sp.set("rddName",Xt.name)};it("create").onclick=()=>{lu(),ou(Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random()*23|0]).join(""),!0)};it("join").onclick=()=>{lu();let i=it("code").value.toUpperCase().replace(/[^A-Z]/g,"");if(i.length!==4)return void(it("homeMsg").textContent="Le code a 4 lettres.");it("homeMsg").textContent="",ou(i,!1)};it("solo").onclick=()=>{lu(),mp()};it("back").onclick=()=>{ba(),cu(),Ki("home")};it("swap").onclick=()=>{let i=au();Xt.want=i[0].includes(Xt)?1:0,Ei(),Ji()};it("start").onclick=pp;it("share").onclick=async()=>{try{navigator.share?await navigator.share({title:"Royaumes des D\xF4mes Mini",url:tu()}):(await navigator.clipboard.writeText(tu()),it("share").textContent="Lien copi\xE9")}catch{}};it("again").onclick=()=>{V?.solo?mp():pp()};it("endHome").onclick=()=>{ba(),cu(),Ki("home")};var np=0;it("quit").onclick=()=>{Yt()-np<3?(ba(),cu(),Ki("home")):(np=Yt(),Ma("Touche encore \u2715 pour quitter la partie"))};var cu=()=>{xs.set("rddRoom","");try{history.replaceState(null,"",location.pathname+location.search)}catch{}},ec=i=>String(i).replace(".",",")+" s";function ry(i,t,e){let n=[];i.dmg&&n.push(Math.round(i.dmg*t)+" d\xE9g\xE2ts"+(i.count?" par "+(i.unit||"fl\xE8che"):i.bombs?" par bombe":"")),i.back&&n.push("rena\xEEt avec "+Math.round(i.back*100)+" % de la vie"),i.dps&&n.push(Math.round(i.dps*t)+" d\xE9g\xE2ts par seconde pendant "+ec(i.t)),i.k==="giant"&&n.push(Math.round(zt[i.pet].hp*t)+" de vie, "+Math.round(zt[i.pet].dmg*t)+" d\xE9g\xE2ts par coup"),i.combo&&n.push("lame de vent : "+Math.round(i.combo.dmg*t)),i.hits&&n.push(i.hits+" coups"),i.heal&&n.push("soin de "+Math.round(i.heal*100)+" % de la vie"+(i.k==="drain"?" par ennemi touch\xE9":"")),i.steal&&n.push("rend "+Math.round(i.steal*100)+" % des d\xE9g\xE2ts en vie"),i.stun&&n.push("\xE9tourdit "+ec(i.stun)),n.push(e===0?"toutes les "+ec(i.cd):e===1?"recharge : "+ec(i.cd):"se charge en touchant les ennemis");let s=n.join(" \xB7 ");return s[0].toUpperCase()+s.slice(1)}var eu=0,xp=!1;function ur(i){let t=V&&_s==="play"?V:null,e=t?.view.heroes[t.me],n=e?.cls===i,s=e?t.seats[t.me].team:0,r=e&&t.view.g[s],a=n?(1+.05*(e.lvl-1))*(1+.08*r[1])*(r[5]?1+hi.bonus:1):1,o=Ct[i],l=it("info");eu=i;let c=u=>e?e.has>>u&1:u===0,f=u=>c(u)?"\u2713":Ct[u].cost,d=e?n?'<button class="buy" disabled>Ta classe</button>':xp?c(i)?'<button class="buy">Choisir<small>D\xE9j\xE0 pay\xE9e</small></button>':e.purse<o.cost?`<button class="buy" disabled>${o.cost} or<small>Il manque ${o.cost-e.purse} or</small></button>`:`<button class="buy">Acheter<small>${o.cost} or</small></button>`:`<button class="buy" disabled>${c(i)?"D\xE9j\xE0 \xE0 toi":o.cost+" or"}<small>\xC0 choisir au ch\xE2teau</small></button>`:"";l.innerHTML=`<div class="box"><h2><span>${o.n} <small>Rang ${zl[o.rk]} \xB7 ${o.role} \xB7 ${o.hp} de vie au niveau 1</small></span>${e?`<span class="gold"><i class="coin"></i> ${e.purse}</span>`:""}<button class="x">Fermer</button></h2><div class="side"><div class="all">`+Gh.map((u,m)=>`<span style="color:${Si[m]}">${zl[m]}</span>`+u.map(y=>`<button data-i="${y}" aria-label="${Ct[y].n}" class="${y===i?"on":""}${e&&!c(y)&&e.purse<Ct[y].cost?" far":""}"><img src="${$i[s][y]}" alt=""><b>${f(y)}</b></button>`).join("")).join("")+`</div>${d}</div><div>`+[["Attaque",o.atk,"#ff5340"],["Sort",o.s,"#3f8fff"],["Super",o.u,"#6b5a9a"]].map(([u,m,y],g)=>`<div class="mv"><i style="background:${y}"><svg viewBox="0 0 24 24">${va[$h[i][g]]}</svg></i><div><b>${u} : ${m.n}</b><small>${m.d}</small><em>${ry(m,a,g)}</em></div></div>`).join("")+"</div></div>",l.hidden=!1,l.querySelector(".x").onclick=()=>{l.hidden=!0};for(let u of l.querySelectorAll(".all button"))u.onclick=()=>ur(+u.dataset.i);let h=l.querySelector(".buy:not(:disabled)");h&&(h.onclick=()=>{h.disabled=!0,V.order(4,i)})}it("info").onclick=i=>{i.target===it("info")&&(it("info").hidden=!0)};it("infoBtn").onclick=()=>ur(0);it("mePicB").onclick=()=>{let i=V?.view.heroes[V.me];i&&ur(i.cls)};function ay(){it("pick").replaceChildren(...Gh.flat().map(i=>{let t=document.createElement("button");return t.innerHTML=`<img src="${$i[0][i]}" alt="${Ct[i].n}">`,t.onclick=()=>ur(i),t}))}var ip=Yt(),Kh=0;function _p(){requestAnimationFrame(_p);let i=Yt(),t=Math.min(.1,i-ip);ip=i,Kh+=t;let e=Kh>.1;if(e&&(Kh=0),de&&e){if(i-up>1&&(Ei(),V?.host&&!V.over&&!V.solo))for(let a of sc())a!==Xt&&!V.seats.some(o=>o.pid===a.id)&&dp(a.id);for(let[a,o]of Fe)i-o.seen>8&&(Fe.delete(a),Ji())}if(V?.host&&V.over&&!V.solo&&i-V.overT<6&&V.broadcast(i),!V||it("hud").hidden||(V.tick(t),!V))return;let n=V.view,s=n.heroes[V.me];if(!s)return;j_();let r=null;if(gt.aim||gt.fire&&(gt.ax||gt.ay)){let a=Ct[s.cls],o=gt.aim?gt.aim.slot===1?a.s:a.u:a.atk,l=o.range||o.dist||o.r||2,c=gt.aim?gt.aim.x:gt.ax,f=gt.aim?gt.aim.y:gt.ay;if(["guard","titan","giant","stealth","nova","taunt","wall","sum","rage","whirl","drain","dome","judge","rebirth","rewind","parry","blink","reap"].includes(o.k))r={x:s.x,y:s.y,r:o.r||1.6};else{if(!c&&!f){let m=V.auto(l);c=Math.cos(m.a)*m.d/l,f=Math.sin(m.a)*m.d/l}let h=Math.atan2(f,c),u=Math.min(1,Math.hypot(c,f))*l;r=["zone","jump","meteor","barrage","portal","hole"].includes(o.k)?{x:s.x+Math.cos(h)*u,y:s.y+Math.sin(h)*u,r:o.r,a:h,len:u,w:.25}:{a:h,len:l,w:o.k==="melee"?1.6:(o.count||1)>1?2.2:o.k==="hook"?o.w:1}}}He.frame(n,V.me,V.seats,t,r),e&&(Q_(),ty()),n.step===ot.END&&!V.over&&(fp=V.id,ey())}(async()=>{try{await document.fonts?.load("20px Lilita")}catch{}try{He=new Xl(it("c"),it("labels")),$i=[0,1].map(t=>He.portraits(Ct.length,t))}catch(t){it("load").textContent="Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.",console.error(t);return}it("name").value=Xt.name,ay();let i=location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g,"");i.length===4&&(it("code").value=i,it("join").classList.add("big"),it("homeMsg").textContent="\xC9cris ton pseudo, puis \xAB Rejoindre \xBB."),window.RDD_SOLO&&(it("create").hidden=it("joinRow").hidden=!0,it("solo").className="big"),it("load").remove(),Ki("home"),_p(),i.length===4&&xs.get("rddRoom")===i?ou(i,!1):gp(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__g={get G(){return V},R:He,me:Xt,pad:gt,get peers(){return Fe}})})();})();
