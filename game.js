(()=>{var ns={x:0,y:60,hw:15,hh:11},Fn=43,jp=["#########################","##.......#.......#...oo..","#...oo......oo......#oo..","#...oo...#..oo...#.......","#........##......##...#..","#..##.......##........##.","#......oo....#..oo.......","#......oo........o..oo...","#...#..........#....oo..#","#...##....oo...##.......#","#.........oo.......#...~~","#......#........oo.##..~~","#####..##..###..oo.....##","#....#...............#...","#....#......oo...........","#.....................oo.","#........................","#........................","#.....................oo.","#....#......oo...........","#....#...............#...","#####..##..###..oo.....##","#......#........oo.##....","#.....~~..oo.......#.....","#.....~~..oo...##......##","#...#..........#..~~....#","#......oo.........~~.oo..","#..##..oo....#.......oo..","#.......#...~~..oo.......","#...oo..##..~~..oo..#..~~","#...oo..............##.~~","#.....~~...##..#.........","##....~~........#....oo..","#########################"],Qe=new Uint8Array(2700).fill(9),Bu={".":0,"#":1,o:2,"~":3};jp.forEach((i,t)=>{for(let e=0;e<25;e++)Qe[t*50+e]=Qe[t*50+49-e]=Bu[i[e]]});{let i=(ns.x-ns.hw-1- -50)/2|0,t=(ns.y-ns.hh-1- -34)/2|0;["################","#..............#","#...o......o...#","#..oo.#..#.oo..#","#..............#","#....#....#....#","#....#....#....#","#..............#","#..oo.#..#.oo..#","#...o......o...#","#..............#","################"].forEach((n,s)=>[...n].forEach((r,a)=>{Qe[(t+s)*50+i+a]=Bu[r]}))}var fn=(i,t)=>{let e=Math.floor((i- -50)/2),n=Math.floor((t- -34)/2);return e<0||n<0||e>=50||n>=54?9:Qe[n*50+e]},Un=i=>i===1||i===3||i===9,Na=(i,t)=>fn(i,t)===2,zu=i=>i<-10?0:i>10?1:-1;function Ge(i,t){for(let e=0;e<2;e++){let n=Math.floor((i.x-t- -50)/2),s=Math.floor((i.x+t- -50)/2),r=Math.floor((i.y-t- -34)/2),a=Math.floor((i.y+t- -34)/2),o=!1;for(let l=r;l<=a;l++)for(let c=n;c<=s;c++){let d=c<0||l<0||c>=50||l>=54?9:Qe[l*50+c];if(!Un(d))continue;let f=-50+c*2,h=-34+l*2,u=Math.max(f,Math.min(i.x,f+2)),m=Math.max(h,Math.min(i.y,h+2)),y=i.x-u,g=i.y-m,_=Math.hypot(y,g);if(_>=t)continue;if(o=!0,_>1e-4){i.x=u+y/_*t,i.y=m+g/_*t;continue}let M=i.x-f,S=f+2-i.x,x=i.y-h,b=h+2-i.y,R=Math.min(M,S,x,b);R===M?i.x=f-t:R===S?i.x=f+2+t:R===x?i.y=h-t:i.y=h+2+t}if(!o)break}return i}function Qp(i,t,e,n,s=.55){let r=Math.hypot(e-i,n-t);if(r<.1)return!0;let a=(e-i)/r,o=(n-t)/r;for(let l=0;l<r;l+=.7)for(let c of[-s,s])if(Un(fn(i+a*l-o*c,t+o*l+a*c)))return!1;return!0}var ws=(i,t,e,n)=>{let s=Math.hypot(e-i,n-t);for(let r=.5;r<s;r+=.6){let a=fn(i+(e-i)*r/s,t+(n-t)*r/s);if(a===1||a===9)return!1}return!0},gr=new Map,bc=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function tm(i){let t=gr.get(i);if(t)return t;gr.size>160&&gr.delete(gr.keys().next().value),t=new Int16Array(2700).fill(-1),t[i]=0;let e=[i];for(let n=0;n<e.length;n++){let s=e[n],r=s%50,a=s/50|0;for(let o=0;o<4;o++){let l=r+bc[o][0],c=a+bc[o][1];if(l<0||c<0||l>=50||c>=54)continue;let d=c*50+l;t[d]<0&&!Un(Qe[d])&&(t[d]=t[s]+1,e.push(d))}}return gr.set(i,t),t}function Hu(i,t,e,n,s){if(Qp(i,t,e,n)){let u=Math.hypot(e-i,n-t)||1;return s.x=(e-i)/u,s.y=(n-t)/u,s}let r=Math.floor((n- -34)/2)*50+Math.floor((e- -50)/2),a=tm(r),o=Math.floor((i- -50)/2),l=Math.floor((t- -34)/2),c=1e9,d=e,f=n;for(let[u,m]of bc){let y=o+u,g=l+m;if(y<0||g<0||y>=50||g>=54)continue;let _=a[g*50+y];if(_<0||u&&m&&(Un(Qe[l*50+y])||Un(Qe[g*50+o])))continue;let M=_+(u&&m?.4:0);M<c&&(c=M,d=-50+y*2+1,f=-34+g*2+1)}let h=Math.hypot(d-i,f-t)||1;return s.x=(d-i)/h,s.y=(f-t)/h,s}var Gu=.45,Vu=(i,t,e)=>{let n=Math.cos(i.a),s=Math.sin(i.a),r=Math.max(-i.w,Math.min(i.w,(t-i.x)*n+(e-i.y)*s));return{x:i.x+n*r,y:i.y+s*r,nx:-s,ny:n}},Ua=(i,t,e,n=0)=>{let s=Vu(i,t,e);return Math.hypot(t-s.x,e-s.y)<Gu+n};function Fa(i,t,e){let n=Vu(i,t.x,t.y),s=t.x-n.x,r=t.y-n.y,a=Math.hypot(s,r),o=Gu+e;if(a>=o)return!1;let l=a>.001?s/a:n.nx,c=a>.001?r/a:n.ny;return t.x=n.x+l*o,t.y=n.y+c*o,!0}var Wu=(i,t,e,n,s)=>{let r=Math.hypot(n-t,s-e);for(let a=.3;a<r;a+=.35)if(Ua(i,t+(n-t)*a/r,e+(s-e)*a/r))return!0;return!1};function Oa(i,t,e,n,s=1.2){let r=null,a=1e9,o=0;for(let l of e){let c=Math.hypot(l.x-i,l.y-t)-l.r,d=c-(l.hero?1:0);c<n+s&&d<a&&ws(i,t,l.x,l.y)&&(a=d,r=l,o=c)}return r&&{a:Math.atan2(r.y-t,r.x-i),d:Math.min(n,Math.hypot(r.x-i,r.y-t)),u:r.u||r,gap:o}}var ka=class{constructor(t=1){this.max=Math.min(t,2.25),this.min=Math.min(t,1.25),this.pr=this.max,this.ft=16.7,this.last=[16.7,16.7],this.calm(),this.slow=this.fast=0,this.trial=null,this.hold=0,this.wait=20,this.lock=90}renew(){this.wait=20,this.raised=!1,this.fast=0,this.calm(4)}calm(t=3){this.rest=Math.max(this.rest||0,t)}step(t){if(this.rest>0)return this.rest-=t,this.ft=16.7,!1;let e=Math.min(t*1e3,100),[n,s]=this.last;this.last=[s,e];let r=Math.max(Math.min(n,s),Math.min(Math.max(n,s),e));if(this.ft+=(r-this.ft)*Math.min(1,t*2),this.hold-=t,this.trial){if((this.trial.t-=t)>0)return!1;let{pr:a,ft:o}=this.trial,l=this.ft>o*.9;return l&&this.pr>this.min?(this.pr=this.min,this.trial={pr:a,ft:o,t:2},!0):(this.trial=null,this.slow=this.fast=0,l?(this.hold=this.lock,this.lock*=3,this.pr=a,!0):!1)}return this.ft>21?(this.slow+=t,this.fast=0):this.ft<18.5?(this.fast+=t,this.slow=0):this.slow=this.fast=0,this.slow>1.5&&this.hold<=0&&this.pr>this.min?(this.trial={pr:this.pr,ft:this.ft,t:2.5},this.pr=Math.max(this.min,this.pr*.75),this.slow=0,this.raised&&(this.wait=1/0),this.raised=!1,!0):this.fast>this.wait&&this.pr<this.max?(this.pr=Math.min(this.max,this.pr*1.2),this.fast=0,this.raised=!0,!0):!1}};var Af=0,ah=1,Rf=2;var ta=1,Cf=2,Qs=3,Gi=0,We=1,ai=2,ps=0,tr=1,oh=2,lh=3,ch=4,If=5;var ms=100,Pf=101,Lf=102,Df=103,Nf=104,Uf=200,Ff=201,Of=202,kf=203,hh=204,uh=205,Bf=206,zf=207,Hf=208,Gf=209,Vf=210,Wf=211,Xf=212,qf=213,Yf=214,go=0,xo=1,_o=2,Hs=3,yo=4,vo=5,Mo=6,bo=7,el=0,Zf=1,$f=2,oi=0,fh=1,dh=2,ph=3,mh=4,gh=5,xh=6,_h=7;var yh=300,bi=301,Vi=302,ea=303,na=304,So=1e3,Qn=1001,wo=1002,Se=1003,nl=1004;var vh=1005;var tn=1006,Jf=1007;var gs=1008;var an=1009,Mh=1010,bh=1011,er=1012,il=1013,Xn=1014,vn=1015,qn=1016,sl=1017,rl=1018,xs=1020,Sh=35902,wh=35899,Th=1021,Eh=1022,Yn=1023,ni=1026,li=1027,al=1028,ol=1029,Wi=1030,ll=1031;var cl=1033,ia=33776,sa=33777,ra=33778,aa=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37488,_l=37489,oa=37490,yl=37491,vl=37808,Ml=37809,bl=37810,Sl=37811,wl=37812,Tl=37813,El=37814,Al=37815,Rl=37816,Cl=37817,Il=37818,Pl=37819,Ll=37820,Dl=37821,Nl=36492,Ul=36494,Fl=36495,Ol=36283,kl=36284,la=36285,Bl=36286;var Er=2300,To=2301,po=2302,Jc=2303,Kc=2400,jc=2401,Qc=2402;var Kf=3200;var zl=0,jf=1,Si="",mn="srgb",Ar="srgb-linear",Rr="linear",oe="srgb";var mo=7680;var Qf=519,td=512,ed=513,nd=514,Ah=515,id=516,sd=517,Rh=518,Ch=519,rd=35044,Ih=35048;var Ph="300 es",An=2e3,Gs=2001;function em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nm.Float16Array=Float16Array);function im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=Cr("canvas");return i.style.display="block",i}var Xu={},Vs=null;function Lh(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function od(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=od(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=od(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ti(...i){let t=i.join(" ");t in Xu||(Xu[t]=!0,Ot(...i))}function ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cd={[go]:go,[_o]:Mo,[yo]:yo,[Hs]:vo,[xo]:xo,[Mo]:_o,[bo]:bo,[vo]:Hs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sc=Math.PI/180,Eo=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function sm(i,t){return(i%t+t)%t}function wc(i,t,e){return(1-e)*i+e*t}function Hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function am(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var vt=Bh,$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],h=r[a+0],u=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==h||c!==u||d!==m){let g=l*h+c*u+d*m+f*y;g<0&&(h=-h,u=-u,m=-m,y=-y,g=-g);let _=1-o;if(g<.9995){let M=Math.acos(g),S=Math.sin(M);_=Math.sin(_*M)/S,o=Math.sin(o*M)/S,l=l*_+h*o,c=c*_+u*o,d=d*_+m*o,f=f*_+y*o}else{l=l*_+h*o,c=c*_+u*o,d=d*_+m*o,f=f*_+y*o;let M=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=M,c*=M,d*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+d*f+l*u-c*h,t[e+1]=l*m+d*h+c*f-o*u,t[e+2]=c*m+d*u+o*h-l*f,t[e+3]=d*m-o*f-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),f=o(r/2),h=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"YXZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"ZXY":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"ZYX":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"YZX":this._x=h*d*f+c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f-h*u*m;break;case"XZY":this._x=h*d*f-c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f+h*u*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=n+o+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*d,this.y=n+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var F=zh,Tc=new F,qu=new $e,Hh=class Hh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],u=n[5],m=n[8],y=s[0],g=s[3],_=s[6],M=s[1],S=s[4],x=s[7],b=s[2],R=s[5],p=s[8];return r[0]=a*y+o*M+l*b,r[3]=a*g+o*S+l*R,r[6]=a*_+o*x+l*p,r[1]=c*y+d*M+f*b,r[4]=c*g+d*S+f*R,r[7]=c*_+d*x+f*p,r[2]=h*y+u*M+m*b,r[5]=h*g+u*S+m*R,r[8]=h*_+u*x+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=d*a-o*c,h=o*l-d*r,u=c*r-a*l,m=e*f+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*c-d*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(d*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var zt=Hh,Ec=new zt,Yu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var ee=om();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Cr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var cm=0,Rc=new F,sn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=tn,a=gs,o=Yn,l=an,c=i.DEFAULT_ANISOTROPY,d=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=nr(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=yh;sn.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],m=l[9],y=l[2],g=l[6],_=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(u+1)/2,b=(_+1)/2,R=(d+h)/4,p=(f+y)/4,v=(m+g)/4;return S>x&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=p/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-y)/M,this.z=(h-d)/M,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var fe=Gh,Ro=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tl=class tl{constructor(t,e,n,s,r,a,o,l,c,d,f,h,u,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,f,h,u,m,y,g)}set(t,e,n,s,r,a,o,l,c,d,f,h,u,m,y,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=d,_[10]=f,_[14]=h,_[3]=u,_[7]=m,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*d,u=a*f,m=o*d,y=o*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,u=l*f,m=c*d,y=c*f;e[0]=h+y*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*d,e[9]=-o,e[2]=u*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,u=l*f,m=c*d,y=c*f;e[0]=h-y*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*d,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,u=a*f,m=o*d,y=o*f;e[0]=l*d,e[4]=m*c-u,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,m=o*l,y=o*c;e[0]=l*d,e[4]=y-h*f,e[8]=m*f+u,e[1]=f,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*f+m,e[10]=h-y*f}else if(t.order==="XZY"){let h=a*l,u=a*c,m=o*l,y=o*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+y,e[5]=a*d,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*d,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ri.crossVectors(n,dn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ri.crossVectors(n,dn)),Ri.normalize(),Ba.crossVectors(dn,Ri),s[0]=Ri.x,s[4]=Ba.x,s[8]=dn.x,s[1]=Ri.y,s[5]=Ba.y,s[9]=dn.y,s[2]=Ri.z,s[6]=Ba.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],u=n[13],m=n[2],y=n[6],g=n[10],_=n[14],M=n[3],S=n[7],x=n[11],b=n[15],R=s[0],p=s[4],v=s[8],w=s[12],E=s[1],C=s[5],P=s[9],L=s[13],N=s[2],B=s[6],q=s[10],O=s[14],Y=s[3],W=s[7],Q=s[11],_t=s[15];return r[0]=a*R+o*E+l*N+c*Y,r[4]=a*p+o*C+l*B+c*W,r[8]=a*v+o*P+l*q+c*Q,r[12]=a*w+o*L+l*O+c*_t,r[1]=d*R+f*E+h*N+u*Y,r[5]=d*p+f*C+h*B+u*W,r[9]=d*v+f*P+h*q+u*Q,r[13]=d*w+f*L+h*O+u*_t,r[2]=m*R+y*E+g*N+_*Y,r[6]=m*p+y*C+g*B+_*W,r[10]=m*v+y*P+g*q+_*Q,r[14]=m*w+y*L+g*O+_*_t,r[3]=M*R+S*E+x*N+b*Y,r[7]=M*p+S*C+x*B+b*W,r[11]=M*v+S*P+x*q+b*Q,r[15]=M*w+S*L+x*O+b*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],u=t[14],m=t[3],y=t[7],g=t[11],_=t[15],M=l*u-c*h,S=o*u-c*f,x=o*h-l*f,b=a*u-c*d,R=a*h-l*d,p=a*f-o*d;return e*(y*M-g*S+_*x)-n*(m*M-g*b+_*R)+s*(m*S-y*b+_*p)-r*(m*x-y*R+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],u=t[11],m=t[12],y=t[13],g=t[14],_=t[15],M=e*o-n*a,S=e*l-s*a,x=e*c-r*a,b=n*l-s*o,R=n*c-r*o,p=s*c-r*l,v=d*y-f*m,w=d*g-h*m,E=d*_-u*m,C=f*g-h*y,P=f*_-u*y,L=h*_-u*g,N=M*L-S*P+x*C+b*E-R*w+p*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(o*L-l*P+c*C)*B,t[1]=(s*P-n*L-r*C)*B,t[2]=(y*p-g*R+_*b)*B,t[3]=(h*R-f*p-u*b)*B,t[4]=(l*E-a*L-c*w)*B,t[5]=(e*L-s*E+r*w)*B,t[6]=(g*x-m*p-_*S)*B,t[7]=(d*p-h*x+u*S)*B,t[8]=(a*P-o*E+c*v)*B,t[9]=(n*E-e*P-r*v)*B,t[10]=(m*R-y*x+_*M)*B,t[11]=(f*x-d*R-u*M)*B,t[12]=(o*w-a*C-l*v)*B,t[13]=(e*C-n*w+s*v)*B,t[14]=(y*S-m*b-g*M)*B,t[15]=(d*b-f*S+h*M)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,f=o+o,h=r*c,u=r*d,m=r*f,y=a*d,g=a*f,_=o*f,M=l*c,S=l*d,x=l*f,b=n.x,R=n.y,p=n.z;return s[0]=(1-(y+_))*b,s[1]=(u+x)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(u-x)*R,s[5]=(1-(h+_))*R,s[6]=(g+M)*R,s[7]=0,s[8]=(m+S)*p,s[9]=(g-M)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,d=1/o,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=d,On.elements[5]*=d,On.elements[6]*=d,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,d=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===An)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gs)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===An)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gs)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tl.prototype.isMatrix4=!0;var re=tl,Es=new F,On=new re,hm=new F(0,0,0),um=new F(1,1,1),Ri=new F,Ba=new F,dn=new F,$u=new re,Ju=new $e,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,Ku=new F,As=new $e,mi=new re,za=new F,xr=new F,dm=new F,pm=new $e,ju=new F(1,0,0),Qu=new F(0,1,0),tf=new F(0,0,1),ef={type:"added"},mm={type:"removed"},Rs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Ic=!0,Pc=!0,rn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Vn,n=new $e,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new zt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Pc,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(xr,za,this.up):mi.lookAt(za,xr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(mi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc=t}};rn.DEFAULT_UP=new F(0,1,0);var ei=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),_=this._getHandJoint(c,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=sm(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ee.workingToColorSpace(Ze.copy(this),t),Math.round(jt(Ze.r*255,0,255))*65536+Math.round(jt(Ze.g*255,0,255))*256+Math.round(jt(Ze.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=mn){ee.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(is),kn.s===0&&(kn.h=is.h),is.s===0&&(is.h=kn.h);let n=wc(kn.h,is.h,e),s=wc(kn.s,is.s,e),r=wc(kn.l,is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Wt;Wt.NAMES=hd;var ls=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new F,gi=new F,Dc=new F,xi=new F,Cs=new F,Is=new F,nf=new F,Nc=new F,Uc=new F,Fc=new F,Oc=new fe,kc=new fe,Bc=new fe,Lr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),gi.subVectors(n,e),Dc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(gi),l=Bn.dot(Dc),c=gi.dot(gi),d=gi.dot(Dc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,u=(c*l-o*d)*h,m=(a*d-o*l)*h;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oc.setScalar(0),kc.setScalar(0),Bc.setScalar(0),Oc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),gi.subVectors(t,e),Bn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Bn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Is.subVectors(r,n),Nc.subVectors(t,n);let l=Cs.dot(Nc),c=Is.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let d=Cs.dot(Uc),f=Is.dot(Uc);if(d>=0&&f<=d)return e.copy(s);let h=l*f-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(Cs,a);Fc.subVectors(t,r);let u=Cs.dot(Fc),m=Is.dot(Fc);if(m>=0&&u<=m)return e.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Is,o);let g=d*m-u*f;if(g<=0&&f-d>=0&&u-m>=0)return nf.subVectors(r,s),o=(f-d)/(f-d+(u-m)),e.copy(s).addScaledVector(nf,o);let _=1/(g+y+h);return a=y*_,o=h*_,e.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),Ga.subVectors(this.max,_r),Ps.subVectors(t.a,_r),Ls.subVectors(t.b,_r),Ds.subVectors(t.c,_r),!zc(xm,Ps,Ls,Ds,Ga)))return!1;Ci.subVectors(Ls,Ps),Ii.subVectors(Ds,Ls),ss.subVectors(Ps,Ds);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-ss.z,ss.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,ss.z,0,-ss.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-ss.y,ss.x,0];return zc(e,Ps,Ls,Ds,Ga)?(Va.crossVectors(Ci,Ii),e=[Va.x,Va.y,Va.z],zc(e,Ps,Ls,Ds,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],zn=new F,Ha=new si,Ps=new F,Ls=new F,Ds=new F,Ci=new F,Ii=new F,ss=new F,_r=new F,Ga=new F,Va=new F,rs=new F,xm=[1,0,0,0,1,0,0,0,1];function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),d=n.dot(rs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ie=new F,Wa=new vt,_m=0,Gn=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Dr=class extends Gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends Gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ym=new si,yr=new F,Hc=new F,Li=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Hc)),this.expandByPoint(yr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,En=new re,Gc=new rn,Ns=new F,pn=new si,vr=new si,Kn=new F,Xa=new F,qa=new F,Ne=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(em(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,pn.min),qa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(pn.min,vr.min),qa.addVectors(pn.max,vr.max),pn.expandByPoint(Xa),pn.expandByPoint(qa)):(pn.expandByPoint(vr.min),pn.expandByPoint(vr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Kn.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),Kn.add(Ns)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new F,l[w]=new F;let d=new F,f=new F,h=new F,u=new vt,m=new vt,y=new vt,g=new F,_=new F;function M(w,E,C){c[w]=c[E]=c[C]=1,d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,C),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,C),f.sub(d),h.sub(d),m.sub(u),y.sub(u);let P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(P),_.copy(h).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(P),o[w].add(g),o[E].add(g),o[C].add(g),l[w].add(_),l[E].add(_),l[C].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,E=S.length;w<E;++w){let C=S[w],P=C.start,L=C.count;for(let N=P,B=Math.min(t.count,P+L);N<B;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new F,b=new F,R=new F,p=new F;function v(w){R.fromBufferAttribute(s,w),p.copy(R);let E=o[w];x.copy(E),x.sub(R.multiplyScalar(R.dot(E))).normalize(),x.lengthSq()===0&&(Math.abs(p.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(p,x).normalize()),b.crossVectors(p,E);let P=b.dot(l[w])<0?-1:1;a.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,E=n.count;w<E;++w)c[w]&&v(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,d=new F,f=new F;if(t)for(let h=0,u=t.count;h<u;h+=3){let m=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d),u=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*d;for(let _=0;_<d;_++)h[m++]=c[u++]}return new Gn(h,d,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){let h=c[d],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){let u=c[f];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],f=r[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vc=new F,Mm=new F,bm=new zt,Hn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bm.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,Di=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=tr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new F,Wc=new F,Ya=new F,Za=new F,Io=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),d=Math.abs(1-a*a),f,h,u,m;if(d>0)if(f=a*l-o,h=a*o-l,m=r*d,f>=0)if(h>=-m)if(h<=m){let y=1/d;f*=y,h*=y,u=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wc).addScaledVector(Ya,h),u}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=t.x-a.x,h=t.y-a.y,u=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,_=n.x-a.x,M=n.y-a.y,S=n.z-a.z,x=Math.abs(l),b=Math.abs(c),R=Math.abs(d),p,v,w,E,C,P,L,N,B,q,O,Y;if(x>=b&&x>=R?(w=l,P=f,B=m,Y=_,l>=0?(p=c,v=d,E=h,C=u,L=y,N=g,q=M,O=S):(p=d,v=c,E=u,C=h,L=g,N=y,q=S,O=M)):b>=R?(w=c,P=h,B=y,Y=M,c>=0?(p=d,v=l,E=u,C=f,L=g,N=m,q=S,O=_):(p=l,v=d,E=f,C=u,L=m,N=g,q=_,O=S)):(w=d,P=u,B=g,Y=S,d>=0?(p=l,v=c,E=f,C=h,L=m,N=y,q=_,O=M):(p=c,v=l,E=h,C=f,L=y,N=m,q=M,O=_)),w===0)return null;let W=p/w,Q=v/w,_t=1/w,Mt=E-W*P,Gt=C-Q*P,K=L-W*B,gt=N-Q*B,wt=q-W*Y,Lt=O-Q*Y,xt=wt*gt-Lt*K,Xt=Mt*Lt-Gt*wt,Re=K*Gt-gt*Mt;if(s){if(xt<0||Xt<0||Re<0)return null}else if((xt<0||Xt<0||Re<0)&&(xt>0||Xt>0||Re>0))return null;let Dt=xt+Xt+Re;if(Dt===0)return null;let le=_t*(xt*P+Xt*B+Re*Y);return(Dt>0?le<0:le>0)?null:this.at(le/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sf=new re,as=new Io,$a=new Li,rf=new F,Ja=new F,Ka=new F,ja=new F,af=new F,of=new F,lf=new F,Qa=new vt,to=new vt,eo=new vt,Xc=new fe,no=new fe,cf=new F,io=new F,de=class extends rn{constructor(t=new Ne,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let c=0,d=a.length;c<d;c++){let f=l[c];f!==0&&(Xc.fromBufferAttribute(a[c],e),o?no.addScaledVector(Xc,f):no.addScaledVector(Xc.sub(n),f))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),as.copy(t.ray).recast(t.near),!($a.containsPoint(as.origin)===!1&&(as.intersectSphere($a,rf)===null||as.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),as.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],_=a[g.materialIndex],M=Math.max(g.start,u.start),S=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,b=S;x<b;x+=3){let R=o.getX(x),p=o.getX(x+1),v=o.getX(x+2);s=so(this,_,t,n,c,d,f,R,p,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=m,_=y;g<_;g+=3){let M=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);s=so(this,a,t,n,c,d,f,M,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],_=a[g.materialIndex],M=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,b=S;x<b;x+=3){let R=x,p=x+1,v=x+2;s=so(this,_,t,n,c,d,f,R,p,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=m,_=y;g<_;g+=3){let M=g,S=g+1,x=g+2;s=so(this,a,t,n,c,d,f,M,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wm(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",l,Ka),i.getVertexAttribute("position",c,ja);let d=wm(i,t,e,n,Ja,Ka,ja,cf);if(d){let f=new F;Lr.getBarycoord(cf,Ja,Ka,ja,f),s&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",l,to),i.getVertexAttribute("uv",c,eo),d.uv=new vt().addScaledVector(Qa,f.x).addScaledVector(to,f.y).addScaledVector(eo,f.z)),r&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",l,to),i.getVertexAttribute("uv1",c,eo),d.uv1=new vt().addScaledVector(Qa,f.x).addScaledVector(to,f.y).addScaledVector(eo,f.z)),a&&(i.getVertexAttribute("normal",o,af),i.getVertexAttribute("normal",l,of),i.getVertexAttribute("normal",c,lf),d.normal=new F().addScaledVector(af,f.x).addScaledVector(of,f.y).addScaledVector(lf,f.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Lr.getNormal(Ja,Ka,ja,h.normal),d.face=h,d.barycoord=f}return d}var Ur=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Se,d=Se,f,h){super(null,a,o,l,c,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new re,hf=new re,ro=[],uf=new si,Tm=new re,Mr=new de,br=new Li,qs=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),uf.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(uf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),br.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),hf.multiplyMatrices(n,Us),Mr.matrixWorld=hf,Mr.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=r,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,al,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Li,Em=new vt(.5,.5),ao=new F,Ni=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],h=r[6],u=r[7],m=r[8],y=r[9],g=r[10],_=r[11],M=r[12],S=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,u-d,_-m,b-M).normalize(),s[1].setComponents(c+a,u+d,_+m,b+M).normalize(),s[2].setComponents(c+o,u+f,_+y,b+S).normalize(),s[3].setComponents(c-o,u-f,_-y,b-S).normalize(),n)s[4].setComponents(l,h,g,x).normalize(),s[5].setComponents(c-l,u-h,_-g,b-x).normalize();else if(s[4].setComponents(c-l,u-h,_-g,b-x).normalize(),e===An)s[5].setComponents(c+l,u+h,_+g,b+x).normalize();else if(e===Gs)s[5].setComponents(l,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Em.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ff=new re,Po=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(ff,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends sn{constructor(t=[],e=bi,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends sn{constructor(t,e,n=Xn,s,r,a,o=Se,l=Se,c,d=ni,f=1){if(d!==ni&&d!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kr=class extends Mi{constructor(t,e=Xn,n=bi,s,r,a=Se,o=Se,l,c=ni){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Br=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],f=[],h=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function m(y,g,_,M,S,x,b,R,p,v,w){let E=x/p,C=b/v,P=x/2,L=b/2,N=R/2,B=p+1,q=v+1,O=0,Y=0,W=new F;for(let Q=0;Q<q;Q++){let _t=Q*C-L;for(let Mt=0;Mt<B;Mt++){let Gt=Mt*E-P;W[y]=Gt*M,W[g]=_t*S,W[_]=N,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[_]=R>0?1:-1,d.push(W.x,W.y,W.z),f.push(Mt/p),f.push(1-Q/v),O+=1}}for(let Q=0;Q<v;Q++)for(let _t=0;_t<p;_t++){let Mt=h+_t+B*Q,Gt=h+_t+B*(Q+1),K=h+(_t+1)+B*(Q+1),gt=h+(_t+1)+B*Q;l.push(Mt,Gt,gt),l.push(Gt,K,gt),Y+=6}o.addGroup(u,Y,w),u+=Y,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ys=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,d=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,l.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cs=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],h=[],u=[],m=0,y=[],g=n/2,_=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function M(){let x=new F,b=new F,R=0,p=(e-t)/n;for(let v=0;v<=r;v++){let w=[],E=v/r,C=E*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,N=L*l+o,B=Math.sin(N),q=Math.cos(N);b.x=C*B,b.y=-E*n+g,b.z=C*q,f.push(b.x,b.y,b.z),x.set(B,p,q).normalize(),h.push(x.x,x.y,x.z),u.push(L,1-E),w.push(m++)}y.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let E=y[w][v],C=y[w+1][v],P=y[w+1][v+1],L=y[w][v+1];(t>0||w!==0)&&(d.push(E,C,L),R+=3),(e>0||w!==r-1)&&(d.push(C,P,L),R+=3)}c.addGroup(_,R,0),_+=R}function S(x){let b=m,R=new vt,p=new F,v=0,w=x===!0?t:e,E=x===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*E,0),h.push(0,E,0),u.push(.5,.5),m++;let C=m;for(let P=0;P<=s;P++){let N=P/s*l+o,B=Math.cos(N),q=Math.sin(N);p.x=w*q,p.y=g*E,p.z=w*B,f.push(p.x,p.y,p.z),h.push(0,E,0),R.x=B*.5+.5,R.y=q*.5*E+.5,u.push(R.x,R.y),m++}for(let P=0;P<s;P++){let L=b+P,N=C+P;x===!0?d.push(N,N+1,L):d.push(N+1,N,L),v+=3}c.addGroup(_,v,x===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zs=class i extends cs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new F,x=new F,b=new F;for(let R=0;R<e.length;R+=3)u(e[R+0],S),u(e[R+1],x),u(e[R+2],b),l(S,x,b,M)}function l(M,S,x,b){let R=b+1,p=[];for(let v=0;v<=R;v++){p[v]=[];let w=M.clone().lerp(x,v/R),E=S.clone().lerp(x,v/R),C=R-v;for(let P=0;P<=C;P++)P===0&&v===R?p[v][P]=w:p[v][P]=w.clone().lerp(E,P/C)}for(let v=0;v<R;v++)for(let w=0;w<2*(R-v)-1;w++){let E=Math.floor(w/2);w%2===0?(h(p[v][E+1]),h(p[v+1][E]),h(p[v][E])):(h(p[v][E+1]),h(p[v+1][E+1]),h(p[v+1][E]))}}function c(M){let S=new F;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(M),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function d(){let M=new F;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let x=g(M)/2/Math.PI+.5,b=_(M)/Math.PI+.5;a.push(x,1-b)}m(),f()}function f(){for(let M=0;M<a.length;M+=6){let S=a[M+0],x=a[M+2],b=a[M+4],R=Math.max(S,x,b),p=Math.min(S,x,b);R>.9&&p<.1&&(S<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function u(M,S){let x=M*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function m(){let M=new F,S=new F,x=new F,b=new F,R=new vt,p=new vt,v=new vt;for(let w=0,E=0;w<r.length;w+=9,E+=6){M.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),R.set(a[E+0],a[E+1]),p.set(a[E+2],a[E+3]),v.set(a[E+4],a[E+5]),b.copy(M).add(S).add(x).divideScalar(3);let C=g(b);y(R,E+0,M,C),y(p,E+2,S,C),y(v,E+4,x,C)}}function y(M,S,x,b){b<0&&M.x===1&&(a[S]=M.x-1),x.x===0&&x.z===0&&(a[S]=b/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],h=n[s+1]-d,u=(a-d)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new re;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(jt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*d-u*f+this.aX,c=h*f+u*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends $s{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,u=(o-a)/d-(l-a)/(d+f)+(l-o)/f;h*=d,u*=d,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var df=new F,pf=new F,qc=new Nh,Yc=new Nh,Zc=new Nh,No=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(pf.subVectors(s[0],s[1]).add(s[0]),c=pf);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(df.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=df),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),qc.initNonuniformCatmullRom(c.x,f.x,h.x,d.x,m,y,g),Yc.initNonuniformCatmullRom(c.y,f.y,h.y,d.y,m,y,g),Zc.initNonuniformCatmullRom(c.z,f.z,h.z,d.z,m,y,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,f.x,h.x,d.x,this.tension),Yc.initCatmullRom(c.y,f.y,h.y,d.y,this.tension),Zc.initCatmullRom(c.z,f.z,h.z,d.z,this.tension));return n.set(qc.calc(l),Yc.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Am(i,t){let e=1-i;return e*e*t}function Rm(i,t){return 2*(1-i)*i*t}function Cm(i,t){return i*i*t}function wr(i,t,e,n){return Am(i,t)+Rm(i,e)+Cm(i,n)}function Im(i,t){let e=1-i;return e*e*e*t}function Pm(i,t){let e=1-i;return 3*e*e*i*t}function Lm(i,t){return 3*(1-i)*i*i*t}function Dm(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return Im(i,t)+Pm(i,e)+Lm(i,n)+Dm(i,s)}var zr=class extends _n{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends _n{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y),Tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hr=class extends _n{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends _n{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends _n{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends _n{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y),wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(mf(o,l.x,c.x,d.x,f.x),mf(o,l.y,c.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},gf=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:No,CubicBezierCurve:zr,CubicBezierCurve3:Uo,EllipseCurve:$s,LineCurve:Hr,LineCurve3:Fo,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Oo,SplineCurve:Vr}),ko=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wr=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hr(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gr(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new zr(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $s(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Js=class extends Wr{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wr().fromJSON(s))}return this}};function Nm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ud(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let d=o,f=l;for(let h=e;h<s;h+=e){let u=i[h],m=i[h+1];u<o&&(o=u),m<l&&(l=m),u>d&&(d=u),m>f&&(f=m)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return Xr(r,a,e,o,l,c,0),a}function ud(i,t,e,n,s){let r;if(s===Jm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xf(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(Yr(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||be(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Wm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Fm(i,n,s,r):Um(i)){t.push(l.i,i.i,c.i),Yr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Om(hs(i),t),Xr(i,t,e,n,s,r,2)):a===2&&km(i,t,e,n,s,r):Xr(hs(i),t,e,n,s,r,1);break}}}function Um(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=d&&m.x<=h&&m.y>=f&&m.y<=u&&Sr(s,o,r,l,a,c,m.x,m.y)&&be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,h=a.y,u=Math.min(o,l,c),m=Math.min(d,f,h),y=Math.max(o,l,c),g=Math.max(d,f,h),_=th(u,m,t,e,n),M=th(y,g,t,e,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=_&&x&&x.z<=M;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Sr(o,d,l,f,c,h,S.x,S.y)&&be(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=u&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Sr(o,d,l,f,c,h,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=_;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Sr(o,d,l,f,c,h,S.x,S.y)&&be(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Sr(o,d,l,f,c,h,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Om(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ks(n,s)&&dd(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Yr(e),Yr(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function km(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=pd(a,o);a=hs(a,a.next),l=hs(l,l.next),Xr(a,t,e,n,s,r,0),Xr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ud(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=Hm(s[r],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hm(i,t){let e=Gm(i,t);if(!e)return t;let n=pd(e,i);return hs(n,n.next),hs(e,e.next)}function Gm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,e))return e;do{if(Ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(f<d||f===d&&(e.x>a.x||e.x===a.x&&Vm(a,e)))&&(a=e,d=f)}e=e.next}while(e!==o);return a}function Vm(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Wm(i,t,e,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xm(s)}function Xm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fd(i,t,e,n,s,r,a,o)}function Ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zm(i,t)&&(qr(i,t)&&qr(t,i)&&$m(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Ks(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function dd(i,t,e,n){let s=lo(be(i,t,e)),r=lo(be(i,t,n)),a=lo(be(e,n,i)),o=lo(be(e,n,t));return!!(s!==r&&a!==o||s===0&&oo(i,e,t)||r===0&&oo(i,n,t)||a===0&&oo(e,i,n)||o===0&&oo(e,t,n))}function oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lo(i){return i>0?1:i<0?-1:0}function Zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function $m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pd(i,t){let e=eh(i.i,i.x,i.y),n=eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xf(i,t,e,n){let s=eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nh=class{static triangulate(t,e,n=2){return Nm(t,e,n)}},zs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_f(t),yf(n,t);let a=t.length;e.forEach(_f);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yf(n,e[l]);let o=nh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var us=class i extends Lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,f=t/o,h=e/l,u=[],m=[],y=[],g=[];for(let _=0;_<d;_++){let M=_*h-a;for(let S=0;S<c;S++){let x=S*f-r;m.push(x,-M,0),y.push(0,0,1),g.push(S/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let S=M+c*_,x=M+c*(_+1),b=M+1+c*(_+1),R=M+1+c*_;u.push(S,x,R),u.push(x,b,R)}this.setIndex(u),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],f=t,h=(e-t)/s,u=new F,m=new vt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let _=r+g/n*a;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,d.push(m.x,m.y)}f+=h}for(let y=0;y<s;y++){let g=y*(n+1);for(let _=0;_<n;_++){let M=_+g,S=M,x=M+n+1,b=M+n+2,R=M+1;o.push(S,x,R),o.push(x,b,R)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Zr=class i extends Ne{constructor(t=new Js([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(d){let f=s.length/3,h=d.extractPoints(e),u=h.shape,m=h.holes;zs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,_=m.length;g<_;g++){let M=m[g];zs.isClockWise(M)===!0&&(m[g]=M.reverse())}let y=zs.triangulateShape(u,m);for(let g=0,_=m.length;g<_;g++){let M=m[g];u=u.concat(M)}for(let g=0,_=u.length;g<_;g++){let M=u[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,_=y.length;g<_;g++){let M=y[g],S=M[0]+f,x=M[1]+f,b=M[2]+f;n.push(S,x,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Km(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Km(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wn=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],f=new F,h=new F,u=[],m=[],y=[],g=[];for(let _=0;_<=n;_++){let M=[],S=_/n,x=a+S*o,b=t*Math.cos(x),R=Math.sqrt(t*t-b*b),p=0;_===0&&a===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let w=v/e,E=s+w*r;f.x=-R*Math.cos(E),f.y=b,f.z=R*Math.sin(E),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(w+p,1-S),M.push(c++)}d.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let S=d[_][M+1],x=d[_][M],b=d[_+1][M],R=d[_+1][M+1];(_!==0||a>0)&&u.push(S,x,R),(_!==n-1||l<Math.PI)&&u.push(x,b,R)}this.setIndex(u),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $r=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],f=[],h=new F,u=new F,m=new F;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let _=0;_<=s;_++){let M=_/s*r;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),m.subVectors(u,h).normalize(),d.push(m.x,m.y,m.z),f.push(_/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let _=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,x=(s+1)*y+g;l.push(_,M,x),l.push(M,S,x)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vf(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function vf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var md={clone:_s,merge:Je},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ki=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=t,o=2*e-n;break;case Qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,l=2*n-e;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,_=-h*g+2*h*y-h*m,M=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,S=(-1-u)*g+(1.5+u)*y+.5*m,x=u*g-u*y;for(let b=0;b!==o;++b)r[b]=_*a[d+b]+M*a[c+b]+S*a[l+b]+x*a[f+b];return r}},Vo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),f=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*d;return r}},Wo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let h=o*2,u=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],_=u*h+m*2,M=f[_],S=f[_+1],x=t*h+m*2,b=d[x],R=d[x+1],p=n0(n,e,M,b,s);r[m]=gd(p,y,S,R,g)}return r}};function gd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),co(t.settings)&&(n.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;co(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;co(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&im(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,u=f+n;for(let m=0;m!==n;++m){let y=e[f+m];if(y!==e[h+m]||y!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=To;var zi=class extends yn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Er;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="color";var Yo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="number";var Zo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends yn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Er;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=c.length;f<h;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new Jo,Ko=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fs=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new re,Sf=new F,wf=new F,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new F,uo=new $e,jn=new F,jr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ho,uo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new F,Tf=new vt,Ef=new vt,Ve=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Ef),e.subVectors(Ef,Tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends jo{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=-90,ks=1,js=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Os,ks,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Os,ks,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Os,ks,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Os,ks,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Os,ks,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Os,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qo=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",i0=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",s0="[^"+Fh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",Oh),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),c0=new RegExp("^"+r0+a0+o0+l0+"$"),h0=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],sh=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(e.objectIndex)||fo.includes(s)||fo.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=sh;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var Vh=class Vh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var rh=Vh;function kh(i,t,e,n){let s=u0(n);switch(e){case Th:return i*t;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case xl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case oa:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ol:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case an:case Mh:return{byteLength:1,components:1};case er:case bh:case qn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Xn:case il:case vn:return{byteLength:4,components:1};case Sh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(l,c){let d=l.array,f=l.usage,h=d.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,d,f),l.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=i.HALF_FLOAT;else if(d instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){let f=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,f);else{h.sort(s);let u=0;for(let m=1;m<h.length;m++){let y=h[u],g=h[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,h[u]=g)}h.length=u+1;for(let m=0,y=h.length;m<y;m++){let g=h[m];i.bufferSubData(d,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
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
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:k0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rg,envmap_vertex:$0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Eg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:yx,depth_frag:vx,distance_vert:Mx,distance_frag:bx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ex,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Ix,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:kx,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:Hx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},ua=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ps});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=tn),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new de(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bi||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(i,t,e){return new ua(i,{minFilter:gs,generateMipmaps:t,type:qn,colorSpace:Ar,depthBuffer:e})}function sr(i,t,e){return new ri({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:We,blending:ps,depthTest:!1,depthWrite:!1})}function _d(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yx=256,vd=256,Zx=512,qh=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hl(6/r),16),Yx),o=Math.min(2*a,vd),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xl(a,!1,!1),n.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$x());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bi||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hl(s),vd),Zx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $x(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},hi={basic:{uniforms:Je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([mt.points,mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([mt.common,mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([mt.sprite,mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Je([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Je([mt.lights,mt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};hi.physical={uniforms:Je([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Gl={r:0,b:0,g:0},Jx=new re,zd=new zt;zd.set(-1,0,0,0,1,0,0,0,1);function Kx(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,d=null,f=0,h=null,u=new WeakMap,m=null;function y(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){let p=R.mapping;(p===bi||p===Vi||p===ea||p===na)&&b.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=g(b):R=t.get(R)}return R}function g(b){let R=b.background,p=u.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(b,p));let v=b.backgroundBlurriness;if(p.texture!==R||p.version!==R.pmremVersion||p.blurriness!==v){let w=R.image;if(!(w&&(R.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new qh(i)),p.renderTarget=m.fromTexture(R,v,p.renderTarget),p.texture!==R&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),R.addEventListener("dispose",p.onTextureDispose),p.texture=R),p.version=R.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function _(b){let R=!1,p=y(b);p===null?S(a,o):p&&p.isColor&&(S(p,1),R=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,R){let p=y(R);p&&p.isCubeTexture?(c===void 0&&(c=new de(new Ui(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:_s(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(R.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zd),c.material.toneMapped=ee.getTransfer(p.colorSpace)!==oe,(d!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new de(new Fi(2,2),new ri({name:"BackgroundMaterial",uniforms:_s(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=ee.getTransfer(p.colorSpace)!==oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,R){b.getRGB(Gl,Uh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,R,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,R=1){a.set(b),o=R,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:_,addToRenderList:M,dispose:x}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(C,P,L,N,B){let q=!1,O=f(C,N,L,P);r!==O&&(r=O,c(r.object)),q=u(C,N,L,B),q&&m(C,N,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(C,P,L,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function d(C){return i.deleteVertexArray(C)}function f(C,P,L,N){let B=N.wireframe===!0,q=n[P.id];q===void 0&&(q={},n[P.id]=q);let O=C.isInstancedMesh===!0?C.id:0,Y=q[O];Y===void 0&&(Y={},q[O]=Y);let W=Y[L.id];W===void 0&&(W={},Y[L.id]=W);let Q=W[B];return Q===void 0&&(Q=h(l()),W[B]=Q),Q}function h(C){let P=[],L=[],N=[];for(let B=0;B<e;B++)P[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function u(C,P,L,N){let B=r.attributes,q=P.attributes,O=0,Y=L.getAttributes();for(let W in Y)if(Y[W].location>=0){let _t=B[W],Mt=q[W];if(Mt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function m(C,P,L,N){let B={},q=P.attributes,O=0,Y=L.getAttributes();for(let W in Y)if(Y[W].location>=0){let _t=q[W];_t===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor));let Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),B[W]=Mt,O++}r.attributes=B,r.attributesNum=O,r.index=N}function y(){let C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function g(C){_(C,0)}function _(C,P){let L=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;L[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),B[C]!==P&&(i.vertexAttribDivisor(C,P),B[C]=P)}function M(){let C=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)P[L]!==C[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function S(C,P,L,N,B,q,O){O===!0?i.vertexAttribIPointer(C,P,L,B,q):i.vertexAttribPointer(C,P,L,N,B,q)}function x(C,P,L,N){y();let B=N.attributes,q=L.getAttributes(),O=P.defaultAttributeValues;for(let Y in q){let W=q[Y];if(W.location>=0){let Q=B[Y];if(Q===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let _t=Q.normalized,Mt=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let K=Gt.buffer,gt=Gt.type,wt=Gt.bytesPerElement,Lt=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===il;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Xt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Re=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)_(W.location+Dt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)g(W.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Dt=0;Dt<W.locationSize;Dt++)S(W.location+Dt,Mt/W.locationSize,gt,_t,Xt*wt,(Re+Mt/W.locationSize*Dt)*wt,Lt)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)_(W.location+xt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<W.locationSize;xt++)S(W.location+xt,Mt/W.locationSize,gt,_t,Mt*wt,Mt/W.locationSize*xt*wt,Lt)}}else if(O!==void 0){let _t=O[Y];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(W.location,_t);break;case 3:i.vertexAttrib3fv(W.location,_t);break;case 4:i.vertexAttrib4fv(W.location,_t);break;default:i.vertexAttrib1fv(W.location,_t)}}}}M()}function b(){w();for(let C in n){let P=n[C];for(let L in P){let N=P[L];for(let B in N){let q=N[B];for(let O in q)d(q[O].object),delete q[O];delete N[B]}}delete n[C]}}function R(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let L in P){let N=P[L];for(let B in N){let q=N[B];for(let O in q)d(q[O].object),delete q[O];delete N[B]}}delete n[C.id]}function p(C){for(let P in n){let L=n[P];for(let N in L){let B=L[N];if(B[C.id]===void 0)continue;let q=B[C.id];for(let O in q)d(q[O].object),delete q[O];delete B[C.id]}}}function v(C){for(let P in n){let L=n[P],N=C.isInstancedMesh===!0?C.id:0,B=L[N];if(B!==void 0){for(let q in B){let O=B[q];for(let Y in O)d(O[Y].object),delete O[Y];delete B[q]}delete L[N],Object.keys(L).length===0&&delete n[P]}}}function w(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:R,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Qx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Yn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==an&&p!==vn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Ot("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:R}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{let M=r?0:n,S=M*4,x=_.clippingState||null;l.value=x,x=d(m,h,S,u);for(let b=0;b!==S;++b)x[b]=e[b];_.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let _=u+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let S=0,x=u;S!==y;++S,x+=4)a.copy(f[S]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Md=256,n1=3,i1=20,Hd=256,Gd=16,s1=3,r1=new F,a1=new Wt,ql=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(a1));let g=new js(n,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=m,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,Hl(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===Vi?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),n=Math.log2(t)-n1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=l1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o1(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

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
	`)}function l1(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function c1(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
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
	`)}function h1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===ea||u===na)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new ua(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,m=u===ea||u===na,y=u===bi||u===Vi;if(m||y){let g=e.get(h),_=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new ql(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new ql(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,u){return u===ea?h.mapping=bi:u===na&&(h.mapping=Vi),h}function l(h){let u=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&u++;return u===m}function c(h){let u=h.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(h){let u=h.target;u.removeEventListener("dispose",d);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function u1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function f1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function d(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,S=g.count>=65535?Nr:Dr,x=new S(Math.ceil(M/3)*6,1),b=x.array;if(y!==null){let p=y.array;_=y.version;for(let v=0,w=0;v<M;v+=3){let E=p[v+0],C=p[v+1],P=p[v+2];b[w++]=E,b[w++]=C,b[w++]=C,b[w++]=P,b[w++]=P,b[w++]=E}}else{_=g.version;for(let p=0,v=0;p<M;p+=3){let w=p+0,E=p+1,C=p+2;b[v++]=w,b[v++]=E,b[v++]=E,b[v++]=C,b[v++]=C,b[v++]=w}}x.version=_;let R=r.get(m);R&&t.remove(R),r.set(m,x)}function h(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:h,dispose:u}}function d1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,f*a,u),e.update(h,n,u))}function d(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,u);let y=0;for(let g=0;g<u;g++)y+=h[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function p1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m1(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==f){let w=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;u===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let x=o.attributes.position.count*S,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let R=new Float32Array(x*b*4*f),p=new Ir(R,x,b,f);p.type=vn,p.needsUpdate=!0;let v=S*4;for(let E=0;E<f;E++){let C=g[E],P=_[E],L=M[E],N=x*b*4*E;for(let B=0;B<C.count;B++){let q=B*v;u===!0&&(s.fromBufferAttribute(C,B),R[N+q+0]=s.x,R[N+q+1]=s.y,R[N+q+2]=s.z,R[N+q+3]=0),m===!0&&(s.fromBufferAttribute(P,B),R[N+q+4]=s.x,R[N+q+5]=s.y,R[N+q+6]=s.z,R[N+q+7]=0),y===!0&&(s.fromBufferAttribute(L,B),R[N+q+8]=s.x,R[N+q+9]=s.y,R[N+q+10]=s.z,R[N+q+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new vt(x,b)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function g1(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var x1={[fh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[gh]:"CUSTOM_TONE_MAPPING"};function _1(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Ne;d.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new de(d,f),u=new Qr(-1,1,1,-1,0,1),m=null,y=null,g=!1,_,M=null,S=[],x=!1,b=performance.now();this.setSize=function(R,p){a.setSize(R,p),o!==null&&o.setSize(R,p),l!==null&&l.setSize(R,p);for(let v=0;v<S.length;v++){let w=S[v];w.setSize&&w.setSize(R,p)}},this.setEffects=function(R){S=R,x=S.length>0&&S[0].isRenderPass===!0;let p=a.width,v=a.height;S.length>0&&o===null&&(o=new gn(p,v,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(p,v,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(E=>E.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Mi(p,v),r===!0&&(c.format=li,c.type=xs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let E=0;E<S.length;E++){let C=S[E];C.setSize&&C.setSize(p,v),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(R,p){if(g||R.toneMapping===oi&&S.length===0)return!1;if(M=p,p!==null){let v=p.width,w=p.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return x===!1&&R.setRenderTarget(a),_=R.toneMapping,R.toneMapping=oi,!0},this.hasRenderPass=function(){return x},this.end=function(R){R.toneMapping=_,g=!0;let p=performance.now(),v=(p-b)/1e3;b=p;let w=a,E=o;for(let C=0;C<S.length;C++){let P=S[C];P.enabled!==!1&&(P.render(R,E,w,v),P.needsSwap!==!1&&(w=E,E=E===o?l:o))}if(m!==R.outputColorSpace||y!==R.toneMapping){m=R.outputColorSpace,y=R.toneMapping,f.defines={},ee.getTransfer(m)===oe&&(f.defines.SRGB_TRANSFER="");let C=x1[y];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,R.setRenderTarget(M),R.render(h,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var Vd=new sn,Wd=new Mi(1,1),Xd=new kr(1),qd=new Ir,Yd=new Co,Zd=new Or,bd=[],Sd=[],wd=new Float32Array(16),Td=new Float32Array(9),Ed=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),Fe(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),Fe(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),Fe(e,n)}}function E1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=Ch,i.needsUpdate=!0),i}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(Wd):r=Vd,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yd,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(Xd):r=Zd,e.setTextureCube(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qd,s)}function k1(i){switch(i){case 5126:return y1;case 35664:return v1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return E1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return I1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function B1(i,t){i.uniform1fv(this.addr,t)}function z1(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function H1(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function G1(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function V1(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W1(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X1(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function Y1(i,t){i.uniform2iv(this.addr,t)}function Z1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function Q1(i,t){i.uniform4uiv(this.addr,t)}function t_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$l(Wd):a=Vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function e_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function n_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$l(Xd):a=Zd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function i_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qd,r[a])}function s_(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Ad(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),a=Wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ad(e,c===void 0?new Yh(o,i,t):new Zh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new $h(o),Ad(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);r_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a_=37297,o_=0;function l_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cd=new zt;function c_(i){ee._getMatrix(Cd,ee.workingColorSpace,i);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Id(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l_(i.getShaderSource(t),o)}else return r}function h_(i,t){let e=c_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u_={[fh]:"Linear",[dh]:"Reinhard",[ph]:"Cineon",[mh]:"ACESFilmic",[xh]:"AgX",[_h]:"Neutral",[gh]:"Custom"};function f_(i,t){let e=u_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new F;function d_(){ee.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function m_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ha(i){return i!==""}function Pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(x_,__)}function __(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(y_,v_)}function v_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var M_={[ta]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function b_(i){return M_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[Vi]:"ENVMAP_MODE_REFRACTION"};function w_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[el]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function E_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T_[i.combine]||"ENVMAP_BLENDING_NONE"}function A_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=b_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=w_(e),f=E_(e),h=p_(e),u=m_(r),m=s.createProgram(),y,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ha).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(y=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?f_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),d_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=Jh(a),a=Pd(a,e),a=Ld(a,e),o=Jh(o),o=Pd(o,e),o=Ld(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=_+y+a,S=_+g+o,x=Rd(s,s.VERTEX_SHADER,M),b=Rd(s,s.FRAGMENT_SHADER,S);s.attachShader(m,x),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(b)||"",N=C.trim(),B=P.trim(),q=L.trim(),O=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,b);else{let W=Id(s,x,"vertex"),Q=Id(s,b,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+W+`
`+Q)}else N!==""?Ot("WebGLProgram: Program Info Log:",N):(B===""||q==="")&&(Y=!1);Y&&(E.diagnostics={runnable:O,programLog:N,vertexShader:{log:B,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(x),s.deleteShader(b),p=new ir(s,m),v=g_(s,m)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,a_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=b,this}var R_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=R_++,this.code=t,this.usedTimes=0}};function C_(i){return i===Wi||i===oa||i===la}function I_(i,t,e,n,s,r){let a=new Pr,o=new Kh,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,w,E,C,P){let L=E.fog,N=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||B,q),Y=h[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ot("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,_t=Q!==void 0?Q.length:0,Mt=0;N.morphAttributes.position!==void 0&&(Mt=1),N.morphAttributes.normal!==void 0&&(Mt=2),N.morphAttributes.color!==void 0&&(Mt=3);let Gt,K,gt,wt;if(Y){let pt=hi[Y];Gt=pt.vertexShader,K=pt.fragmentShader}else{Gt=p.vertexShader,K=p.fragmentShader;let pt=o.getVertexShaderStage(p),Zt=o.getFragmentShaderStage(p);o.update(p,pt,Zt),gt=pt.id,wt=Zt.id}let Lt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Xt=C.isInstancedMesh===!0,Re=C.isBatchedMesh===!0,Dt=!!p.map,le=!!p.matcap,xe=!!O,Qt=xe&&O.isPMREMTexture===!0,ze=!!p.aoMap,we=!!p.lightMap,bn=!!p.bumpMap&&p.wireframe===!1,_e=!!p.normalMap,Ln=!!p.displacementMap,He=!!p.emissiveMap,un=!!p.metalnessMap,Sn=!!p.roughnessMap,wn=p.anisotropy>0,k=p.clearcoat>0,Tn=p.diffuseRoughness>0,ye=p.dispersion>0,ve=p.retroreflectivity>0,lt=p.iridescence>0,Le=p.sheen>0,Nt=p.transmission>0,Vt=wn&&!!p.anisotropyMap,I=k&&!!p.clearcoatMap,T=k&&!!p.clearcoatNormalMap,H=k&&!!p.clearcoatRoughnessMap,et=Tn&&!!p.diffuseRoughnessMap,j=lt&&!!p.iridescenceMap,at=lt&&!!p.iridescenceThicknessMap,ct=Le&&!!p.sheenColorMap,$=Le&&!!p.sheenRoughnessMap,J=!!p.specularMap,ot=!!p.specularColorMap,bt=!!p.specularIntensityMap,D=Nt&&!!p.transmissionMap,Z=Nt&&!!p.thicknessMap,nt=!!p.gradientMap,st=!!p.alphaMap,ft=p.alphaTest>0,dt=!!p.alphaHash,Ut=!!p.extensions,it=oi;p.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Yt=Qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Rt={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:Gt,fragmentShader:K,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Re,batchingColor:Re&&C._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&C.instanceColor!==null,instancingMorph:Xt&&C.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Dt,matcap:le,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Yt.length-1:null,envMapSize:Qt?Yt[0].width:null,aoMap:ze,lightMap:we,bumpMap:bn,normalMap:_e,displacementMap:Ln,emissiveMap:He,normalMapObjectSpace:_e&&p.normalMapType===jf,normalMapTangentSpace:_e&&p.normalMapType===zl,packedNormalMap:_e&&p.normalMapType===zl&&C_(p.normalMap.format),metalnessMap:un,roughnessMap:Sn,anisotropy:wn,anisotropyMap:Vt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Tn,diffuseRoughnessMap:et,dispersion:ye,retroreflection:ve,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Le,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:J,specularColorMap:ot,specularIntensityMap:bt,transmission:Nt,transmissionMap:D,thicknessMap:Z,gradientMap:nt,opaque:p.transparent===!1&&p.blending===tr&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:dt,combine:p.combine,mapUv:Dt&&u(p.map.channel),aoMapUv:ze&&u(p.aoMap.channel),lightMapUv:we&&u(p.lightMap.channel),bumpMapUv:bn&&u(p.bumpMap.channel),normalMapUv:_e&&u(p.normalMap.channel),displacementMapUv:Ln&&u(p.displacementMap.channel),emissiveMapUv:He&&u(p.emissiveMap.channel),metalnessMapUv:un&&u(p.metalnessMap.channel),roughnessMapUv:Sn&&u(p.roughnessMap.channel),anisotropyMapUv:Vt&&u(p.anisotropyMap.channel),clearcoatMapUv:I&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:at&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(p.sheenRoughnessMap.channel),specularMapUv:J&&u(p.specularMap.channel),specularColorMapUv:ot&&u(p.specularColorMap.channel),specularIntensityMapUv:bt&&u(p.specularIntensityMap.channel),transmissionMapUv:D&&u(p.transmissionMap.channel),thicknessMapUv:Z&&u(p.thicknessMap.channel),alphaMapUv:st&&u(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||wn),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Dt||st),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&p.map.isVideoTexture===!0&&ee.getTransfer(p.map.colorSpace)===oe,decodeVideoTextureEmissive:He&&p.emissiveMap.isVideoTexture===!0&&ee.getTransfer(p.emissiveMap.colorSpace)===oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ai,flipSided:p.side===We,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ut&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&p.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)v.push(w),v.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(g(v,p),_(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function _(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let v=h[p.type],w;if(v){let E=hi[v];w=md.clone(E.uniforms)}else w=p.uniforms;return w}function S(p,v){let w=d.get(v);return w!==void 0?++w.usedTimes:(w=new A_(i,v,p,s),c.push(w),d.set(v,w)),w}function x(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),d.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:S,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:R}}function P_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,y,g,_){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:u,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:_},i[t]=M):(M.id=h.id,M.object=h,M.geometry=u,M.material=m,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=g,M.group=_),t++,M}function l(h,u,m,y,g,_,M){M.reversedDepth===!0&&(g=-g);let S=o(h,u,m,y,g,_);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(h,u,m,y,g,_){let M=o(h,u,m,y,g,_);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function d(h,u){e.length>1&&e.sort(h||L_),n.length>1&&n.sort(u||Ud),s.length>1&&s.sort(u||Ud)}function f(){for(let h=t,u=i.length;h<u;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function D_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fd,i.set(n,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Wt};break;case"SpotLight":e={position:new F,direction:new F,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F_=0;function O_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k_(i){let t=new N_,e=U_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new re,a=new re;function o(c){let d=0,f=0,h=0,u=0,m=0,y=0,g=0,_=0,M=0,S=0,x=0,b=0,R=0,p=0,v=0,w=0;c.sort(O_);for(let C=0,P=c.length;C<P;C++){let L=c[C],N=L.color,B=L.intensity,q=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=N.r*B,f+=N.g*B,h+=N.b*B;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=O;let _t=W.getViewportCount();for(let Mt=0;Mt<_t;Mt++)n.sunShadowMatrix[y+Mt]=W.getMatrix(Mt),n.sunShadowCascade[y+Mt]=W._cascadeData[Mt];y+=_t,m++}n.sun[u]=Y,u++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=L.shadow.matrix,b++}n.directional[g]=Y,g++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(N).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[M]=Y;let W=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,W.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[M]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=O,p++}M++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(N).multiplyScalar(B),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=Y,S++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=L.shadow.matrix,R++}n.point[_]=Y,_++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(B),Y.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[x]=Y,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.sunLength!==u||E.directionalLength!==g||E.pointLength!==_||E.spotLength!==M||E.rectAreaLength!==S||E.hemiLength!==x||E.numSunShadows!==m||E.numDirectionalShadows!==b||E.numPointShadows!==R||E.numSpotShadows!==p||E.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=S,n.point.length=_,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,E.sunLength=u,E.directionalLength=g,E.pointLength=_,E.spotLength=M,E.rectAreaLength=S,E.hemiLength=x,E.numSunShadows=m,E.numDirectionalShadows=b,E.numPointShadows=R,E.numSpotShadows=p,E.numSpotMaps=v,n.version=F_++)}function l(c,d){let f=0,h=0,u=0,m=0,y=0,g=0,_=d.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let x=c[M];if(x.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(_),f++}else if(x.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),h++}else if(x.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),m++}else if(x.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),a.identity(),r.copy(x.matrixWorld),r.premultiply(_),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(_),u++}else if(x.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Od(i){let t=new k_(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Od(i),t.set(s,[o])):r>=a.length?(o=new Od(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,G_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],V_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],kd=new re,ca=new F,Xh=new F;function W_(i,t,e){let n=new Ni,s=new vt,r=new vt,a=new fe,o=new zo,l=new Ho,c={},d=e.maxTextureSize,f={[Gi]:We,[We]:Gi,[ai]:ai},h=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:z_,fragmentShader:H_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ne;m.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let _=this.type;this.render=function(R,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Cf&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ps),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=_!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=R.length;N<B;N++){let q=R[N],O=q.shadow;if(O===void 0){Ot("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Qs){if(q.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gn(s.x,s.y,{format:Wi,type:qn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Mi(s.x,s.y,vn),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=ni,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Se,O.map.depthTexture.magFilter=Se}else q.isPointLight?(O.map=new ua(s.x),O.map.depthTexture=new kr(s.x,Xn)):(O.map=new gn(s.x,s.y),O.map.depthTexture=new Mi(s.x,s.y,Xn)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=ni,this.type===ta?(O.map.depthTexture.compareFunction=W?Rh:Ah,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Se,O.map.depthTexture.magFilter=Se);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,v);let _t=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let Mt=0;Mt<Q;Mt++){let Gt=O.getCamera(Mt);if(q.isPointLight){let K=O.camera,gt=O.matrix,wt=q.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),ca.setFromMatrixPosition(q.matrixWorld),K.position.copy(ca),Xh.copy(K.position),Xh.add(G_[Mt]),K.up.copy(V_[Mt]),K.lookAt(Xh),K.updateMatrixWorld(),gt.makeTranslation(-ca.x,-ca.y,-ca.z),kd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(kd,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(Mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a)}n=O.getFrustum(Mt),x(p,v,Gt,q,_t,this.type)}O.isPointLightShadow!==!0&&this.type===Qs&&M(O,v),O.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,C)};function M(R,p){let v=t.update(y);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new gn(s.x,s.y,{format:Wi,type:qn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,v,h,y,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,v,u,y,null)}function S(R,p,v,w){let E=null,C=v.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)E=C;else if(E=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=E.uuid,L=p.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let B=N[L];B===void 0&&(B=E.clone(),N[L]=B,p.addEventListener("dispose",b)),E=B}if(E.visible=p.visible,E.wireframe=p.wireframe,w===Qs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=v}return E}function x(R,p,v,w,E,C){if(R.visible===!1)return;if(R.layers.test(E)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&C===Qs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,R.matrixWorld);let N=t.update(R),B=R.material;if(Array.isArray(B)){let q=N.groups;for(let O=0,Y=q.length;O<Y;O++){let W=q[O],Q=B[W.materialIndex];if(Q&&Q.visible){let _t=S(R,Q,w,C);R.onBeforeShadow(i,R,p,v,N,_t,W),i.renderBufferDirect(v,null,N,_t,R,W),R.onAfterShadow(i,R,p,v,N,_t,W)}}}else if(B.visible){let q=S(R,B,w,C);R.onBeforeShadow(i,R,p,v,N,q,null),i.renderBufferDirect(v,null,N,q,R,null),R.onAfterShadow(i,R,p,v,N,q,null)}}let L=R.children;for(let N=0,B=L.length;N<B;N++)x(L[N],p,v,w,E,C)}function b(R){R.target.removeEventListener("dispose",b);for(let v in c){let w=c[v],E=R.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function X_(i,t){function e(){let D=!1,Z=new fe,nt=null,st=new fe(0,0,0,0);return{setMask:function(ft){nt!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){D=ft},setClear:function(ft,dt,Ut,it,Yt){Yt===!0&&(ft*=it,dt*=it,Ut*=it),Z.set(ft,dt,Ut,it),st.equals(Z)===!1&&(i.clearColor(ft,dt,Ut,it),st.copy(Z))},reset:function(){D=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,nt=null,st=null,ft=null;return{setReversed:function(dt){if(Z!==dt){let Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=dt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(dt){dt?xt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(dt){nt!==dt&&!D&&(i.depthMask(dt),nt=dt)},setFunc:function(dt){if(Z&&(dt=cd[dt]),st!==dt){switch(dt){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ft!==dt&&(ft=dt,Z&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,nt=null,st=null,ft=null,Z=!1}}}function s(){let D=!1,Z=null,nt=null,st=null,ft=null,dt=null,Ut=null,it=null,Yt=null;return{setTest:function(Rt){D||(Rt?xt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!D&&(i.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,pt,Zt){(nt!==Rt||st!==pt||ft!==Zt)&&(i.stencilFunc(Rt,pt,Zt),nt=Rt,st=pt,ft=Zt)},setOp:function(Rt,pt,Zt){(dt!==Rt||Ut!==pt||it!==Zt)&&(i.stencilOp(Rt,pt,Zt),dt=Rt,Ut=pt,it=Zt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){Yt!==Rt&&(i.clearStencil(Rt),Yt=Rt)},reset:function(){D=!1,Z=null,nt=null,st=null,ft=null,dt=null,Ut=null,it=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},f={},h={},u=new WeakMap,m=[],y=null,g=!1,_=null,M=null,S=null,x=null,b=null,R=null,p=null,v=new Wt(0,0,0),w=0,E=!1,C=null,P=null,L=null,N=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Y>=2);let Q=null,_t={},Mt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),K=new fe().fromArray(Mt),gt=new fe().fromArray(Gt);function wt(D,Z,nt,st){let ft=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<nt;Ut++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Z+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return dt}let Lt={};Lt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Hs),_e(!1),Ln(ah),xt(i.CULL_FACE),we(ps);function xt(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Xt(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function Re(D,Z){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[D]===Z?!1:(i.bindFramebuffer(D,Z),h[D]=Z,!0)}function Dt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function le(D,Z){let nt=m,st=!1;if(D){nt=u.get(Z),nt===void 0&&(nt=[],u.set(Z,nt));let ft=D.textures;if(nt.length!==ft.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ut=ft.length;dt<Ut;dt++)nt[dt]=i.COLOR_ATTACHMENT0+dt;nt.length=ft.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function xe(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Qt={[ms]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};Qt[Df]=i.MIN,Qt[Nf]=i.MAX;let ze={[Uf]:i.ZERO,[Ff]:i.ONE,[Of]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function we(D,Z,nt,st,ft,dt,Ut,it,Yt,Rt){if(D===ps){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),D!==If){if(D!==_||Rt!==E){if((M!==ms||b!==ms)&&(i.blendEquation(i.FUNC_ADD),M=ms,b=ms),Rt)switch(D){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oh:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}S=null,x=null,R=null,p=null,v.set(0,0,0),w=0,_=D,E=Rt}return}ft=ft||Z,dt=dt||nt,Ut=Ut||st,(Z!==M||ft!==b)&&(i.blendEquationSeparate(Qt[Z],Qt[ft]),M=Z,b=ft),(nt!==S||st!==x||dt!==R||Ut!==p)&&(i.blendFuncSeparate(ze[nt],ze[st],ze[dt],ze[Ut]),S=nt,x=st,R=dt,p=Ut),(it.equals(v)===!1||Yt!==w)&&(i.blendColor(it.r,it.g,it.b,Yt),v.copy(it),w=Yt),_=D,E=!1}function bn(D,Z){D.side===ai?Xt(i.CULL_FACE):xt(i.CULL_FACE);let nt=D.side===We;Z&&(nt=!nt),_e(nt),D.blending===tr&&D.transparent===!1?we(ps):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),un(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function Ln(D){D!==Af?(xt(i.CULL_FACE),D!==P&&(D===ah?i.cullFace(i.BACK):D===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),P=D}function He(D){D!==L&&(O&&i.lineWidth(D),L=D)}function un(D,Z,nt){D?(xt(i.POLYGON_OFFSET_FILL),(N!==Z||B!==nt)&&(N=Z,B=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Xt(i.POLYGON_OFFSET_FILL)}function Sn(D){D?xt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function wn(D){D===void 0&&(D=i.TEXTURE0+q-1),Q!==D&&(i.activeTexture(D),Q=D)}function k(D,Z,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+q-1:nt=Q);let st=_t[nt];st===void 0&&(st={type:void 0,texture:void 0},_t[nt]=st),(st.type!==D||st.texture!==Z)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(D,Z||Lt[D]),st.type=D,st.texture=Z)}function Tn(){let D=_t[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function lt(){try{i.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Le(){try{i.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function at(D,Z){f[D]!==Z&&(i.pixelStorei(D,Z),f[D]=Z)}function ct(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function $(D){gt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function J(D,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let st=nt.get(D);st===void 0&&(st=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,st,st),nt.set(D,st))}function ot(D,Z,nt){let ft=c.get(Z).get(D);l[ft]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},Q=null,_t={},h={},l={},u=new WeakMap,m=[],y=null,g=!1,_=null,M=null,S=null,x=null,b=null,R=null,p=null,v=new Wt(0,0,0),w=0,E=!1,C=null,P=null,L=null,N=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Xt,bindFramebuffer:Re,getBoundFramebuffer:Dt,drawBuffers:le,useProgram:xe,setBlending:we,setMaterial:bn,setFlipSided:_e,setCullFace:Ln,setLineWidth:He,setPolygonOffset:un,setScissorTest:Sn,activeTexture:wn,bindTexture:k,unbindTexture:Tn,compressedTexImage2D:ye,compressedTexImage3D:ve,texImage2D:H,texImage3D:et,pixelStorei:at,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:I,texStorage3D:T,texSubImage2D:lt,texSubImage3D:Le,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Vt,scissor:ct,viewport:$,reset:bt}}function q_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,d=new WeakMap,f=new Set,h,u=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,T){return g?new OffscreenCanvas(I,T):Cr("canvas")}function M(I,T,H){let et=1,j=Vt(I);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let at=Math.floor(et*j.width),ct=Math.floor(et*j.height);h===void 0&&(h=_(at,ct));let $=T?_(at,ct):h;return $.width=at,$.height=ct,$.getContext("2d").drawImage(I,0,0,at,ct),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ct+")."),$}else return"data"in I&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function S(I){return I.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function x(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(I,T,H,et,j,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),H===i.SHORT&&ct&&($=ct.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),T===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),H===i.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),H===i.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),T===i.RGBA){let J=at?Rr:ee.getTransfer(j);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=J===oe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),H===i.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function p(I,T){let H;return I?T===null||T===Xn||T===xs?H=i.DEPTH24_STENCIL8:T===vn?H=i.DEPTH32F_STENCIL8:T===er&&(H=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xn||T===xs?H=i.DEPTH_COMPONENT24:T===vn?H=i.DEPTH_COMPONENT32F:T===er&&(H=i.DEPTH_COMPONENT16),H}function v(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Se&&I.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),y.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function C(I){L(I.target)}function P(I){N(I.target)}function L(I){I.removeEventListener("dispose",C),E(I),q(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&f.delete(I)}function N(I){I.removeEventListener("dispose",P),E(I),Y(I)}function B(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):L(T))}m.clear(),f.clear()}function q(I){let T=n.get(I);if(T.__webglInit===void 0)return;let H=I.source,et=u.get(H);if(et){let j=et[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(I),Object.keys(et).length===0&&u.delete(H)}n.remove(I)}function O(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let H=I.source,et=u.get(H);delete et[T.__cacheKey],a.memory.textures--}function Y(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&L(H),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let at=0;at<T.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[j][at]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=I.textures;for(let j=0,at=et.length;j<at;j++){let ct=n.get(et[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(I)}let W=0;function Q(){W=0}function _t(){return W}function Mt(I){W=I}function Gt(){let I=W;return I>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function K(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function gt(I,T){let H=n.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let et=I.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{we(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function wt(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){we(H,I,T);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Lt(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){we(H,I,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function xt(I,T){let H=n.get(I);if(I.version>0&&H.__version!==I.version){bn(H,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Xt={[So]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},Re={[Se]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[vh]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Jf]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},Dt={[td]:i.NEVER,[Ch]:i.ALWAYS,[ed]:i.LESS,[Ah]:i.LEQUAL,[nd]:i.EQUAL,[Rh]:i.GEQUAL,[id]:i.GREATER,[sd]:i.NOTEQUAL};function le(I,T){let H=T.magFilter,et=T.minFilter;if(T.type===vn&&T.format!==ni&&T.format!==li&&t.has("OES_texture_float_linear")===!1&&((H!==Se||et!==Se&&et!==nl)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Se,et=et!==Se&&et!==tn&&T.mipmaps.length>0?nl:Se),i.texParameteri(I,i.TEXTURE_WRAP_S,Xt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Xt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Xt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Re[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Re[et]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Se||T.minFilter!==vh&&T.minFilter!==gs||T.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),w(T));let et=T.source,j=u.get(et);j===void 0&&(j={},u.set(et,j));let at=K(T);if(at!==I.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[at].usedTimes++;let ct=j[I.__cacheKey];ct!==void 0&&(j[I.__cacheKey].usedTimes--,ct.usedTimes===0&&O(T)),I.__cacheKey=at,I.__webglTexture=j[at].texture}return H}function Qt(I,T,H){return Math.floor(Math.floor(I/H)/T)}function ze(I,T,H,et){let at=I.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,et,T.data);else{at.sort((bt,D)=>bt.start-D.start);let ct=0;for(let bt=1;bt<at.length;bt++){let D=at[ct],Z=at[bt],nt=D.start+D.count,st=Qt(Z.start,T.width,4),ft=Qt(D.start,T.width,4);Z.start<=nt+1&&st===ft&&Qt(Z.start+Z.count-1,T.width,4)===st?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++ct,at[ct]=Z)}at.length=ct+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let bt=0,D=at.length;bt<D;bt++){let Z=at[bt],nt=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),ft=nt%T.width,dt=Math.floor(nt/T.width),Ut=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,ft,dt,Ut,it,H,et,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function we(I,T,H){let et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=i.TEXTURE_3D);let j=xe(I,T),at=T.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+H);let ct=n.get(at);if(at.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=ee.getPrimaries(ee.workingColorSpace),Yt=T.colorSpace===Si?null:ee.getPrimaries(T.colorSpace),Rt=T.colorSpace===Si||it===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=M(T.image,!1,s.maxTextureSize);J=Nt(T,J);let ot=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),D=R(T.internalFormat,ot,bt,T.normalized,T.colorSpace,T.isVideoTexture);le(et,T);let Z,nt=T.mipmaps,st=T.isVideoTexture!==!0,ft=ct.__version===void 0||j===!0,dt=at.dataReady,Ut=v(T,J);if(T.isDepthTexture)D=p(T.format===li,T.type),ft&&(st?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ot,bt,null));else if(T.isDataTexture)if(nt.length>0){st&&ft&&e.texStorage2D(i.TEXTURE_2D,Ut,D,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)Z=nt[it],st?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ot,bt,Z.data):e.texImage2D(i.TEXTURE_2D,it,D,Z.width,Z.height,0,ot,bt,Z.data);T.generateMipmaps=!1}else st?(ft&&e.texStorage2D(i.TEXTURE_2D,Ut,D,J.width,J.height),dt&&ze(T,J,ot,bt)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ot,bt,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){st&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,D,nt[0].width,nt[0].height,J.depth);for(let it=0,Yt=nt.length;it<Yt;it++)if(Z=nt[it],T.format!==Yn)if(ot!==null)if(st){if(dt)if(T.layerUpdates.size>0){let Rt=kh(Z.width,Z.height,T.format,T.type);for(let pt of T.layerUpdates){let Zt=Z.data.subarray(pt*Rt/Z.data.BYTES_PER_ELEMENT,(pt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,pt,Z.width,Z.height,1,ot,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ot,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,D,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ot,bt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,D,Z.width,Z.height,J.depth,0,ot,bt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(i.TEXTURE_2D,Ut,D,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)Z=nt[it],T.format!==Yn?ot!==null?st?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,D,Z.width,Z.height,0,Z.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ot,bt,Z.data):e.texImage2D(i.TEXTURE_2D,it,D,Z.width,Z.height,0,ot,bt,Z.data)}else if(T.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,D,J.width,J.height,J.depth),dt)if(T.layerUpdates.size>0){let it=kh(J.width,J.height,T.format,T.type);for(let Yt of T.layerUpdates){let Rt=J.data.subarray(Yt*it/J.data.BYTES_PER_ELEMENT,(Yt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,J.width,J.height,1,ot,bt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,bt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ot,bt,J.data);else if(T.isData3DTexture)st?(ft&&e.texStorage3D(i.TEXTURE_3D,Ut,D,J.width,J.height,J.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,bt,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ot,bt,J.data);else if(T.isFramebufferTexture){if(ft)if(st)e.texStorage2D(i.TEXTURE_2D,Ut,D,J.width,J.height);else{let it=J.width,Yt=J.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,D,it,Yt,0,ot,bt,null),it>>=1,Yt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),f.add(T),it.onpaint=Zt=>{let Ce=Zt.changedElements;for(let Dn of f)Ce.includes(Dn.image)&&(Dn.needsUpdate=!0)},it.requestPaint();return}let Yt;try{Yt=it.getElementImageDefaultSize(J)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;it.requestPaint();return}let Rt=Math.ceil(Yt.width),pt=Math.ceil(Yt.height);if(Rt===0||pt===0)return;(ft||I.__width!==Rt||I.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Rt,I.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Rt,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&ft){let it=Vt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,D,it.width,it.height)}for(let it=0,Yt=nt.length;it<Yt;it++)Z=nt[it],st?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ot,bt,Z):e.texImage2D(i.TEXTURE_2D,it,D,ot,bt,Z);T.generateMipmaps=!1}else if(st){if(ft){let it=Vt(J);e.texStorage2D(i.TEXTURE_2D,Ut,D,it.width,it.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,bt,J)}else e.texImage2D(i.TEXTURE_2D,0,D,ot,bt,J);S(T)&&T.mipmapsAutoUpdate===!0&&x(et),ct.__version=at.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function bn(I,T,H){if(T.image.length!==6)return;let et=xe(I,T),j=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let at=n.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ct=ee.getPrimaries(ee.workingColorSpace),$=T.colorSpace===Si?null:ee.getPrimaries(T.colorSpace),J=T.colorSpace===Si||ct===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!ot&&!bt?D[pt]=M(T.image[pt],!0,s.maxCubemapSize):D[pt]=bt?T.image[pt].image:T.image[pt],D[pt]=Nt(T,D[pt]);let Z=D[0],nt=r.convert(T.format,T.colorSpace),st=r.convert(T.type),ft=R(T.internalFormat,nt,st,T.normalized,T.colorSpace),dt=T.isVideoTexture!==!0,Ut=at.__version===void 0||et===!0,it=j.dataReady,Yt=v(T,Z);le(i.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(ft=p(T.format===li,T.type),Ut)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,Z.width,Z.height,0,nt,st,null)}else if(ot){dt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,ft,Z.width,Z.height);for(let pt=0;pt<6;pt++){Rt=D[pt].mipmaps;for(let Zt=0;Zt<Rt.length;Zt++){let Ce=Rt[Zt];T.format!==Yn?nt!==null?dt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,0,0,Ce.width,Ce.height,nt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,ft,Ce.width,Ce.height,0,Ce.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,0,0,Ce.width,Ce.height,nt,st,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt,ft,Ce.width,Ce.height,0,nt,st,Ce.data)}}}else{if(Rt=T.mipmaps,dt&&Ut){Rt.length>0&&Yt++;let pt=Vt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(bt){dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,nt,st,D[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,D[pt].width,D[pt].height,0,nt,st,D[pt].data);for(let Zt=0;Zt<Rt.length;Zt++){let Dn=Rt[Zt].image[pt].image;dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,0,0,Dn.width,Dn.height,nt,st,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,ft,Dn.width,Dn.height,0,nt,st,Dn.data)}}else{dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,nt,st,D[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,nt,st,D[pt]);for(let Zt=0;Zt<Rt.length;Zt++){let Ce=Rt[Zt];dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,0,0,nt,st,Ce.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Zt+1,ft,nt,st,Ce.image[pt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),at.__version=j.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _e(I,T,H,et,j,at){let ct=r.convert(H.format,H.colorSpace),$=r.convert(H.type),J=R(H.internalFormat,ct,$,H.normalized,H.colorSpace),ot=n.get(T),bt=n.get(H);if(bt.__renderTarget=T,!ot.__hasExternalTextures){let D=Math.max(1,T.width>>at),Z=Math.max(1,T.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,J,D,Z,T.depth,0,ct,$,null):e.texImage2D(j,at,J,D,Z,0,ct,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,bt.__webglTexture,0,ve(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,bt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(I,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let et=T.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=p(T.stencilBuffer,j),ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(T),at,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(T),at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,I)}else{let et=T.textures;for(let j=0;j<et.length;j++){let at=et[j],ct=r.convert(at.format,at.colorSpace),$=r.convert(at.type),J=R(at.internalFormat,ct,$,at.normalized,at.colorSpace);lt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(T),J,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(I,T,H){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);j.__renderTarget=T;let at=et?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||at.width!==T.width||at.height!==T.height)&&(at.width=T.width,at.height=T.height,T.depthTexture.needsUpdate=!0),et?xt(T.depthTexture,0):gt(T.depthTexture,0);let ct=j.__webglTexture,$=ve(T),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ot=T.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ni)lt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ct,0);else if(T.depthTexture.format===li)lt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(I){let T=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=et}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)He(T.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?He(T.__webglFramebuffer[0],I,0):He(T.__webglFramebuffer,I,0);else if(H){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=i.createRenderbuffer(),Ln(T.__webglDepthbuffer[et],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ln(T.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(I,T,H){let et=n.get(I);T!==void 0&&_e(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&un(I)}function wn(I){let T=I.texture,H=n.get(I),et=n.get(T);I.addEventListener("dispose",P),w(I);let j=I.textures,at=I.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=T.version,a.memory.textures++),at){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[$][J]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ct)for(let $=0,J=j.length;$<J;$++){let ot=n.get(j[$]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let ot=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),D=R(J.internalFormat,ot,bt,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),Z=ve(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)_e(H.__webglFramebuffer[$][J],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else _e(H.__webglFramebuffer[$],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,J=j.length;$<J;$++){let ot=j[$],bt=n.get(ot),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,bt.__webglTexture),le(D,ot),_e(H.__webglFramebuffer,I,ot,i.COLOR_ATTACHMENT0+$,D,0),S(ot)&&x(D)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),le($,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)_e(H.__webglFramebuffer[J],I,T,i.COLOR_ATTACHMENT0,$,J);else _e(H.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,$,0);S(T)?x($):T.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&un(I)}function k(I){let T=I.textures;for(let H=0,et=T.length;H<et;H++){let j=T[H];if(S(j)&&j.mipmapsAutoUpdate===!0){let at=b(I),ct=n.get(j).__webglTexture;e.bindTexture(at,ct),x(at),e.unbindTexture()}}}let Tn=[];function ye(I){if(I.samples>0){if(lt(I)===!1){let T=I.textures,H=I.width,et=I.height,j=i.COLOR_BUFFER_BIT,at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(I),$=T.length>1;if($)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let bt=n.get(T[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,j,i.NEAREST),l===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+ot),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Tn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let bt=n.get(T[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(I){let T=a.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function Nt(I,T){let H=I.colorSpace,et=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ar&&H!==Si&&(ee.getTransfer(H)===oe?(et!==Yn||j!==an)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),T}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=Sn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=lt,this.dispose=B}function Y_(i,t){function e(n,s=Si){let r,a=ee.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===bh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Yn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===oa||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===kl||n===la||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:Z_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,m=null,y=typeof XRWebGLBinding<"u",g=new Qh,_={},M=e.getContextAttributes(),S=null,x=null,b=[],R=[],p=new vt,v=null,w=null,E=new Ve;E.viewport=new fe;let C=new Ve;C.viewport=new fe;let P=[E,C],L=new Qo,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=b[K];return gt===void 0&&(gt=new Xs,b[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=b[K];return gt===void 0&&(gt=new Xs,b[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=b[K];return gt===void 0&&(gt=new Xs,b[K]=gt),gt.getHandSpace()};function q(K){let gt=R.indexOf(K.inputSource);if(gt===-1)return;let wt=b[gt];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<b.length;K++){let gt=R[K];gt!==null&&(R[K]=null,b[K].disconnect(gt))}N=null,B=null,g.reset();for(let K in _)delete _[K];if(t.setRenderTarget(S),u=null,h=null,f=null,s=null,x=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?li:ni,Lt=M.stencil?xs:Xn);let Xt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new gn(h.textureWidth,h.textureHeight,{format:Yn,type:an,depthTexture:new Mi(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new gn(u.framebufferWidth,u.framebufferHeight,{format:Yn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(K){for(let gt=0;gt<K.removed.length;gt++){let wt=K.removed[gt],Lt=R.indexOf(wt);Lt>=0&&(R[Lt]=null,b[Lt].disconnect(wt))}for(let gt=0;gt<K.added.length;gt++){let wt=K.added[gt],Lt=R.indexOf(wt);if(Lt===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=R.length){R.push(wt),Lt=Xt;break}else if(R[Xt]===null){R[Xt]=wt,Lt=Xt;break}if(Lt===-1)break}let xt=b[Lt];xt&&xt.connect(wt)}}function W(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,wt=K.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),L.near=C.near=E.near=gt,L.far=C.far=E.far=wt,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=K.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Lt=K.parent,xt=L.cameras;W(L,Lt);for(let Xt=0;Xt<xt.length;Xt++)W(xt[Xt],Lt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,L,Lt)};function Q(K,gt,wt){wt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Eo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return _[K]};let _t=null;function Mt(K,gt){if(d=gt.getViewerPose(c||a),m=gt,d!==null){let wt=d.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Lt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Dt=0;Dt<wt.length;Dt++){let le=wt[Dt],xe=null;if(u!==null)xe=u.getViewport(le);else{let ze=f.getViewSubImage(h,le);xe=ze.viewport,Dt===0&&(t.setRenderTargetTextures(x,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(x))}let Qt=P[Dt];Qt===void 0&&(Qt=new Ve,Qt.layers.enable(Dt),Qt.viewport=new fe,P[Dt]=Qt),Qt.matrix.fromArray(le.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(le.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(xe.x,xe.y,xe.width,xe.height),Dt===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(Qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Dt=f.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let le=wt[Dt].camera;if(le){let xe=_[le];xe||(xe=new Br,_[le]=xe);let Qt=f.getCameraImage(le);xe.sourceTexture=Qt}}}}for(let wt=0;wt<b.length;wt++){let Lt=R[wt],xt=b[wt];Lt!==null&&xt!==void 0&&xt.update(Lt,gt,c||a)}_t&&_t(K,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let Gt=new Bd;Gt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}},J_=new re,$d=new zt;$d.set(-1,0,0,0,1,0,0,0,1);function K_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Uh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,M,S,x){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),d(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),h(g,_),_.isMeshPhysicalMaterial&&u(g,_,x)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),y(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,M,S):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===We&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===We&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let M=t.get(_),S=M.envMap,x=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($d),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,M,S){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=S*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function d(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function h(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,M){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===We&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function y(g,_){let M=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,t,e,n){let s={},r={};function a(M,S){let x=S.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,S){let x=s[M.id];x===void 0&&(m(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",g));let b=S.program;n.updateUBOMapping(M,b);let R=t.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let S=i.createBuffer(),x=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],x=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,p=x.length;R<p;R++){let v=x[R];if(Array.isArray(v))for(let w=0,E=v.length;w<E;w++)d(v[w],R,w,b);else d(v,R,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,x,b){if(h(M,S,x,b)===!0){let R=M.__offset,p=M.value;if(Array.isArray(p)){let v=0;for(let w=0;w<p.length;w++){let E=p[w],C=y(E,!0);f(E,M.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function f(M,S,x){typeof M=="number"||typeof M=="boolean"?S[x]=M:M.isMatrix3?(S[x]=M.elements[0],S[x+1]=M.elements[1],S[x+2]=M.elements[2],S[x+3]=0,S[x+4]=M.elements[3],S[x+5]=M.elements[4],S[x+6]=M.elements[5],S[x+7]=0,S[x+8]=M.elements[6],S[x+9]=M.elements[7],S[x+10]=M.elements[8],S[x+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-x),x):M.toArray(S,x)}function h(M,S,x,b){let R=M.value,p=S+"_"+x;if(Array.isArray(R)){b[p]===void 0&&(b[p]=[]);let v=b[p],w=!1;for(let E=0;E<R.length;E++)u(R[E],v,E)===!0&&(w=!0);return w}return u(R,b,p)}function u(M,S,x){if(S[x]===void 0)return typeof M=="number"||typeof M=="boolean"?S[x]=M:ArrayBuffer.isView(M)?S[x]=M.slice():S[x]=M.clone(),!0;{let b=S[x];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return S[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function m(M){let S=M.uniforms,x=0,b=16;for(let p=0,v=S.length;p<v;p++){let w=Array.isArray(S[p])?S[p]:[S[p]];for(let E=0,C=w.length;E<C;E++){let P=w[E],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(S[p])||Array.isArray(P.value),B=x;for(let O=0,Y=L.length;O<Y;O++){let W=L[O],Q=y(W,N),_t=x%b,Mt=_t%Q.boundary,Gt=_t+Mt;x+=Mt,Gt!==0&&b-Gt<Q.storage&&(x+=b-Gt),O===0&&(B=x),x+=Q.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((x-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let R=x%b;return R>0&&(x+=b-R),M.__size=x,M.__cache={},this}function y(M,S){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(M){let S=M.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:_}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function ty(){return ci===null&&(ci=new Ur(Q_,16,16,Wi,qn),ci.name="DFG_LUT",ci.minFilter=tn,ci.magFilter=tn,ci.wrapS=Qn,ci.wrapT=Qn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Yl=class{constructor(t={}){let{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=an}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=u,g=new Set([cl,ll,ol]),_=new Set([an,Xn,er,xs,sl,rl]),M=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,R=null,p=[],v=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,L=null,N=null,B=null;this._outputColorSpace=mn;let q=0,O=0,Y=null,W=-1,Q=null,_t=new fe,Mt=new fe,Gt=null,K=new Wt(0),gt=0,wt=e.width,Lt=e.height,xt=1,Xt=null,Re=null,Dt=new fe(0,0,wt,Lt),le=new fe(0,0,wt,Lt),xe=!1,Qt=new Ni,ze=new Po,we=!1,bn=!1,_e=new re,Ln=new F,He=new fe,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function wn(){return Y===null?xt:1}let k=n;function Tn(A,U){return e.getContext(A,U)}let ye,ve,lt,Le,Nt,Vt,I,T,H,et,j,at,ct,$,J,ot,bt,D,Z,nt,st,ft,dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),k===null){let U="webgl2";if(k=Tn(U,A),k===null)throw Tn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ft("WebGLRenderer: "+A.message),A}function Ut(){ye=new u1(k),ye.init(),st=new Y_(k,ye),ve=new t1(k,ye,t,st),lt=new X_(k,ye),ve.reversedDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),N=k.createFramebuffer(),B=k.createFramebuffer(),Le=new p1(k),Nt=new P_,Vt=new q_(k,ye,lt,Nt,ve,st,Le),I=new h1(E),T=new d0(k),ft=new jx(k,T),H=new f1(k,T,Le,ft),et=new g1(k,H,T,ft,Le),D=new m1(k,ve,Vt),J=new e1(Nt),j=new I_(E,I,ye,ve,ft,J),at=new K_(E,Nt),ct=new D_,$=new B_(ye),bt=new Kx(E,I,lt,et,m,l),ot=new W_(E,et,ve),dt=new j_(k,Le,ve,lt),Z=new Qx(k,ye,Le),nt=new d1(k,ye,Le),Le.programs=j.programs,E.capabilities=ve,E.extensions=ye,E.properties=Nt,E.renderLists=ct,E.shadowMap=ot,E.state=lt,E.info=Le}y!==an&&(w=new _1(y,e.width,e.height,o,s,r));let it=new tu(E,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A===void 0||A===xt||(xt=A,this.setSize(wt,Lt,!1))},this.getSize=function(A){return A.set(wt,Lt)},this.setSize=function(A,U,X=!0){if(it.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Lt=U,e.width=Math.floor(A*xt),e.height=Math.floor(U*xt),X===!0&&(e.style.width=A+"px",e.style.height=U+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(wt*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(A,U,X){wt=A,Lt=U,xt=X,e.width=Math.floor(A*X),e.height=Math.floor(U*X),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===an){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(_t)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,U,X,G){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,U,X,G),lt.viewport(_t.copy(Dt).multiplyScalar(wn()).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,U,X,G){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,U,X,G),lt.scissor(Mt.copy(le).multiplyScalar(wn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(A){lt.setScissorTest(xe=A)},this.setOpaqueSort=function(A){Xt=A},this.setTransparentSort=function(A){Re=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,X=!0){let G=0;if(A){let V=!1;if(Y!==null){let ht=Y.texture.format;V=g.has(ht)}if(V){let ht=Y.texture.type,Tt=_.has(ht),ut=bt.getClearColor(),yt=bt.getClearAlpha(),It=ut.r,Bt=ut.g,te=ut.b;Tt?(M[0]=It,M[1]=Bt,M[2]=te,M[3]=yt,k.clearBufferuiv(k.COLOR,0,M)):(S[0]=It,S[1]=Bt,S[2]=te,S[3]=yt,k.clearBufferiv(k.COLOR,0,S))}else G|=k.COLOR_BUFFER_BIT}U&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),w!==null&&w.dispose(),bt.dispose(),ct.dispose(),$.dispose(),Vt.dispose(),Nt.dispose(),I.dispose(),et.dispose(),H.dispose(),ft.dispose(),dt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Cu),it.removeEventListener("sessionend",Iu),Qi.stop()};function Yt(A){A.preventDefault(),Lh("WebGLRenderer: Context Lost."),C=!0}function Rt(){Lh("WebGLRenderer: Context Restored."),C=!1;let A=Le.autoReset,U=ot.enabled,X=ot.autoUpdate,G=ot.needsUpdate,V=ot.type;Ut(),Le.autoReset=A,ot.enabled=U,ot.autoUpdate=X,ot.needsUpdate=G,ot.type=V}function pt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){let U=A.target;U.removeEventListener("dispose",Zt),Ce(U)}function Ce(A){Dn(A),Nt.remove(A)}function Dn(A){let U=Nt.get(A).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,X,G,V,ht){U===null&&(U=un);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ut=$p(A,U,X,G,V);lt.setMaterial(G,Tt);let yt=X.index,It=1;if(G.wireframe===!0){if(yt=H.getWireframeAttribute(X),yt===void 0)return;It=2}let Bt=X.drawRange,te=X.attributes.position,At=Bt.start*It,Kt=(Bt.start+Bt.count)*It;ht!==null&&(At=Math.max(At,ht.start*It),Kt=Math.min(Kt,(ht.start+ht.count)*It)),yt!==null?(At=Math.max(At,0),Kt=Math.min(Kt,yt.count)):te!=null&&(At=Math.max(At,0),Kt=Math.min(Kt,te.count));let Te=Kt-At;if(Te<0||Te===1/0)return;ft.setup(V,G,ut,X,yt);let ue,he=Z;if(yt!==null&&(ue=T.get(yt),he=nt,he.setIndex(ue)),V.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*wn()),he.setMode(k.LINES)):he.setMode(k.TRIANGLES);else if(V.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),lt.setLineWidth(Xe*wn()),V.isLineSegments?he.setMode(k.LINES):V.isLineLoop?he.setMode(k.LINE_LOOP):he.setMode(k.LINE_STRIP)}else V.isPoints?he.setMode(k.POINTS):V.isSprite&&he.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))he.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Xe=V._multiDrawStarts,Et=V._multiDrawCounts,je=V._multiDrawCount,ae=yt?T.get(yt).bytesPerElement:1,ts=Nt.get(G).currentProgram.getUniforms();for(let qe=0;qe<je;qe++)ts.setValue(k,"_gl_DrawID",qe),he.render(Xe[qe]/ae,Et[qe])}else if(V.isInstancedMesh)he.renderInstances(At,Te,V.count);else if(X.isInstancedBufferGeometry){let Xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,Xe);he.renderInstances(At,Te,Et)}else he.render(At,Te)};function Ru(A,U,X,G){P!==null&&A.isNodeMaterial&&P.setObject(G,A),we===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,mr(A,U,G),A.side=Gi,A.needsUpdate=!0,mr(A,U,G),A.side=ai):mr(A,U,G)}this.compile=function(A,U,X=null){X===null&&(X=A),P!==null&&P.renderStart(A,U,X),R=$.get(X),R.init(U),v.push(R),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),A!==X&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),R.setupLights(),P!==null&&P.updateLights(R.state.lightsArray),bn=this.localClippingEnabled,we=J.init(this.clippingPlanes,bn),we===!0&&J.setGlobalState(this.clippingPlanes,U),P!==null&&ot.render(R.state.shadowsArray,X,U);let G=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ht=V.material;if(ht)if(Array.isArray(ht))for(let Tt=0;Tt<ht.length;Tt++){let ut=ht[Tt];Ru(ut,X,U,V),G.add(ut)}else Ru(ht,X,U,V),G.add(ht)}),R=v.pop(),P!==null&&P.renderEnd(),G},this.compileAsync=function(A,U,X=null){let G=this.compile(A,U,X);return new Promise(V=>{function ht(){if(G.forEach(function(Tt){let yt=Nt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&G.delete(Tt)}),G.size===0){V(A);return}setTimeout(ht,10)}ye.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let vc=null;function Yp(A){vc&&vc(A)}function Cu(){Qi.stop()}function Iu(){Qi.start()}let Qi=new Bd;Qi.setAnimationLoop(Yp),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(A){vc=A,it.setAnimationLoop(A),A===null?Qi.stop():Qi.start()},it.addEventListener("sessionstart",Cu),it.addEventListener("sessionend",Iu),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(A,U);let X=it.enabled===!0&&it.isPresenting===!0,G=w!==null&&(Y===null||X)&&w.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,U,Y),R=$.get(A,v.length),R.init(U),R.state.textureUnits=Vt.getTextureUnits(),v.push(R),_e.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ze.setFromArrayCamera(U):Qt.setFromProjectionMatrix(_e,An,U.reversedDepth),bn=this.localClippingEnabled,we=J.init(this.clippingPlanes,bn),b=ct.get(A,p.length),b.init(),p.push(b),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=E.xr.getDepthSensingMesh();Tt!==null&&Mc(Tt,U,-1/0,E.sortObjects)}Mc(A,U,0,E.sortObjects),b.finish(),P!==null&&P.updateLights(R.state.lightsArray),E.sortObjects===!0&&b.sort(Xt,Re),Sn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Sn&&bt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&J.beginShadows();let V=R.state.shadowsArray;if(ot.render(V,A,U),we===!0&&J.endShadows(),(G&&w.hasRenderPass())===!1){let Tt=b.opaque,ut=b.transmissive;if(R.setupLights(),U.isArrayCamera){let yt=U.cameras;if(ut.length>0)for(let It=0,Bt=yt.length;It<Bt;It++){let te=yt[It];Lu(Tt,ut,A,te)}Sn&&bt.render(A);for(let It=0,Bt=yt.length;It<Bt;It++){let te=yt[It];Pu(b,A,te,te.viewport)}}else ut.length>0&&Lu(Tt,ut,A,U),Sn&&bt.render(A),Pu(b,A,U)}Y!==null&&O===0&&(Vt.updateMultisampleRenderTarget(Y),Vt.updateRenderTargetMipmap(Y)),G&&w.end(E),A.isScene===!0&&A.onAfterRender(E,A,U),ft.resetDefaultState(),W=-1,Q=null,v.pop(),v.length>0?(R=v[v.length-1],Vt.setTextureUnits(R.state.textureUnits),we===!0&&J.setGlobalState(E.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,P!==null&&P.renderEnd()};function Mc(A,U,X,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Tt=U.isArrayCamera?ze:Qt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){G&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let ut=et.update(A),yt=A.material;yt.visible&&b.push(A,ut,yt,X,He.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Tt=U.isArrayCamera?ze:Qt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){let ut=et.update(A),yt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),He.copy(ut.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(yt)){let It=ut.groups;for(let Bt=0,te=It.length;Bt<te;Bt++){let At=It[Bt],Kt=yt[At.materialIndex];Kt&&Kt.visible&&b.push(A,ut,Kt,X,He.z,At,U)}}else yt.visible&&b.push(A,ut,yt,X,He.z,null,U)}}}let ht=A.children;for(let Tt=0,ut=ht.length;Tt<ut;Tt++)Mc(ht[Tt],U,X,G)}function Pu(A,U,X,G){let{opaque:V,transmissive:ht,transparent:Tt}=A;R.setupLightsView(X),we===!0&&J.setGlobalState(E.clippingPlanes,X),G&&lt.viewport(_t.copy(G)),V.length>0&&La(V,U,X),ht.length>0&&La(ht,U,X),Tt.length>0&&La(Tt,U,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Lu(A,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[G.id]===void 0){let At=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[G.id]=new gn(1,1,{generateMipmaps:!0,type:At?qn:an,minFilter:gs,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ht=R.state.transmissionRenderTarget[G.id],Tt=G.viewport||_t;ht.setSize(Tt.z*E.transmissionResolutionScale,Tt.w*E.transmissionResolutionScale);let ut=E.getRenderTarget(),yt=E.getActiveCubeFace(),It=E.getActiveMipmapLevel();E.setRenderTarget(ht),E.getClearColor(K),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),Sn&&bt.render(X);let Bt=E.toneMapping;E.toneMapping=oi;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),R.setupLightsView(G),we===!0&&J.setGlobalState(E.clippingPlanes,G),La(A,X,G),Vt.updateMultisampleRenderTarget(ht),Vt.updateRenderTargetMipmap(ht),ye.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Kt=0,Te=U.length;Kt<Te;Kt++){let ue=U[Kt],{object:he,geometry:Xe,material:Et,group:je}=ue;if(Et.side===ai&&he.layers.test(G.layers)){let ae=Et.side;Et.side=We,Et.needsUpdate=!0,Du(he,X,G,Xe,Et,je),Et.side=ae,Et.needsUpdate=!0,At=!0}}At===!0&&(Vt.updateMultisampleRenderTarget(ht),Vt.updateRenderTargetMipmap(ht))}E.setRenderTarget(ut,yt,It),E.setClearColor(K,gt),te!==void 0&&(G.viewport=te),E.toneMapping=Bt}function La(A,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ht=A.length;V<ht;V++){let Tt=A[V],{object:ut,geometry:yt,group:It}=Tt,Bt=Tt.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),ut.layers.test(X.layers)&&Du(ut,U,X,yt,Bt,It)}}function Du(A,U,X,G,V,ht){P!==null&&V.isNodeMaterial&&P.setObject(A,V),A.onBeforeRender(E,U,X,G,V,ht),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(E,U,X,G,A,ht),V.transparent===!0&&V.side===ai&&V.forceSinglePass===!1?(V.side=We,V.needsUpdate=!0,E.renderBufferDirect(X,U,G,V,A,ht),V.side=Gi,V.needsUpdate=!0,E.renderBufferDirect(X,U,G,V,A,ht),V.side=ai):E.renderBufferDirect(X,U,G,V,A,ht),A.onAfterRender(E,U,X,G,V,ht)}function Nu(A){let U=0;for(let X of A)X.texture!==null&&U++;return U}function mr(A,U,X){U.isScene!==!0&&(U=un);let G=Nt.get(A),V=R.state.lights,ht=R.state.shadowsArray,Tt=V.state.version,ut=j.getParameters(A,V.state,ht,U,X,R.state.lightProbeGridArray),yt=j.getProgramCacheKey(ut),It=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Bt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=I.get(A.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",Zt),It=new Map,G.programs=It,G.programVariants=new Map);let te=It.get(yt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===Tt)return Fu(A,ut),te}else ut.uniforms=j.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,X,ut),A.onBeforeCompile(ut,E),te=j.acquireProgram(ut,yt),It.set(yt,te),G.uniforms=ut.uniforms;let At=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=J.uniform),Fu(A,ut),G.needsLights=Kp(A),G.lightsStateVersion=Tt,G.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Nu(R.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function Zp(A,U,X,G,V){let ht=Nt.get(A),Tt=ht.currentProgram.id+","+G+","+V,ut=ht.programVariants.get(Tt);return ut===void 0?(ut=mr(A,U,X),ht.programVariants.set(Tt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=G,ht.toneMapping=V),ut}function Uu(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=ir.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Fu(A,U){let X=Nt.get(A);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function $p(A,U,X,G,V){U.isScene!==!0&&(U=un),Vt.resetTextureUnits();let ht=U.fog,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,ut=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ee.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=I.get(G.envMap||Tt,yt),Bt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,te=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!X.morphAttributes.position,Kt=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,ue=oi;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ue=E.toneMapping);let he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xe=he!==void 0?he.length:0,Et=Nt.get(G),je=R.state.lights;if(we===!0&&(bn===!0||A!==Q)){let me=A===Q&&G.id===W;J.setState(G,A,me)}let ae=!1,ts=!1;G.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==je.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==It||G.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Bt||Et.vertexTangents!==te||Et.morphTargets!==At||Et.morphNormals!==Kt||Et.morphColors!==Te||Et.morphTargetsCount!==Xe||Et.numLightProbeGrids!==Nu(R.state.lightProbeGridArray)?ae=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==ue)&&(ts=!0):(ae=!0,Et.__version=G.version);let qe=Et.currentProgram;(ae===!0||ts===!0)&&(qe=ts===!0?Zp(G,U,V,ut,ue):mr(G,U,V),P&&G.isNodeMaterial&&P.onUpdateProgram(G,qe,Et));let Da=!1,Ai=!1,es=!1,ie=qe.getUniforms(),Be=Et.uniforms;if(lt.useProgram(qe.program)&&(Da=!0,Ai=!0,es=!0),G.id!==W&&(W=G.id,Ai=!0),Da||Q!==A){lt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ie.setValue(k,"projectionMatrix",A.projectionMatrix),ie.setValue(k,"viewMatrix",A.matrixWorldInverse);let De=ie.map.cameraPosition;De!==void 0&&De.setValue(k,Ln.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&ie.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ie.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Ai=!0,es=!0)}if(Et.needsLights&&(je.state.sunShadowMap.length>0&&ie.setValue(k,"sunShadowMap",je.state.sunShadowMap,Vt),je.state.directionalShadowMap.length>0&&ie.setValue(k,"directionalShadowMap",je.state.directionalShadowMap,Vt),je.state.spotShadowMap.length>0&&ie.setValue(k,"spotShadowMap",je.state.spotShadowMap,Vt),je.state.pointShadowMap.length>0&&ie.setValue(k,"pointShadowMap",je.state.pointShadowMap,Vt)),V.isSkinnedMesh){ie.setOptional(k,V,"bindMatrix"),ie.setOptional(k,V,"bindMatrixInverse");let me=V.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ie.setValue(k,"boneTexture",me.boneTexture,Vt))}V.isBatchedMesh&&(ie.setOptional(k,V,"batchingTexture"),ie.setValue(k,"batchingTexture",V._matricesTexture,Vt),ie.setOptional(k,V,"batchingIdTexture"),ie.setValue(k,"batchingIdTexture",V._indirectTexture,Vt),ie.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&ie.setValue(k,"batchingColorTexture",V._colorsTexture,Vt));let Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&D.update(V,X,qe),(Ai||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,ie.setValue(k,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Be.envMapIntensity.value=U.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=ty()),Ai){if(ie.setValue(k,"toneMappingExposure",E.toneMappingExposure),Et.needsLights&&Jp(Be,es),ht&&G.fog===!0&&at.refreshFogUniforms(Be,ht),at.refreshMaterialUniforms(Be,G,xt,Lt,R.state.transmissionRenderTarget[A.id]),Et.needsLights&&Et.numLightProbeGrids>0){let me=x,De=0;for(let Jn of R.state.lightProbeGridArray)Jn.texture!==null&&(me.textures[De]=Jn.texture,me.min[De]=Jn.boundingBox.min,me.max[De]=Jn.boundingBox.max,me.resolution[De]=Jn.resolution,me.intensity[De]=Jn.intensity,De++);for(let Jn in me)me[Jn].length=De;Be.probesSH.value=me.textures,Be.probesMin.value=me.min,Be.probesMax.value=me.max,Be.probesResolution.value=me.resolution,Be.probesIntensity.value=me.intensity}ir.upload(k,Uu(Et),Be,Vt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ir.upload(k,Uu(Et),Be,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ie.setValue(k,"center",V.center),ie.setValue(k,"modelViewMatrix",V.modelViewMatrix),ie.setValue(k,"normalMatrix",V.normalMatrix),ie.setValue(k,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let me=G.uniformsGroups;for(let De=0,Jn=me.length;De<Jn;De++){let ku=me[De];dt.update(ku,qe),dt.bind(ku,qe)}}return qe}function Jp(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Kp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,U,X){let G=Nt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=U,Nt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let X=Nt.get(A);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,X=0){Y=A,q=U,O=X;let G=null,V=!1,ht=!1;if(A){let ut=Nt.get(A);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),_t.copy(A.viewport),Mt.copy(A.scissor),Gt=A.scissorTest,lt.viewport(_t),lt.scissor(Mt),lt.setScissorTest(Gt),W=-1;return}else if(ut.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(ut.__hasExternalTextures)Vt.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(ut.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let yt=A.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let It=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[U])?G=It[U][X]:G=It[U],V=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?G=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[X]:G=It,_t.copy(A.viewport),Mt.copy(A.scissor),Gt=A.scissorTest}else _t.copy(Dt).multiplyScalar(xt).round(),Mt.copy(le).multiplyScalar(xt).round(),Gt=xe;if(X!==0&&(G=L),lt.bindFramebuffer(k.FRAMEBUFFER,G)&&lt.drawBuffers(A,G),lt.viewport(_t),lt.scissor(Mt),lt.setScissorTest(Gt),V){let ut=Nt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,X)}else if(ht){let ut=U;for(let yt=0;yt<A.textures.length;yt++){let It=Nt.get(A.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,It.__webglTexture,X,ut)}}else if(A!==null&&X!==0){let ut=Nt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,X)}W=-1};function Ou(A){let U=Nt.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=ve.textureFormatReadable(A.format),U.__typeReadable=ve.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,X,G,V,ht,Tt,ut=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let It=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,yt);try{let Bt=A.textures[ut],te=Bt.format,At=Bt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Kt=Ou(Bt);if(Kt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&X>=0&&X<=A.height-V&&k.readPixels(U,X,G,V,st.convert(te),st.convert(At),ht)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,U,X,G,V,ht,Tt,ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(U>=0&&U<=A.width-G&&X>=0&&X<=A.height-V){let It=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,yt);let Bt=A.textures[ut],te=Bt.format,At=Bt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Kt=Ou(Bt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Te),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(U,X,G,V,st.convert(te),st.convert(At),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,It);let ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ld(k,ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Te),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Te),k.deleteSync(ue),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,X=0){let G=Math.pow(2,-X),V=Math.floor(A.image.width*G),ht=Math.floor(A.image.height*G),Tt=U!==null?U.x:0,ut=U!==null?U.y:0;Vt.setTexture2D(A,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Tt,ut,V,ht),lt.unbindTexture()},this.copyTextureToTexture=function(A,U,X=null,G=null,V=0,ht=0){let Tt,ut,yt,It,Bt,te,At,Kt,Te,ue=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(X!==null)Tt=X.max.x-X.min.x,ut=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Bt=X.min.y,te=X.isBox3?X.min.z:0;else{let ie=Math.pow(2,-V);Tt=Math.floor(A.width*ie),ut=Math.floor(A.height*ie),A.isDataArrayTexture?yt=ue.depth:A.isData3DTexture?yt=Math.floor(ue.depth*ie):yt=1,It=0,Bt=0,te=0}G!==null?(At=G.x,Kt=G.y,Te=G.z):(At=0,Kt=0,Te=0);let he=st.convert(U.format),Xe=st.convert(U.type),Et;U.isData3DTexture?(Vt.setTexture3D(U,0),Et=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Vt.setTexture2DArray(U,0),Et=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(U,0),Et=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let je=lt.getParameter(k.UNPACK_ROW_LENGTH),ae=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),ts=lt.getParameter(k.UNPACK_SKIP_PIXELS),qe=lt.getParameter(k.UNPACK_SKIP_ROWS),Da=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,ue.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Bt),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,te);let Ai=A.isDataArrayTexture||A.isData3DTexture,es=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ie=Nt.get(A),Be=Nt.get(U),Nn=Nt.get(ie.__renderTarget),me=Nt.get(Be.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let De=0;De<yt;De++)Ai&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,V,te+De),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(U).__webglTexture,ht,Te+De)),k.blitFramebuffer(It,Bt,It+Tt,Bt+ut,At,Kt,At+Tt,Kt+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Nt.has(A)){let ie=Nt.get(A),Be=Nt.get(U);lt.bindFramebuffer(k.READ_FRAMEBUFFER,N),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Nn=0;Nn<yt;Nn++)Ai?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ie.__webglTexture,V,te+Nn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ie.__webglTexture,V),es?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.__webglTexture,ht,Te+Nn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Be.__webglTexture,ht),V!==0?k.blitFramebuffer(It,Bt,It+Tt,Bt+ut,At,Kt,At+Tt,Kt+ut,k.COLOR_BUFFER_BIT,k.NEAREST):es?k.copyTexSubImage3D(Et,ht,At,Kt,Te+Nn,It,Bt,Tt,ut):k.copyTexSubImage2D(Et,ht,At,Kt,It,Bt,Tt,ut);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else es?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Et,ht,At,Kt,Te,Tt,ut,yt,he,Xe,ue.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,ht,At,Kt,Te,ue.width,ue.height,yt,he,ue.data):k.texSubImage3D(Et,ht,At,Kt,Te,Tt,ut,yt,he,Xe,ue):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ht,At,Kt,Tt,ut,he,Xe,ue.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ht,At,Kt,ue.width,ue.height,he,ue.data):k.texSubImage2D(k.TEXTURE_2D,ht,At,Kt,Tt,ut,he,Xe,ue);lt.pixelStorei(k.UNPACK_ROW_LENGTH,je),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,ts),lt.pixelStorei(k.UNPACK_SKIP_ROWS,qe),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,Da),ht===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),lt.unbindTexture()},this.resetState=function(){q=0,O=0,Y=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Kl=["C","B","A","S"],wi=["#58d66d","#3fa9ff","#c86bff","#ffc928"],Ae=["#2f8dff","#ff4b4b"],eu=["Bleus","Rouges"];var fa=i=>130+i*85,nu=[30,120,270,750],Kd=[80,160,320,800],jd=120,Ct=[{n:"Chevalier",rk:0,cost:0,role:"Solide, au contact",hp:6650,spd:5.7,r:.62,col:"#c9d3e0",atk:{n:"\xC9p\xE9e",d:"Tranche les ennemis devant toi",k:"melee",dmg:410,cd:.62,range:2.7,arc:1.15},s:{n:"Charge",d:"Fonce et assomme",cd:7,k:"dash",dist:6.5,dmg:670,stun:.8},u:{n:"Rempart",d:"D\xE9g\xE2ts re\xE7us divis\xE9s par 2, et soin",k:"guard",t:3,heal:.3}},{n:"Magicien",rk:1,cost:800,role:"Explosions \xE0 distance",hp:5900,spd:5.9,r:.55,col:"#ff7a2f",atk:{n:"\xC9tincelle",d:"Lance un projectile de feu",k:"shot",dmg:510,cd:.68,range:8.5,v:17,look:0},s:{n:"Boule de feu",d:"Explose en touchant",cd:6,k:"shot",dmg:1370,range:10,v:14,look:1,splash:2.6,r:.5},u:{n:"Givre",d:"G\xE8le tout autour de toi",k:"nova",r:5,dmg:1080,stun:2}},{n:"Archer",rk:0,cost:350,role:"Tire tr\xE8s loin",hp:4200,spd:6.1,r:.55,col:"#4fbf4a",atk:{n:"Fl\xE8che",d:"Tire tr\xE8s loin et tr\xE8s vite",k:"shot",dmg:350,cd:.55,range:10.5,v:24,look:5},s:{n:"Rafale",d:"6 fl\xE8ches en \xE9ventail",cd:6,k:"shot",dmg:360,range:9.5,v:23,look:5,count:6,fan:.13},u:{n:"Pluie de fl\xE8ches",d:"Une zone reste sous les fl\xE8ches",k:"zone",range:10,r:3.6,t:4,dps:780,look:1}},{n:"N\xE9cromancien",rk:3,cost:5e3,role:"Commande un squelette g\xE9ant",hp:8300,spd:5.9,r:.55,col:"#7dff6b",atk:{n:"Cr\xE2ne maudit",d:"Lance un projectile \xE0 distance",k:"shot",dmg:710,cd:.7,range:8,v:15,look:6},s:{n:"Squelettes",d:"Appelle 3 squelettes pendant 5 s",cd:9,k:"sum",pet:"squel",count:3},u:{n:"Squelette g\xE9ant",d:"Il combat jusqu'\xE0 sa mort ou la tienne, sans jamais se soigner. Ton super ne se recharge pas tant qu'il vit : r\xE9appuie pour le sacrifier",k:"giant",pet:"geant"}},{n:"Ninja",rk:1,cost:800,role:"Rapide et sournois",hp:6750,spd:6.7,r:.55,col:"#5b4bff",atk:{n:"Lames jumelles",d:"Frappe tr\xE8s vite, de tout pr\xE8s",k:"melee",dmg:350,cd:.36,range:2.4,arc:1},s:{n:"Lame \xE9clair",d:"Traverse les ennemis",cd:5,k:"dash",dist:7.5,dmg:1140,stun:0},u:{n:"Ombre",d:"Invisible 5 s, prochain coup \xD74",k:"stealth",t:5,mul:4}},{n:"Tank",rk:1,cost:800,role:"Gros chevalier, encaisse tout",hp:8750,spd:5.5,r:.78,col:"#7f93b5",atk:{n:"Marteau",d:"Frappe large les ennemis devant toi",k:"melee",dmg:410,cd:.8,range:2.9,arc:1.3},s:{n:"Provocation",d:"\xC9tourdit et attire les monstres sur toi",cd:8,k:"taunt",r:4.5,dmg:440,stun:.8,t:1.2},u:{n:"Mur d'acier",d:"Soigne et prot\xE8ge toute l'\xE9quipe 5 s",k:"wall",r:9,t:5,heal:.2}},{n:"G\xE9ant",rk:2,cost:2800,role:"\xC9norme, \xE9crase tout",hp:8550,spd:5.6,r:.85,col:"#d98c4a",atk:{n:"Massue",d:"Gros coup large autour de lui",k:"melee",dmg:470,cd:.78,range:3.3,arc:1.3},s:{n:"S\xE9isme",d:"Saute et \xE9crase la zone",cd:7,k:"jump",range:7.5,r:3.3,dmg:860,stun:.7},u:{n:"Col\xE8re du titan",d:"Grandit 8 s, d\xE9g\xE2ts +50 %",k:"titan",t:8,heal:.25}},{n:"Archimage",rk:2,cost:2800,role:"Foudre et m\xE9t\xE9ore",hp:5050,spd:6,r:.58,col:"#5fd8ff",atk:{n:"Orbe de foudre",d:"Explose en touchant",k:"shot",dmg:610,cd:.7,range:9,v:18,look:4,splash:1.5},s:{n:"\xC9clair",d:"Saute sur 4 ennemis",cd:6,k:"chain",range:9,dmg:1010,hops:4},u:{n:"M\xE9t\xE9ore",d:"\xC9norme explosion",k:"meteor",range:9,r:4,dmg:2160,wait:.9,stun:.5}},{n:"Dragonnier",rk:2,cost:2800,role:"Crache le feu",hp:7e3,spd:5.9,r:.65,col:"#ff4d3d",atk:{n:"Souffle de feu",d:"Br\xFBle les ennemis devant toi",k:"melee",dmg:320,cd:.4,range:5,arc:.5,fire:1},s:{n:"Lance ardente",d:"Traverse et br\xFBle en ligne",cd:6,k:"shot",dmg:1140,range:11,v:20,look:1,r:.7,pierce:1},u:{n:"Dragon",d:"Ton dragon combat avec toi",k:"sum",pet:"dragon",count:1}},{n:"Barbare",rk:0,cost:350,role:"Fonce et tourbillonne",hp:6550,spd:6.1,r:.62,col:"#e8a565",atk:{n:"Hache",d:"Gros coups de hache devant toi",k:"melee",dmg:490,cd:.68,range:2.8,arc:1.2},s:{n:"Tourbillon",d:"Tourne et frappe tout autour en marchant",cd:8,k:"whirl",r:3.2,t:2,dps:1020},u:{n:"Rage",d:"Plus rapide et d\xE9g\xE2ts +30 %",k:"rage",t:6,heal:.25}},{n:"Artificier",rk:1,cost:800,role:"Bombes et tourelle",hp:6350,spd:5.8,r:.58,col:"#8b8f99",atk:{n:"Bombe",d:"Explose en touchant",k:"shot",dmg:410,cd:.85,range:8,v:13,look:12,splash:1.7},s:{n:"Tourelle",d:"Pose une tourelle qui tire toute seule 14 s",cd:12,k:"sum",pet:"tourelle",count:1},u:{n:"Tapis de bombes",d:"7 bombes tombent sur la zone",k:"barrage",range:8,r:3.6,rad:2,bombs:7,dmg:540,wait:.5}},{n:"Vampire",rk:2,cost:2800,role:"Vole la vie de ses cibles",hp:6400,spd:6.3,r:.6,col:"#a3123a",atk:{n:"Griffes",d:"Frappe vite et vole de la vie",k:"melee",dmg:440,cd:.5,range:2.8,arc:1.1,steal:.22},s:{n:"Morsure",d:"Bondit et mord les ennemis travers\xE9s",cd:6,k:"dash",dist:6.5,dmg:910,stun:.3,steal:.4},u:{n:"Nuit de sang",d:"Aspire la vie de tous les ennemis proches",k:"drain",r:5.5,dmg:1370,heal:.15}},{n:"Roi des D\xF4mes",rk:3,cost:5e3,role:"La l\xE9gende du royaume",hp:7600,spd:6,r:.68,col:"#ffd84f",atk:{n:"Lames de lumi\xE8re",d:"Traversent tous les ennemis",k:"shot",dmg:450,cd:.55,range:9.5,v:22,look:13,pierce:1},s:{n:"D\xF4me royal",d:"Un d\xF4me divise par 2 les d\xE9g\xE2ts re\xE7us par l'\xE9quipe et br\xFBle les ennemis",cd:10,k:"dome",r:4.2,t:4,dps:370},u:{n:"Jugement",d:"Une \xE9p\xE9e tombe sur 8 ennemis proches",k:"judge",r:10,dmg:1910,max:8,wait:.7}},{n:"Ph\xE9nix",rk:3,cost:5e3,role:"Br\xFBle tout et rena\xEEt de ses cendres",hp:4850,spd:6.2,r:.62,col:"#ff8a2a",atk:{n:"Plumes de feu",d:"3 plumes br\xFBlantes en \xE9ventail",k:"shot",dmg:180,cd:.6,range:8.5,v:19,look:14,count:3,fan:.17,unit:"plume"},s:{n:"Plongeon ardent",d:"S'envole, s'\xE9crase et laisse le sol en feu",cd:8,k:"jump",range:8.5,r:3.4,dmg:870,stun:.4,burn:3,dps:300,t:3},u:{n:"Renaissance",d:"Pendant 10 s, si tu meurs, tu renais dans une explosion",k:"rebirth",r:5,t:10,dmg:920,back:.35,heal:.25}},{n:"Ma\xEEtre du Temps",rk:3,cost:5e3,role:"Ralentit, revient en arri\xE8re, fige tout",hp:6400,spd:6,r:.6,col:"#5fe0c8",atk:{n:"Sph\xE8re du temps",d:"Explose et ralentit les ennemis",k:"shot",dmg:420,cd:.62,range:9.5,v:18,look:15,splash:1.7,slow:1},s:{n:"Retour en arri\xE8re",d:"Te ram\xE8ne o\xF9 tu \xE9tais il y a 3 s, avec ta vie d'alors, et frappe aux deux endroits",cd:9,k:"rewind",r:3.2,dmg:750},u:{n:"Arr\xEAt du temps",d:"Fige tous les ennemis autour de toi",k:"nova",r:7.5,dmg:830,stun:2,look:8}},{n:"Samoura\xEF C\xE9leste",rk:3,cost:5e3,role:"Rapide, pare et foudroie",hp:7300,spd:6.6,r:.6,col:"#d6fbff",atk:{n:"Danse du sabre",d:"Le 3e coup d'affil\xE9e lance une lame de vent",k:"melee",dmg:460,cd:.42,range:2.9,arc:1.15,combo:{dmg:620,range:8,v:21,look:16,pierce:1,r:.7}},s:{n:"Parade",d:"Aucun d\xE9g\xE2t pendant 1 s, et 60 % de chaque coup re\xE7u est renvoy\xE9",cd:8,k:"parry",t:1,refl:.6},u:{n:"Trois \xE9clairs",d:"Frappe 3 fois d'un ennemi \xE0 l'autre, intouchable",k:"blink",r:9,dmg:810,hits:3,gap:.22}},{n:"Faucheur d'\xC2mes",rk:3,cost:5e3,role:"Plus il tue, plus il est fort",hp:8650,spd:6,r:.64,col:"#3dffc0",atk:{n:"Grande faux",d:"Chaque ennemi tu\xE9 donne +4 % de d\xE9g\xE2ts, jusqu'\xE0 +40 %. Perdu si tu meurs",k:"melee",dmg:700,cd:.66,range:3.4,arc:1.5,soul:.04},s:{n:"Cha\xEEnes",d:"Attire vers toi les ennemis pris dans la ligne",cd:8,k:"hook",range:8.5,w:1.7,max:3,dmg:830,stun:.5},u:{n:"Moisson",d:"Frappe autour de toi et ach\xE8ve ceux qui passent sous 10 % de vie",k:"reap",r:6,dmg:1490,exec:.1}},{n:"Seigneur du Vide",rk:3,cost:5e3,role:"Portails et trou noir",hp:6100,spd:6,r:.6,col:"#9b5cff",atk:{n:"Orbe du vide",d:"Traverse tous les ennemis",k:"shot",dmg:520,cd:.62,range:9.5,v:17,look:17,pierce:1,r:.5},s:{n:"Portails",d:"Ouvre 2 portails pour ton \xE9quipe pendant 6 s. Les deux explosent et \xE9tourdissent en s'ouvrant",cd:9,k:"portal",range:9.5,r:3.2,stun:.8,dmg:870,t:6},u:{n:"Trou noir",d:"Aspire les ennemis, puis explose",k:"hole",range:9,r:5.5,t:2.2,dps:340,dmg:2060,stun:.5,pull:3.2}},{n:"Gardien de Pierre",rk:3,cost:5e3,role:"Dresse des murs, devient un golem",hp:10900,spd:5.7,r:.7,col:"#b7a58a",atk:{n:"Poings de roche",d:"Coups lents et larges",k:"melee",dmg:630,cd:.82,range:3.1,arc:1.4},s:{n:"Mur de roche",d:"Un mur sort du sol et blesse. Il arr\xEAte les ennemis et leurs tirs, ton \xE9quipe passe au travers",cd:9,k:"rampart",range:3,w:2.8,t:4,dmg:700},u:{n:"Golem g\xE9ant",d:"Plus grand, d\xE9g\xE2ts +50 %, d\xE9g\xE2ts re\xE7us -30 %. Rien ne peut l'\xE9tourdir ni le d\xE9placer",k:"golem",t:7,heal:.2}},{n:"Ange Gardien",rk:3,cost:5e3,role:"Prot\xE8ge et ressuscite",hp:5800,spd:6.1,r:.6,col:"#fff0b0",atk:{n:"Rayon c\xE9leste",d:"Traverse tous les ennemis",k:"shot",dmg:400,cd:.6,range:9,v:20,look:19,pierce:1},s:{n:"Envol protecteur",d:"Vole vers ton co\xE9quipier et vous donne un bouclier \xE0 tous les deux",cd:9,k:"guardfly",range:11,shield:2200,t:4},u:{n:"R\xE9surrection",d:"Ram\xE8ne ton co\xE9quipier mort \xE0 tes c\xF4t\xE9s avec la moiti\xE9 de sa vie. S'il est vivant, soigne ta propre vie",k:"revive",back:.5,heal:.5}},{n:"Ma\xEEtre des Illusions",rk:3,cost:5e3,role:"Se cache parmi ses doubles",hp:6800,spd:6.3,r:.58,col:"#ff8fd8",atk:{n:"Cartes tranchantes",d:"Traversent les ennemis, puis reviennent vers toi",k:"shot",dmg:380,cd:.62,range:7.5,v:19,look:18,pierce:1,boom:.7},s:{n:"Leurre",d:"Un double (30 % de ta vie) continue sans toi, invisible 2 s",cd:9,k:"decoy",pet:"double",t:2,life:4},u:{n:"Galerie des miroirs",d:"3 doubles (30 % de ta vie) attaquent avec toi 8 s. Tes ennemis ne savent pas lequel est le vrai",k:"mirage",pet:"double",count:3,life:8}}],Rn={cd:3,v:15,t:.3},Cn=i=>Ct[i].rk,iu=[0,1,2,3].map(i=>Ct.map((t,e)=>e).filter(t=>Ct[t].rk===i)),kt={champi:{n:"Champignon",b:0,rk:0,hp:950,dmg:150,cd:1.3,reach:1.1,spd:2.9,r:.6,ag:6.5,h:1.4},gobelin:{n:"Gobelin lanceur",b:0,rk:0,hp:800,dmg:130,cd:1.7,range:7,v:9,look:8,spd:3.3,r:.5,ag:8,h:1.4},ours:{n:"Ours",b:0,rk:1,hp:3300,dmg:300,cd:1.3,reach:1.4,spd:4.1,r:.95,ag:8,h:1.9,sp:{k:"charge",cd:8,dmg:480,dist:7,w:.7}},magebois:{n:"Magicien des bois",b:0,rk:1,hp:2400,dmg:330,cd:1.9,range:8.5,v:9,look:9,spd:3,r:.55,ag:9.5,h:2},arbre:{n:"Grand arbre",b:0,rk:2,hp:8800,dmg:520,cd:1.7,reach:2.4,spd:2.5,r:1.3,ag:9,h:4,sp:{k:"line",cd:7,dmg:780,len:9,wd:1.3,w:.9}},spectre:{n:"Spectre",b:0,rk:2,hp:5600,dmg:440,cd:1.1,reach:1.4,spd:4.8,r:.6,ag:6,h:2.1},golem:{n:"Golem de pierre",b:0,rk:3,hp:19e3,dmg:640,cd:2,range:11,v:11,look:10,spd:2.6,r:1.8,ag:12,h:4.4,splash:1.8,split:"golemin",sp:{k:"slam",cd:7,dmg:1e3,rad:5,w:.9}},golemin:{n:"Petit golem",b:0,rk:1,hp:3600,dmg:330,cd:1.4,reach:1.3,spd:3.6,r:.9,ag:12,h:2,extra:1},diablotin:{n:"Diablotin",b:1,rk:0,hp:900,dmg:140,cd:1.1,reach:1.1,spd:3.8,r:.5,ag:7,h:1.3},sqarcher:{n:"Squelette archer",b:1,rk:0,hp:780,dmg:140,cd:1.7,range:7.5,v:12,look:5,spd:3,r:.5,ag:8.5,h:1.6},scorpion:{n:"Scorpion",b:1,rk:1,hp:2700,dmg:200,cd:1.9,range:7.5,v:10,look:11,poison:90,spd:3.6,r:.95,ag:8.5,h:1.3},golave:{n:"Golem de lave",b:1,rk:1,hp:3900,dmg:340,cd:1.6,reach:1.7,spd:2.6,r:1.05,ag:7.5,h:2.4,sp:{k:"slam",cd:8,dmg:460,rad:3.2,w:.8}},troll:{n:"Troll rouge",b:1,rk:2,hp:8400,dmg:540,cd:1.4,reach:1.9,spd:5,r:1.1,ag:9,h:3,sp:{k:"charge",cd:9,dmg:720,dist:8,w:.75}},necro:{n:"N\xE9cromancien",b:1,rk:2,hp:5400,dmg:420,cd:1.9,range:9,v:10,look:6,spd:3,r:.6,ag:10,h:2.1,sp:{k:"sum",cd:13,pet:"zombie",count:4,w:.8}},zombie:{n:"Zombie",b:1,rk:0,hp:600,dmg:120,cd:1.3,reach:1,spd:2.9,r:.5,ag:10,h:1.6,extra:1,life:25},chevalier:{n:"Chevalier noir",b:1,rk:3,hp:17500,dmg:620,cd:1.1,reach:2.2,spd:5.4,r:1.1,ag:11,h:3,sp:{k:"charge",cd:6,dmg:1050,dist:10,w:.65}},squel:{n:"Squelette",pet:1,hp:950,dmg:150,cd:.9,reach:1.1,spd:6.3,r:.45,ag:8,h:1.5,life:5},geant:{n:"Squelette g\xE9ant",pet:1,keep:1,size:2.3,hp:9600,dmg:1e3,cd:1.5,reach:2,spd:5.6,r:1.1,ag:11,h:3.5},double:{n:"Double",pet:1,hp:2040,part:.3,dmg:85,cd:.62,range:7.5,v:19,look:18,pierce:1,boom:1,quick:1,spd:6,r:.58,ag:11,h:2.4,life:8},dragon:{n:"Dragon",pet:1,hp:6500,dmg:620,cd:1.1,range:7.5,v:15,look:1,splash:2,spd:6.3,r:1.2,ag:10,h:2.6,life:18},tourelle:{n:"Tourelle",pet:1,hp:2e3,dmg:150,cd:.55,range:8.5,v:20,look:12,spd:0,r:.7,ag:9.5,h:1.7,life:14},soldat:{n:"Soldat",army:1,hp:1600,dmg:170,cd:1,reach:1.4,spd:2.7,r:.5,ag:7,h:1.7},cheval:{n:"Cheval de bois",army:1,walls:1,hp:12500,dmg:1e3,cd:1.8,reach:1.9,spd:2.4,r:1.4,ag:0,h:3.6},boss:{n:"Le Colosse",b:2,rk:3,extra:1,hp:6e4,dmg:620,cd:1.5,reach:2.6,spd:3.4,r:2.1,ag:11,h:5.2,sp:{k:"slam",cd:5,dmg:950,rad:5.5,w:1},sp2:{k:"charge",cd:5,dmg:900,dist:12,w:.9}},coeur:{n:"C\u0153ur",hp:33e3,dmg:780,vsHero:4,cd:.6,range:9,v:18,look:7,spd:0,r:1.5,ag:9,h:3.2}},Zn=Object.keys(kt);Zn.forEach((i,t)=>{kt[i].i=t,kt[i].key=i});var jl=.4,Jl=[{farm:"Baby Jo en approche",battle:"La Bataille de Baby Jo",focus:0,q:[8,4,2,1],respawn:5,horse:1},{farm:"Testo en approche",battle:"La Bataille des Hommes",focus:1,q:[8,4,2,1],respawn:7,horse:1.35},{farm:"JawLine en approche",battle:"La Bataille des Giga Chad",focus:2,q:[8,4,2,1],respawn:9,horse:1.8},{farm:"Poire au p'tit d\xE9j",battle:"La Guerre des Dieux",focus:2,q:[8,4,2,1],respawn:11,horse:2.6}],$n=i=>i<Jl.length?Jl[i]:{...Jl[3],horse:Jl[3].horse*1.35**(i-3)},ui={stage:2,after:5,bonus:.25,time:120},rt={COUNT:0,FARM:1,PREP:2,INTRO:3,FIGHT:4,RESULT:5,END:7},da={COUNT:4,FARM:120,PREP:5,INTRO:3.5,FIGHT:90,RESULT:4},ar=[{n:"Armes",d:"+8 % de d\xE9g\xE2ts pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"sword"},{n:"Armures",d:"+8 % de vie pour l'\xE9quipe",cost:[500,1e3,1700,2500,3500],ic:"armor"},{n:"Ch\xE2teau",d:"C\u0153ur r\xE9par\xE9 et +15 % de vie",cost:[600,1200,1900,2800,3800],ic:"castle"},{n:"Cheval de bois",d:"Attaque le C\u0153ur. Plus cher, plus de vie",cost:[1200,1600,2100,2700,3400],ic:"horse"}],pa=(i,t)=>ar[i]?.cost[t]??(i===3?3400+700*(t-4):void 0),Ql=[["#ffb13b",.3,1.4],["#ff5a1f",.55,1.3],["#c04bff",.26,1.4],["#ffe27a",.62,1],["#5fd8ff",.36,1.8],["#fff0c9",.15,4.5],["#7dff6b",.32,1.4],["#8f7bff",.34,1.5],["#b9b3a6",.24,1],["#ffd23b",.38,1.2],["#8b8f99",.75,1],["#a6e22e",.3,1.3],["#4a4560",.4,1],["#fff3a8",.3,2.8],["#ff8a2a",.24,2.6],["#5fe0c8",.4,1.1],["#d6fbff",.55,.7],["#8a3dff",.5,1.1],["#ff8fd8",.34,1.7],["#fff0b0",.3,3.2]];var or={s:new Wn(.5,12,8),q:new Wn(.5,8,6),b:new Ui(1,1,1),c:new cs(.5,.5,1,10),k:new Zs(.5,1,10),p:new Zs(.5,1,4),t:new cs(.32,.5,1,10),i:new us(.5,0),o:new $r(.4,.12,6,14),h:new Wn(.5,12,5,0,Math.PI*2,0,Math.PI/2)};for(let i in or)or[i]=or[i].index?or[i].toNonIndexed():or[i];var ma=new Wt,su=new re,ey=new $e,ny=new Vn,iy=new F,sy=new F,Qd=new zt,ip="#1b1330";function ga(i,t=.045){let e=[],n=[],s=[],r=new F,a=new F,o=new Wt(ip);for(let[c,d,f=0,h=0,u=0,m=1,y=m,g=m,_=0,M=0,S=0,x]of i){let b=or[c],R=b.attributes.position,p=b.attributes.normal;ma.set(d),su.compose(iy.set(f,h,u),ey.setFromEuler(ny.set(_,M,S)),sy.set(m,y,g)),Qd.getNormalMatrix(su);let v=[],w=[],E=new Map;for(let C=0;C<R.count;C++){r.fromBufferAttribute(R,C);let P=r.toArray().map(B=>Math.round(B*500)).join();r.applyMatrix4(su),a.fromBufferAttribute(p,C).applyMatrix3(Qd).normalize(),v.push(r.clone()),w.push(a.clone());let L=E.get(P);L?L.add(a):E.set(P,a.clone()),v[C].key=P,e.push(r.x,r.y,r.z),n.push(a.x,a.y,a.z);let N=.86+.14*Math.max(0,a.y);s.push(ma.r*N,ma.g*N,ma.b*N)}if(t&&!x)for(let C=0;C<v.length;C+=3)for(let P of[C,C+2,C+1]){let L=E.get(v[P].key),N=L.length()||1;e.push(v[P].x+L.x/N*t,v[P].y+L.y/N*t,v[P].z+L.z/N*t),n.push(0,-1,0),s.push(o.r,o.g,o.b)}}let l=new Ne;return l.setAttribute("position",new $t(e,3)),l.setAttribute("normal",new $t(n,3)),l.setAttribute("color",new $t(s,3)),l.computeBoundingSphere(),l}var on=(i,t,e=.17,n=.13,s="#1b1330")=>[["q","#fff",-e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q","#fff",e,i,t,n*1.35,n*1.7,n*.8,0,0,0,1],["q",s,-e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1],["q",s,e,i,t+n*.3,n*.8,n*1.1,n*.6,0,0,0,1]],ln=(i,t,e,n,s)=>[["q",s,-e,i,t,n,n*.8,n*.6,0,0,0,1],["q",s,e,i,t,n,n*.8,n*.6,0,0,0,1]],Mn=(i,t,e,n=ip)=>[["b",n,-e,i,t,.2,.06,.06,0,0,-.35,1],["b",n,e,i,t,.2,.06,.06,0,0,.35,1]],tc="#ffc79a",ne="#ffcb2e",ec="#cfd9e8",Ti="#9a5b2c",Ee=(i,t)=>({body:{p:[0,0,0],g:[["s",t.torso,0,.72,0,.78,.78,.62],["c",i,0,.55,0,.74,.16,.6],["s",t.skin||tc,0,1.38,.02,.86,.8,.8],...t.noeyes?[]:on(1.4,.4),...t.cape?[["b",i,0,.72,-.36,.74,.9,.08,.22]]:[],...t.extra]},armL:{p:[-.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||tc,-.03,-.27,.14,.27],...t.left||[]]},armR:{p:[.48,.92,.05],g:[["s",t.sleeve||t.torso,0,-.08,.04,.3,.34,.3],["s",t.hand||tc,.03,-.27,.14,.27],...t.right||[]]},legL:{p:[-.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]},legR:{p:[.2,.4,0],g:[["c",t.leg||"#4a3b63",0,-.12,0,.26,.3,.26],["s",t.boot||"#3a2a20",0,-.28,.07,.32,.22,.44]]}}),tp=(i,t=1.5)=>[["c",Ti,.05,-.1,.24,.09,t,.09],["i",i,.05,-.1+t/2+.12,.24,.36]],pe=(i,t=.6)=>"#"+ma.set(i).multiplyScalar(t*t).getHexString(),ry=[i=>Ee(i,{torso:ec,sleeve:ec,boot:"#7d8aa3",cape:1,extra:[["h",ec,0,1.42,-.02,.98,1,.94],["b","#8a97ad",0,1.46,.44,.9,.1,.1],["k",i,0,2.05,-.05,.22,.5,.4]],right:[["b","#eef4ff",.05,.3,.2,.14,1,.05,.5],["b",ne,.05,-.12,.12,.4,.1,.12,.5]],left:[["c",i,-.12,-.22,.24,.78,.1,.78,1.57],["c",ne,-.12,-.22,.3,.3,.1,.3,1.57]]}),i=>Ee(i,{torso:i,cape:1,leg:pe(i),extra:[["c",pe(i),0,1.66,0,1.25,.08,1.2],["k",i,0,2.08,-.05,.8,.9,.8,-.15],["c",i,0,1.76,0,.74,.13,.74],["t",i,0,.42,0,.9,.5,.8]],right:tp("#ffd23b")}),i=>Ee(i,{torso:i,cape:1,leg:"#6b4a2b",extra:[["h",pe(i,.75),0,1.42,-.05,1,1.05,1],["k",pe(i,.75),0,1.72,-.45,.5,.7,.4,-1.2],["c",Ti,.2,.95,-.4,.22,.7,.22,0,0,-.4]],left:[["o",Ti,-.05,-.22,.3,.9,1.7,.5,0,1.57],["b","#f5efe0",-.05,-.22,.12,.02,1.3,.02,0,0,0,1]]}),i=>Ee(i,{torso:pe(i,.42),skin:"#e9efe0",noeyes:1,hand:"#e9efe0",leg:pe(i,.28),extra:[...ln(1.4,.4,.17,.22,"#7dff6b"),["h",pe(i,.42),0,1.36,-.08,1.06,1.15,1.02],["t",pe(i,.42),0,.42,0,.95,.6,.85],["b",i,0,.8,.32,.2,.6,.06],["b","#1b1330",0,1.14,.38,.3,.08,.08,0,0,0,1]],right:[["c","#4a3b2a",.05,-.1,.24,.09,1.5,.09],["s","#e9efe0",.05,.72,.24,.36],...ln(.74,.4,.07,.1,"#7dff6b").map(t=>(t=[...t],t[2]+=.05,t))]}),i=>Ee(i,{torso:pe(i,.5),skin:pe(i,.5),noeyes:1,hand:pe(i,.5),leg:pe(i,.5),boot:pe(i,.3),extra:[["b",tc,0,1.42,.3,.66,.24,.26],...on(1.42,.43,.16,.11),["c",i,0,1.6,0,.92,.14,.86],["b",i,.2,1.55,-.6,.14,.06,.6,.3,.3],["b",i,-.1,1.5,-.6,.14,.06,.5,.5,-.2]],right:[["b","#eef4ff",.05,.1,.4,.07,.1,.95,-.2]],left:[["b","#eef4ff",-.05,.1,.4,.07,.1,.95,-.2]]}),i=>Ee(i,{torso:"#a9abb5",sleeve:"#a9abb5",hand:"#62646f",leg:"#62646f",boot:"#3f404a",noeyes:1,cape:1,extra:[["s","#a9abb5",0,.8,.02,1.12,.92,.86],["b",i,0,.78,.42,.3,.6,.08],["c","#c2c4cd",0,1.42,0,.96,.8,.92],["h","#c2c4cd",0,1.8,0,.98,.5,.94],["b","#1b1330",0,1.46,.44,.64,.13,.1,0,0,0,1],["b",ne,0,1.4,.48,.1,.66,.08],["s",i,-.6,1.16,0,.6,.5,.6],["s",i,.6,1.16,0,.6,.5,.6],["k",ne,-.68,1.48,0,.18,.36,.18,0,0,.3],["k",ne,.68,1.48,0,.18,.36,.18,0,0,-.3],["b",i,0,2.12,-.06,.14,.3,.7]],right:[["c",Ti,.12,.1,.26,.11,1.3,.11,.5],["b","#62646f",.12,.68,.58,.62,.4,.42,.5]],left:[["b",pe(i),-.16,-.02,.32,.92,1.25,.12],["b",i,-.16,-.02,.39,.68,1,.08],["i",ne,-.16,-.02,.46,.36]]}),i=>Ee(i,{torso:"#d98c4a",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:pe(i),extra:[...Mn(1.6,.42,.18),["s","#8a3d12",0,1.2,.3,.6,.4,.4],["s","#8a3d12",0,1.68,-.12,.8,.4,.7],["b",i,0,.95,.06,.95,.16,.7,0,0,.5],["s","#7a7f8c",-.5,1.06,0,.42],["s","#7a7f8c",.5,1.06,0,.42]],right:[["t",Ti,.1,.25,.34,.36,1.3,.36,2.7],["i","#8b8f99",.1,.78,.56,.5]]}),i=>Ee(i,{torso:i,cape:1,leg:pe(i),extra:[["k","#fff",0,1.02,.34,.5,.7,.3,3.14],["k",i,0,2.1,-.08,.82,1,.82,-.2],["c","#ffe27a",0,1.68,0,.9,.12,.86],["i","#ffe27a",0,1.95,.3,.2],["t",i,0,.42,0,.95,.55,.85]],right:tp("#ffe27a",1.7),left:[["i","#ffe27a",-.05,.05,.2,.26]]}),i=>Ee(i,{torso:i,sleeve:i,leg:pe(i),boot:pe(i,.3),cape:1,extra:[["h",i,0,1.42,-.03,1,1.05,.98],["k","#ffe9c4",-.36,1.9,-.05,.18,.55,.18,0,0,.5],["k","#ffe9c4",.36,1.9,-.05,.18,.55,.18,0,0,-.5],["b",ne,0,1.52,.44,.5,.08,.1],["p","#ff7a2f",0,1.95,-.2,.14,.4,.3]],right:[["c","#3a2a20",.05,.1,.3,.09,2,.09,.9],["k","#ff9b2f",.05,.8,1.2,.3,.6,.16,.9]]}),i=>Ee(i,{torso:"#e8a565",skin:"#e8a565",hand:"#e8a565",sleeve:"#e8a565",leg:"#6b4a2b",extra:[...Mn(1.58,.42,.18),["s","#f2c14e",0,1.14,.3,.56,.44,.36],["h",i,0,1.46,-.03,.98,.95,.96],["b",ne,0,1.5,.42,.84,.1,.12],["k","#fff3dc",-.56,1.86,0,.22,.6,.22,0,0,.5],["k","#fff3dc",.56,1.86,0,.22,.6,.22,0,0,-.5],["s","#8a6a4a",0,1.02,-.1,1.02,.36,.72],["b",i,0,.5,.02,.8,.3,.66]],right:[["c",Ti,.1,.15,.34,.1,1.5,.1,.5],["b","#dfe7f2",.1,.72,.66,.1,.55,.62,.5],["b",ne,.1,.7,.5,.14,.2,.2,.5]]}),i=>Ee(i,{torso:i,sleeve:i,hand:"#5a4632",leg:"#4a4560",extra:[["h","#7a5230",0,1.42,-.03,.98,.9,.96],["c","#7a5230",0,1.44,.02,1.02,.08,1],["c",ne,-.19,1.66,.4,.3,.12,.3,1.35],["c",ne,.19,1.66,.4,.3,.12,.3,1.35],["c","#9fe4ff",-.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#9fe4ff",.19,1.67,.45,.2,.1,.2,1.35,0,0,1],["c","#c93a2a",0,.95,-.46,.5,.8,.5],["c","#3a3550",0,1.1,-.46,.54,.1,.54],["b","#5a4632",0,.62,.3,.6,.5,.1]],left:[["s","#3a3550",-.05,-.05,.3,.56],["c",Ti,-.05,.28,.3,.12,.16,.12],["i","#ffb13b",-.05,.42,.3,.18]]}),i=>Ee(i,{torso:"#2a2433",skin:"#efe6f7",hand:"#efe6f7",sleeve:"#2a2433",leg:"#2a2433",noeyes:1,cape:1,extra:[...ln(1.42,.4,.18,.17,"#ff2f4f"),...Mn(1.58,.42,.18),["h","#1d1826",0,1.46,-.07,.98,.98,.94],["p","#1d1826",0,1.66,.3,.4,.4,.24,3.14],["b",i,-.42,1.16,-.2,.1,.8,.56,0,.5,.35],["b",i,.42,1.16,-.2,.1,.8,.56,0,-.5,-.35],["b",i,0,.55,-.42,1.05,1,.1,.2],["k","#fff",-.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["k","#fff",.1,1.13,.43,.07,.15,.07,3.14,0,0,1],["b",i,0,.84,.3,.26,.4,.08],["i","#ff2f4f",0,1,.36,.16]],right:[["k","#fff",.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",.14,-.32,.32,.08,.34,.08,1.5]],left:[["k","#fff",-.03,-.36,.34,.08,.34,.08,1.5],["k","#fff",-.14,-.32,.32,.08,.34,.08,1.5]]}),i=>Ee(i,{torso:i,sleeve:i,leg:"#fff6dc",boot:ne,hand:"#fff6dc",cape:1,extra:[...Mn(1.58,.42,.18,"#fff"),["s","#fff",0,1.1,.3,.62,.6,.34],["c",ne,0,1.76,0,.82,.22,.8],...[0,1,2,3,4].map(t=>["k",ne,Math.sin(t*1.257)*.34,1.98,Math.cos(t*1.257)*.33,.2,.36,.2]),["i","#5fd8ff",0,1.78,.42,.18],["s","#fff6dc",0,1,-.02,1.1,.34,.86],["b",ne,0,.66,.34,.2,.6,.08],["b","#fff6dc",0,.6,-.45,1.1,1.05,.08,.2]],right:[["b","#fff3a8",.05,.55,.3,.2,1.4,.08,.5],["b",ne,.05,-.1,.12,.5,.12,.14,.5]],left:[["s",ne,-.05,-.05,.3,.36],["b","#fff",-.05,.2,.3,.08,.2,.08]]}),i=>Ee(i,{torso:i,sleeve:i,skin:"#ff9b2f",hand:"#ffd23b",leg:"#ff7a1f",boot:"#ffd23b",extra:[...Mn(1.6,.42,.18),["k","#ffe27a",0,1.28,.5,.24,.36,.22,1.7],["h",i,0,1.46,-.06,.98,.9,.94],["p","#ff5a1f",0,2.08,-.02,.26,.75,.3,-.2],["p","#ffd23b",-.2,1.98,-.1,.2,.55,.24,-.2,0,.4],["p","#ffd23b",.2,1.98,-.1,.2,.55,.24,-.2,0,-.4],["s","#ffe27a",0,.82,.28,.5,.5,.24],...[-1,1].flatMap(t=>[["p",i,t*.72,1.18,-.36,.42,1.3,.16,0,0,t*-.95],["p","#ff7a1f",t*.74,.9,-.38,.36,1.1,.14,0,0,t*-1.45],["p","#ffd23b",t*.6,.66,-.38,.28,.8,.12,0,0,t*-1.95]]),["p","#ff7a1f",0,.42,-.55,.3,.9,.14,-2.4],["p","#ffd23b",-.2,.42,-.5,.22,.7,.12,-2.4,0,.3],["p","#ffd23b",.2,.42,-.5,.22,.7,.12,-2.4,0,-.3]]}),i=>Ee(i,{torso:i,sleeve:i,leg:pe(i),hand:"#fff",extra:[...Mn(1.6,.42,.18,"#fff"),["k","#fff",0,1.04,.34,.52,.5,.3,3.14],["c","#2a2350",0,1.76,0,1.2,.08,1.15],["c","#2a2350",0,2.08,0,.74,.6,.72],["c",i,0,1.86,0,.78,.14,.76],["t",i,0,.42,0,.95,.55,.85],["b","#5fe0c8",0,.72,.33,.16,.56,.08],["c",ne,0,1.2,-.5,1.5,.1,1.5,1.57],["c","#fff6dc",0,1.2,-.57,1.2,.06,1.2,1.57,0,0,1],["b","#1b1330",0,1.4,-.62,.08,.44,.04,0,0,0,1],["b","#1b1330",.14,1.2,-.62,.32,.08,.04,0,0,0,1]],right:[["c","#2a2350",.05,.05,.24,.09,1.7,.09],["c",ne,.05,.84,.24,.4,.07,.4],["k","#5fe0c8",.05,1,.24,.34,.3,.34,3.14],["k","#5fe0c8",.05,1.24,.24,.34,.3,.34],["c",ne,.05,1.42,.24,.4,.07,.4]]}),i=>Ee(i,{torso:i,sleeve:i,leg:pe(i),boot:"#fff6dc",extra:[...Mn(1.58,.42,.18),["h",i,0,1.45,-.03,1.02,1,1],["c",pe(i),0,1.5,-.06,1.16,.12,1.12],["b",pe(i),0,1.24,-.44,.9,.34,.1,.3],["k",ne,-.26,2.02,.32,.14,.62,.08,0,0,.75],["k",ne,.26,2.02,.32,.14,.62,.08,0,0,-.75],["i","#d6fbff",0,1.8,.46,.2],["b","#fff6dc",0,.8,.33,.5,.5,.08],["b",ne,0,.58,.34,.62,.1,.1],["b",i,-.56,1.06,0,.36,.12,.56,0,0,.4],["b",i,.56,1.06,0,.36,.12,.56,0,0,-.4],["b",pe(i),-.58,.94,0,.32,.12,.52,0,0,.3],["b",pe(i),.58,.94,0,.32,.12,.52,0,0,-.3],["b","#d6fbff",-.18,.9,-.42,.12,.9,.05,.5,0,.3],["b","#d6fbff",.18,.9,-.42,.12,.9,.05,.5,0,-.3]],right:[["b","#f4feff",.05,.28,.62,.07,.14,1.6,-.45],["c",ne,.05,-.08,.02,.28,.06,.28,1.12],["c","#2a2350",.05,-.2,-.14,.09,.4,.09,1.12]]}),i=>Ee(i,{torso:"#231f33",skin:"#e9efe0",noeyes:1,hand:"#e9efe0",sleeve:"#231f33",leg:"#231f33",boot:"#17141f",cape:1,extra:[...ln(1.4,.41,.17,.2,"#3dffc0"),["b","#1b1330",0,1.15,.4,.26,.08,.06,0,0,0,1],["h","#231f33",0,1.36,-.1,1.1,1.3,1.06],["k","#231f33",0,1.98,-.3,.5,.7,.5,-.7],["t","#231f33",0,.4,0,1,.62,.9],["s",i,0,1.02,-.02,1.08,.3,.8],["b",i,0,.74,.36,.24,.62,.07],["i","#3dffc0",0,1,.42,.17],["s","#3dffc0",-.62,1.55,-.3,.18,.22,.18],["s","#3dffc0",.66,1.8,-.25,.15,.19,.15]],right:[["c","#4a3b2a",.05,.15,.26,.09,2.3,.09,.15],["b","#dfe7f2",.05,1.26,.72,.07,.24,.8,.15],["k","#dfe7f2",.05,1.04,1.24,.07,.6,.24,2.2],["i","#3dffc0",.05,1.28,.4,.24]]}),i=>Ee(i,{torso:i,sleeve:i,skin:"#4b2f78",hand:"#4b2f78",leg:"#2a1a48",boot:"#1b1330",noeyes:1,cape:1,extra:[...ln(1.42,.4,.18,.2,"#e9b8ff"),["i","#e9b8ff",0,1.66,.4,.17],["h","#2a1a48",0,1.48,-.1,.96,.96,.9],["k","#c58bff",-.36,1.98,-.08,.18,.7,.18,0,0,.4],["k","#c58bff",.36,1.98,-.08,.18,.7,.18,0,0,-.4],["k","#c58bff",0,2.12,-.1,.18,.6,.18],["p","#2a1a48",-.42,1.2,-.3,.5,.9,.1,0,.4,.5],["p","#2a1a48",.42,1.2,-.3,.5,.9,.1,0,-.4,-.5],["t",i,0,.42,0,.98,.6,.88],["b","#c58bff",0,.7,.36,.14,.66,.07]],left:[["s","#1b1330",-.05,.08,.32,.46],["o","#c58bff",-.05,.08,.32,.8,.8,.4,1.2,0,.3,1]],right:[["i","#c58bff",.05,.02,.3,.28],["i","#e9b8ff",.16,.3,.26,.14]]}),i=>Ee(i,{torso:"#9a9082",skin:"#aaa092",sleeve:"#8d8577",leg:"#7a7266",boot:"#5f584e",noeyes:1,hand:"#8d8577",extra:[...ln(1.42,.42,.18,.2,"#ffc24a"),["i","#aaa092",0,1.5,-.04,1.02,.84,.94,.3,.4],["b","#6f675b",0,1.6,.4,.74,.14,.14],["i","#8d8577",-.56,1.1,0,.66,.6,.64,.5,.2],["i","#8d8577",.56,1.1,0,.66,.6,.64,.2,.9],["s","#58b04e",-.56,1.36,-.02,.5,.24,.46],["s","#58b04e",.1,1.9,-.1,.6,.26,.52],["b",i,0,.74,.33,.5,.46,.1],["i","#ffc24a",0,.76,.42,.22],["b",i,0,.5,0,.84,.16,.7],["b",i,0,.8,-.4,.8,.9,.08,.2]],right:[["i","#aaa092",.06,-.3,.2,.62,.58,.62]],left:[["i","#aaa092",-.06,-.3,.2,.62,.58,.62]]}),i=>Ee(i,{torso:"#fff6e0",sleeve:i,leg:"#fff6e0",boot:ne,extra:[["h","#ffe08a",0,1.44,-.05,.98,.98,.96],["s","#ffe08a",-.4,1.2,-.1,.26,.6,.34],["s","#ffe08a",.4,1.2,-.1,.26,.6,.34],["o",ne,0,2.12,0,.95,.95,.6,1.57],["t",i,0,.42,0,.92,.56,.84],["b",ne,0,.62,0,.8,.1,.66],["i","#8fe9ff",0,.88,.33,.2],...[-1,1].flatMap(t=>[["s","#fff",t*.72,1.3,-.4,.36,1.15,.14,0,0,t*-.7],["s","#f1f6ff",t*.82,1,-.42,.32,1,.12,0,0,t*-1.1],["s","#dfe9fb",t*.7,.72,-.42,.26,.78,.12,0,0,t*-1.5]])],right:[["c",ne,.05,.1,.28,.08,1.8,.08,.2],["p","#fff6c8",.05,1.15,.5,.26,.62,.16,.2]]}),i=>Ee(i,{torso:"#2b1d3d",sleeve:i,hand:"#fff",leg:"#2b1d3d",boot:"#17101f",cape:1,extra:[...Mn(1.6,.42,.18),["b","#fff",-.2,1.4,.36,.36,.34,.1,0,0,.1],...on(1.42,.43,.17,.1),["c","#2b1d3d",0,1.72,0,1.16,.08,1.1],["c","#2b1d3d",0,2.1,-.02,.72,.74,.7],["c",i,0,1.84,-.02,.76,.16,.74],["b","#ff8fd8",.3,2.02,.3,.06,.5,.2,.2],["b",i,0,.78,.3,.24,.56,.08],["k","#ff8fd8",-.13,1.02,.36,.18,.26,.1,0,0,1.57],["k","#ff8fd8",.13,1.02,.36,.18,.26,.1,0,0,-1.57]],right:[-.5,0,.5].map(t=>["b",t?"#fff":"#ffd6f0",.05+t*.36,.06-Math.abs(t)*.1,.34,.24,.44,.03,.2,0,-t]),left:[["b","#fff",-.05,0,.32,.26,.4,.03,.2,0,.2],["i","#ff5d8f",-.05,0,.36,.12]]})],In=(i,t,e,n=.3)=>({legL:{p:[-t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]},legR:{p:[t,e,0],g:[["c",i,0,-e/2,0,n,e,n],["s",i,0,-e+.1,.08,n*1.3,.24,n*1.6]]}}),ep=(i,t,e,n,s)=>({legL:{p:[0,e,0],g:[["c",i,-t,-e/2,n,s,e,s],["c",i,t,-e/2,-n,s,e,s]]},legR:{p:[0,e,0],g:[["c",i,t,-e/2,n,s,e,s],["c",i,-t,-e/2,-n,s,e,s]]}}),en=(i,t,e,n,s,r=[],a=[])=>({armL:{p:[-t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...a]},armR:{p:[t,e,0],g:[["c",i,0,-n/2,.05,s,n,s],["s",i,0,-n,.1,s*1.7],...r]}}),ru=(i,t=[],e=[],n=[])=>({body:{p:[0,0,0],g:[["s","#f3ecd8",0,1.22,.02,.68,.64,.62],...ln(1.25,.3,.14,.19,"#2a1a30"),["b","#2a1a30",0,1.02,.28,.26,.06,.06,0,0,0,1],["c","#f3ecd8",0,.68,0,.12,.5,.12],["c","#f3ecd8",0,.8,0,.46,.1,.3],["c","#f3ecd8",0,.64,0,.4,.1,.26],...t]},...en("#f3ecd8",.34,.86,.34,.1,e,n),...In("#f3ecd8",.14,.42,.1)}),nc={champi:()=>({hop:1,body:{p:[0,0,0],g:[["t","#ffeccf",0,.4,0,.8,.8,.75],...on(.48,.33,.15),...Mn(.68,.36,.15),["h","#ff5d6c",0,.72,0,1.5,1.25,1.5],["s","#fff",.34,1.12,.3,.28,.16,.28,.6,0,-.6],["s","#fff",-.4,1.06,.15,.32,.18,.32,.2,0,.7],["s","#fff",0,1.3,-.1,.3,.12,.3]]}}),gobelin:()=>({body:{p:[0,0,0],g:[["s","#7a4b2a",0,.58,0,.6,.6,.5],["s","#6fce3f",0,1.08,.02,.74,.64,.66],...on(1.12,.32,.16,.13,"#7a1020"),["k","#6fce3f",-.52,1.14,0,.2,.55,.16,0,0,1.35],["k","#6fce3f",.52,1.14,0,.2,.55,.16,0,0,-1.35],["k","#5ab532",0,1.02,.42,.14,.3,.14,1.5]]},...en("#6fce3f",.36,.76,.28,.15,[["i","#b9b3a6",0,-.3,.24,.3]]),...In("#7a4b2a",.16,.32,.2)}),ours:()=>({body:{p:[0,0,0],g:[["s","#8a5532",0,.98,-.1,1.35,1.15,1.75],["s","#9c6440",0,1.3,.78,.96,.88,.86],["s","#d9a878",0,1.14,1.16,.5,.4,.4],["q","#1b1330",0,1.26,1.36,.2,.15,.14,0,0,0,1],...on(1.46,1.12,.2,.11),...Mn(1.62,1.12,.2),["s","#8a5532",-.38,1.7,.66,.32],["s","#8a5532",.38,1.7,.66,.32]]},...ep("#754627",.44,.55,.5,.38)}),magebois:()=>({body:{p:[0,0,0],g:[["k","#3f7d3a",0,.8,0,1.15,1.6,1.05],["s","#e8c39a",0,1.4,.06,.64,.6,.6],...on(1.44,.32,.14,.1),["k","#f3f0e4",0,1.02,.28,.5,.7,.25,3.14],["k","#5a3b22",0,1.98,-.04,.9,.8,.9,-.12],["c","#5a3b22",0,1.64,0,1.15,.07,1.1],["s","#ffd23b",.36,1.72,.3,.18]]},...en("#3f7d3a",.42,1.08,.36,.2,[["c","#7a4b2a",0,-.3,.24,.09,1.7,.09],["i","#ffd23b",0,.62,.24,.36]])}),arbre:()=>({body:{p:[0,0,0],g:[["t","#7a4f2c",0,1.3,0,1.7,2.6,1.5],...ln(1.9,.56,.3,.3,"#ffd23b"),["b","#2a1810",0,1.35,.68,.7,.2,.16,0,0,0,1],...Mn(2.14,.6,.3,"#4a2d18"),["s","#3fa84a",0,3.4,0,2.5,1.7,2.3],["s","#56c25c",-.85,3,.3,1.5,1.2,1.4],["s","#56c25c",.85,3.1,.2,1.5,1.2,1.4],["s","#6fd66b",0,3.9,.3,1.4,1,1.3],["s","#ff5d6c",.5,3.3,1,.26],["s","#ff5d6c",-.6,3.6,.8,.26]]},...en("#7a4f2c",.95,1.9,1.1,.36),...In("#66401f",.42,.5,.6)}),spectre:()=>({float:1,body:{p:[0,.3,0],g:[["h","#d7f5ee",0,1,0,1.15,1.7,1.05],["c","#d7f5ee",0,.78,0,1.15,.5,1.05],["k","#b2e6dc",-.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",.34,.4,0,.4,.5,.4,3.14],["k","#b2e6dc",0,.38,.2,.4,.5,.4,3.14],...ln(1.3,.42,.2,.27,"#1f6f6a"),["s","#1f6f6a",0,.98,.48,.22,.3,.1,0,0,0,1]]},...en("#d7f5ee",.6,1.2,.5,.2)}),golem:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,2.3,0,3.1,2.5,2.3],["i","#a3a9b8",0,3.55,.5,1.5,1.35,1.35],...ln(3.62,1.12,.28,.32,"#ffd23b"),["b","#4a4f5e",0,3.2,1.08,.7,.16,.2],["s","#58b04e",-.8,3.3,-.1,1.2,.5,1.1],["s","#58b04e",.95,3.2,0,1,.45,1],["i","#747a8a",-.5,2,.85,.8],["i","#ffd23b",.35,2.2,1,.5]]},...en("#8d93a3",1.65,2.9,1.5,.75),...In("#747a8a",.65,1.2,.85)}),boss:()=>({body:{p:[0,0,0],g:[["i","#7d8496",-.45,2.7,0,3,3,2.7],["i","#4a2f3d",.55,2.7,0,2.9,2.9,2.6],["s","#58b04e",-1,3.7,-.1,1.6,.7,1.5],["i","#ff7a1f",.9,2.7,1,.7],["i","#ff7a1f",1.2,1.9,.8,.5],["i","#ffb13b",.3,2.2,1.15,.45],["i","#9aa1b3",0,4.35,.5,1.9,1.6,1.7],["s","#fff",0,4.45,1.25,.8,.8,.4,0,0,0,1],["s","#ff2f3f",0,4.45,1.42,.46,.5,.24,0,0,0,1],["q","#1b1330",0,4.45,1.53,.2,.34,.12,0,0,0,1],["b","#3a3550",0,4.95,1.2,1.2,.22,.3,.2],["b","#2a1810",0,3.85,1.2,.9,.18,.2,0,0,0,1],["k","#ffe9c4",-.95,5.1,.3,.4,1.3,.4,0,0,.55],["k","#ffe9c4",.95,5.1,.3,.4,1.3,.4,0,0,-.55],["p","#ffcb2e",0,5.45,.3,.6,.8,.6]]},...en("#7d8496",1.9,3.5,1.9,.85,[["i","#ff7a1f",0,-1.9,.3,1]],[["s","#58b04e",0,-.3,0,1.1,.7,1.1]]),...In("#5a5f70",.8,1.4,1)}),colosse:i=>({body:{p:[0,0,0],g:[["i","#8d8577",0,1.25,0,1.8,1.6,1.4],["i","#aaa092",0,2.02,.22,1,.9,.9],...ln(2.06,.66,.19,.22,"#ffc24a"),["b","#5f584e",0,2.26,.58,.8,.14,.18],["s","#58b04e",-.5,1.9,-.1,.8,.34,.7],["s","#58b04e",.1,2.46,0,.6,.26,.56],["b",i,0,1.2,.66,.6,.6,.16],["i","#ffc24a",0,1.22,.78,.3],["b",i,0,.72,0,1.5,.2,1.2]]},...en("#8d8577",1.05,1.7,.9,.5,[["i","#aaa092",0,-1,.12,1]],[["i","#aaa092",0,-1,.12,1]]),...In("#7a7266",.4,.6,.5)}),golemin:()=>({body:{p:[0,0,0],g:[["i","#8d93a3",0,1.05,0,1.5,1.4,1.2],["i","#a3a9b8",0,1.72,.22,.85,.75,.75],...ln(1.76,.56,.16,.19,"#ffd23b"),["s","#58b04e",.2,1.62,-.25,.8,.4,.7]]},...en("#8d93a3",.82,1.35,.6,.36),...In("#747a8a",.32,.5,.4)}),diablotin:()=>({body:{p:[0,0,0],g:[["s","#ff5a36",0,.56,0,.6,.6,.5],["s","#ff5a36",0,1.02,.02,.74,.66,.66],...on(1.06,.32,.15,.13,"#5a0f00"),...Mn(1.26,.3,.15),["k","#ffd23b",-.24,1.45,0,.16,.4,.16,0,0,.35],["k","#ffd23b",.24,1.45,0,.16,.4,.16,0,0,-.35],["p","#b32814",-.5,.85,-.26,.7,.5,.08,0,0,1.2],["p","#b32814",.5,.85,-.26,.7,.5,.08,0,0,-1.2],["k","#b32814",0,.4,-.45,.14,.5,.14,-1.9]]},...en("#ff5a36",.36,.72,.28,.14,[["c","#3a2a20",0,-.2,.3,.06,.9,.06,.6],["p","#ffd23b",0,.2,.56,.3,.3,.08,.6]]),...In("#b32814",.16,.32,.18)}),sqarcher:()=>ru(0,[["h","#6b3a3a",0,1.26,-.05,.8,.8,.74]],[],[["o","#7a4b2a",0,-.3,.24,.8,1.5,.5,0,1.57]]),scorpion:()=>({body:{p:[0,0,0],g:[["s","#7b3fa0",0,.5,0,1.2,.62,1.6],["s","#8f4dbb",0,.55,.7,.85,.55,.6],...on(.76,.88,.17,.12,"#c2003a"),["s","#7b3fa0",0,.7,-.95,.5],["s","#7b3fa0",0,1.15,-1.15,.44],["s","#7b3fa0",0,1.6,-1,.4],["k","#a6e22e",0,1.8,-.66,.32,.65,.32,1.9]]},armL:{p:[-.55,.5,.6],g:[["c","#7b3fa0",-.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",-.14,0,.66,.5,.34,.56]]},armR:{p:[.55,.5,.6],g:[["c","#7b3fa0",.1,0,.25,.16,.55,.16,1.57],["s","#a45fd0",.14,0,.66,.5,.34,.56]]},...ep("#5c2c7a",.66,.42,.28,.14)}),golave:()=>({body:{p:[0,0,0],g:[["i","#4a3440",0,1.3,0,1.8,1.7,1.4],["i","#ff7a1f",0,1.3,.1,1.5,1.5,1.35,.5,.6,0,1],["i","#5a4050",0,2.08,.25,.9,.8,.8],...ln(2.12,.62,.17,.24,"#ffe14a"),["k","#ff9b2f",0,2.55,.1,.4,.6,.4]]},...en("#4a3440",.98,1.7,.8,.42,[["s","#ff7a1f",0,-.8,.16,.55]],[["s","#ff7a1f",0,-.8,.16,.55]]),...In("#4a3440",.36,.62,.5)}),troll:()=>({body:{p:[0,0,0],g:[["s","#d6362b",0,1.6,0,1.75,1.7,1.3],["s","#f0a07a",0,1.45,.32,1.15,1.1,.8],["s","#d6362b",0,2.55,.22,1,.9,.9],...on(2.65,.62,.2,.13),...Mn(2.86,.6,.22),["k","#fff",-.22,2.36,.62,.14,.32,.14],["k","#fff",.22,2.36,.62,.14,.32,.14],["s","#d6362b",0,2.48,.7,.3,.24,.3],["k","#2a1512",0,3.1,.1,.4,.6,.8],["c","#5a3b22",0,.95,0,1.4,.3,1.05]]},...en("#d6362b",1.02,2.1,.95,.4,[["t",Ti,0,-.7,.7,.45,1.6,.45,-1.2]]),...In("#a82318",.42,.85,.5)}),necro:()=>({body:{p:[0,0,0],g:[["k","#3a2358",0,.9,0,1.3,1.8,1.15],["s","#d8e8c8",0,1.62,.1,.6,.62,.56],...ln(1.66,.36,.13,.19,"#c04bff"),["h","#3a2358",0,1.58,-.04,.92,1.15,.88],["k","#c04bff",-.42,2.1,0,.14,.5,.14,0,0,.5],["k","#c04bff",.42,2.1,0,.14,.5,.14,0,0,-.5]]},...en("#3a2358",.48,1.2,.4,.22,[["c","#2a1a30",0,-.3,.24,.09,1.9,.09],["s","#7dff6b",0,.74,.24,.4]])}),zombie:()=>({body:{p:[0,0,0],g:[["s","#5a6b7a",0,.68,0,.6,.66,.46],["s","#9bc27a",0,1.22,.04,.68,.64,.62],...on(1.26,.32,.15,.11,"#8a1020"),["b","#4a2030",0,1.02,.32,.3,.1,.06,0,0,0,1]]},...en("#9bc27a",.38,.9,.36,.15),...In("#3a4450",.16,.4,.2)}),chevalier:()=>({body:{p:[0,0,0],g:[["s","#2b2b3a",0,1.5,0,1.4,1.4,1.05],["s","#3a3a4e",0,2.35,.06,.95,.95,.92],["b","#ff2f2f",0,2.38,.5,.6,.13,.1,0,0,0,1],["k","#ff2f2f",-.55,2.8,0,.26,.85,.26,0,0,.7],["k","#ff2f2f",.55,2.8,0,.26,.85,.26,0,0,-.7],["s","#454560",-.8,1.95,0,.7],["s","#454560",.8,1.95,0,.7],["b","#8a1020",0,1.35,-.56,1.2,1.8,.1,.15],["i","#ff2f2f",0,1.6,.5,.3]]},...en("#2b2b3a",.86,1.9,.75,.34,[["b","#6a6a86",0,-.2,.95,.1,.34,2.1,-.35],["b","#ff2f2f",0,-.62,.2,.5,.12,.14]]),...In("#2b2b3a",.36,.85,.42)}),squel:i=>ru(i,[["h",i,0,1.3,-.02,.8,.66,.74],["b",i,0,.72,.02,.5,.42,.34]],[["b","#cfd9e8",0,-.1,.4,.06,.12,.8,-.3]]),geant:i=>ru(i,[["k",ne,-.2,1.68,.1,.12,.34,.12,0,0,.25],["k",ne,0,1.74,.12,.12,.4,.12],["k",ne,.2,1.68,.1,.12,.34,.12,0,0,-.25],["c",ne,0,1.52,.02,.56,.1,.52],["b",i,0,.76,0,.56,.44,.4],["s",i,-.38,.96,0,.34,.26,.34],["s",i,.38,.96,0,.34,.26,.34]],[["b","#cfd9e8",0,-.1,.55,.1,.2,1.15,-.3],["b",ne,0,-.28,.08,.3,.1,.1]]),dragon:i=>({float:1,body:{p:[0,.7,0],g:[["s",i,0,1,-.1,1.1,.95,1.7],["s","#ffd08a",0,.85,.15,.8,.7,1.2],["s",i,0,1.62,.95,.8,.72,.9],["s",i,0,1.5,1.4,.5,.36,.55],...on(1.8,1.28,.22,.13),["k","#ffe9c4",-.26,2.1,.7,.16,.5,.16,-.6],["k","#ffe9c4",.26,2.1,.7,.16,.5,.16,-.6],["c","#ffe27a",0,1.36,.5,.62,.16,.6,.8],["k",i,0,.9,-1.35,.5,1.3,.45,-1.7]]},armL:{p:[-.5,1.75,-.1],wing:1,g:[["b",pe(i),-.85,.1,0,1.6,.07,.9,0,.2,-.2]]},armR:{p:[.5,1.75,-.1],wing:1,g:[["b",pe(i),.85,.1,0,1.6,.07,.9,0,-.2,.2]]}}),tourelle:i=>({body:{p:[0,0,0],g:[["c","#62646f",-.4,.3,.3,.16,.7,.16,.4,0,-.4],["c","#62646f",.4,.3,.3,.16,.7,.16,.4,0,.4],["c","#62646f",0,.3,-.42,.16,.7,.16,-.5],["s",i,0,.95,0,1,.8,1],["c",ne,0,.95,0,1.06,.12,1.06],["c","#3a3550",-.2,1.05,.66,.22,.8,.22,1.57],["c","#3a3550",.2,1.05,.66,.22,.8,.22,1.57],["s","#c93a2a",0,1.42,-.05,.26]]}}),soldat:i=>Ee(i,{torso:i,leg:"#6b5a4a",extra:[["h","#b9c3d3",0,1.42,-.02,.98,.9,.94],["k",i,0,1.98,0,.14,.3,.14]],right:[["c",Ti,.05,.1,.3,.07,1.9,.07,.6],["k",ec,.05,.86,.84,.18,.4,.1,.6]]}),cheval:i=>({body:{p:[0,0,0],g:[["b",i,0,1.75,-.2,1.62,.8,1.3],["b","#b9793f",0,1.7,-.1,1.5,1.2,2.6],["b","#a5672f",0,1.7,-.1,1.56,.12,2.66],["b","#b9793f",0,2.6,1.05,.7,1.7,.7,.45],["b","#c98a4d",0,3.3,1.6,.66,.6,1.2,.25],...on(3.45,1.95,.3,.13),["b",i,0,2.9,.72,.2,1.6,.3,.45],["p","#c98a4d",-.2,3.75,1.2,.2,.4,.16],["p","#c98a4d",.2,3.75,1.2,.2,.4,.16],["b",i,0,2.36,-.2,1.2,.12,1.3],["b","#8a5228",0,1.7,-1.5,.3,1.2,.2,.3],["b","#8a5228",-.55,.85,.9,.3,.9,.3],["b","#8a5228",.55,.85,.9,.3,.9,.3],["b","#8a5228",-.55,.85,-1.1,.3,.9,.3],["b","#8a5228",.55,.85,-1.1,.3,.9,.3]]},legL:{p:[0,.4,.9],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",ne,0,0,0,1.86,.14,.14]]},legR:{p:[0,.4,-1.1],wheel:1,g:[["c","#6b4a2b",-.8,0,0,.8,.2,.8,0,0,1.57],["c","#6b4a2b",.8,0,0,.8,.2,.8,0,0,1.57],["b",ne,0,0,0,1.86,.14,.14]]}}),coeur:i=>({body:{p:[0,0,0],g:[["c","#c9c2b4",0,.25,0,3.4,.5,3.4],["c","#e6dfd0",0,.6,0,2.5,.4,2.5],["c",i,0,.82,0,2,.12,2]]},armL:{p:[0,2.3,0],gem:1,g:[["p",i,0,.75,0,1.7,1.5,1.7],["p",i,0,-.6,0,1.7,1.2,1.7,3.14],["p","#fff",-.2,.8,.3,.5,.8,.3,0,0,0,1]]}}),frog:()=>({hop:1,body:{p:[0,0,0],g:[["s","#58d66d",0,.42,0,.9,.7,.85],["s","#58d66d",-.24,.84,.2,.34],["s","#58d66d",.24,.84,.2,.34],...on(.88,.32,.24,.12),["b","#1f7a33",0,.42,.42,.5,.05,.06,0,0,0,1],["s","#46b85a",-.44,.2,.1,.3,.3,.5],["s","#46b85a",.44,.2,.1,.3,.3,.5]]}})},np=new Map,sp=Object.keys(nc).flatMap(i=>nc[i].length?[[i,0],[i,1]]:[[i,2]]);function xa(i,t){let e=typeof i=="string"&&!nc[i].length?i:i+"|"+t,n=np.get(e);if(n)return n;let s=t<2?Ae[t]:"#c04bff",r=typeof i=="number"?ry[i](s):nc[i](s);n={parts:{},hop:r.hop,float:r.float};for(let a of["body","armL","armR","legL","legR"])r[a]&&(n.parts[a]={geo:ga(r[a].g,i==="golem"||i==="boss"||i==="cheval"||i==="arbre"?.06:.042),p:r[a].p,wing:r[a].wing,wheel:r[a].wheel,gem:r[a].gem});return np.set(e,n),n}var fi={tree:i=>[["t","#8a5a34",0,.7,0,.8,1.4,.8],["s",i<.5?"#2fa457":"#3bb562",0,2,0,2.3,1.7,2.3],["s",i<.5?"#45bd68":"#56cc74",.1,2.8,.05,1.6,1.3,1.6]],mush:()=>[["t","#fff0d8",0,.7,0,.8,1.4,.8],["h","#b45bff",0,1.3,0,2.3,1.9,2.3],["s","#fff",.5,1.95,.5,.4,.2,.4,.6,0,-.5],["s","#fff",-.5,1.9,.4,.45,.2,.45,.4,0,.6]],rock:i=>[["i","#8d93a3",0,.75,0,2.3,1.9,2.2,i*3,i*6,0],["i","#a3a9b8",.3,1.25,.2,1.2,1,1.1,i,i*4,1]],basalt:i=>[["c","#4b3b4a",0,.8+i*.3,0,1.3,1.6+i*.6,1.3,0,i*6],["c","#5f4c5e",-.62,.55,.4,.9,1.1,.9,0,i*3],["c","#3d303d",.55,.65,-.45,.95,1.3,.95]],crystal:i=>[["p","#ff4d5e",0,.95,0,1,2.3,1,.1,i*6,.1],["p","#ff7a6b",.5,.6,.4,.65,1.4,.65,.3,i,-.4],["p","#d62f4c",-.5,.6,.2,.6,1.3,.6,.1,i,.45],["i","#4b3b4a",0,.2,0,2,.7,2]],wall:()=>[["b","#d9d1c0",0,.8,0,2,1.6,2],["b","#efe8d8",0,1.68,0,2.1,.22,2.1]],brick:()=>[["b","#e0b070",0,.7,0,2,1.4,2],["b","#f4cd92",0,1.46,0,2.08,.2,2.08]],bush:()=>[["s","#5fd045",-.45,.5,.35,1.25,1.15,1.2],["s","#52bd3c",.5,.45,-.3,1.3,1.1,1.25],["s","#74e056",.35,.55,.5,1.05,1.1,1],["s","#4bb238",-.5,.5,-.45,1.15,1.15,1.1]],dry:()=>[["s","#d98a3a",-.45,.5,.35,1.25,1.1,1.2],["s","#c4742c",.5,.45,-.3,1.3,1.05,1.25],["s","#eba24e",.35,.55,.5,1.05,1.05,1],["s","#b5681f",-.5,.5,-.45,1.15,1.1,1.1]]};var ap=new re,ay=new $e,op=new F,lp=new F,_a=new Wt,cp=new F(0,1,0),oy=new $e,ly=new $e,ys=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},hp=new Map,up=i=>{let t=hp.get(i);return t||hp.set(i,t=new Wt(i)),t},cy=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e,au={},hy=(i,t)=>{var e;return au[e=i+"|"+t]||(au[e]=ga([-2,-1,0,1,2].flatMap(n=>[["i",n%2?"#a3998a":"#8d8577",n*i*.42,.75,0,1.5,2+n*n%3*.3,1.25,n,n*2,0]]).concat([["b",Ae[t],0,.25,.5,i*1.8,.18,.2],["b",Ae[t],0,.25,-.5,i*1.8,.18,.2]]),.05))},uy={18:1.3,16:1.18,5:1.25,6:1.35,12:1.22},ic=class{constructor(t,e){let n=this.r=new Yl({canvas:t,antialias:!0,powerPreference:"high-performance"});this.labels=e,this.scene=new ls,this.scene.background=new Wt("#2a1f45"),this.cam=new Ve(34,2,5,70),this.look=new F,this.shake=0,this.scene.add(new fs("#ffffff","#8a7fb0",2.3));let s=new ds("#fff1d0",1.7);s.position.set(-5,10,6),this.scene.add(s),this.mat=new ki({vertexColors:!0}),this.matD=this.mat.clone(),this.white=new xn({color:"#fff"}),this.ghost=new ki({vertexColors:!0,transparent:!0,opacity:.4}),this.ice=new ki({vertexColors:!0,color:"#8fd4ff",emissive:"#1f5f9f"}),this.gold=new ki({vertexColors:!0,emissive:"#8a6a10"}),this.pace=new ka(window.devicePixelRatio||1),this.objs=new Map,this.shots=new Map,this.fx=[],this.zo=new Map,this.dmg=[],this.free=[],this.time=0,this.wait=[],this.ground(),this.decor(),this.pools(),this.todo=sp.slice(),this.warmUp(),this.resize(),addEventListener("resize",()=>{this.pace.calm(),this.resize()})}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(this.pace.pr),this.r.setSize(t,e,!1);let n=t/e;this.cam.aspect=n,this.dist=n>1.9?22:n>1.4?24:n>.9?27:36,this.cam.updateProjectionMatrix()}ground(){let t=[],e=[],n=[],s=[],r=(o,l,c,d,f,h,u,m)=>{o.push(c,u,d,c,u,d+h,c+f,u,d,c+f,u,d,c,u,d+h,c+f,u,d+h),_a.set(m);for(let y=0;y<6;y++)l.push(_a.r,_a.g,_a.b)};for(let o=0;o<54;o++)for(let l=0;l<50;l++){let c=Qe[o*50+l];if(c===9)continue;let d=-50+l*2,f=-34+o*2,h=o+l&1,u=d+1,m=f+1,y;if(o>=34?y=h?"#f0cf8e":"#e8c47f":Math.abs(u)>37&&Math.abs(m)<9?y=h?"#dcd3c2":"#d2c8b5":Math.abs(m)<3?y=h?"#e9c98f":"#e2bf82":Math.abs(m)<9?y=h?"#a4e066":"#99d75c":m<0?y=h?"#6fcf6a":"#64c561":y=h?"#8f6a72":"#856069",c===3){let g=m>0;r(t,e,d,f,2,2,0,g?"#5a3b45":"#3f9a63");let _=(R,p)=>fn(u+R,m+p)===3?0:.22,M=_(-2,0),S=_(2,0),x=_(0,-2),b=_(0,2);r(n,s,d+M,f+x,2-M-S,2-x-b,.02,g?h?"#ff8a1f":"#ff7a14":h?"#4fc8f0":"#43bdea"),ys(o,l)>.4&&r(n,s,d+.5+ys(l,o)*.5,f+.7,.6,.16,.03,g?"#ffd23b":"#d5f6ff")}else{r(t,e,d,f,2,2,0,y);let g=ys(l,o);if(c===0&&g>.84&&o<34&&Math.abs(m)>3){let _=d+.3+ys(o,l+9)*1.2,M=f+.3+ys(o+5,l)*1.2,S=m<0?g>.93?"#ffe45c":"#8be07a":m>9?g>.95?"#ff9b3b":"#6f4d58":"#c5ef7c";r(t,e,_,M,.22,.22,.015,S),r(t,e,_+.3,M+.14,.16,.16,.015,S)}}}let a=(o,l,c)=>{let d=new Ne;d.setAttribute("position",new $t(o,3)),d.setAttribute("color",new $t(l,3));let f=new de(d,c);return f.matrixAutoUpdate=!1,this.scene.add(f),f};for(let[o,l,c]of[[-52,34,"#3f9a4d"],[-18,36,"#7cbd4a"],[18,22,"#5a414b"]])for(let d of[-72,50])r(t,e,d,o,22,l,-.02,c);r(t,e,-72,-52,144,18,-.03,"#3f9a4d"),r(t,e,-72,34,144,8,-.03,"#5a414b"),a(t,e,new xn({vertexColors:!0})),this.liquid=a(n,s,new xn({vertexColors:!0}));for(let o of[0,1]){let l=new de(new Oi(9.3,9.6,56),new xn({color:Ae[o]}));l.rotation.x=-Math.PI/2,l.position.set(o?43:-43,.03,0),this.scene.add(l)}}decor(){let t=r=>r.map(a=>a[0]==="s"?["q",...a.slice(1)]:a),e=new Map,n={},s=(r,a,o,l,c)=>{let d=r+"|"+Math.floor((a+50)/20)+"|"+Math.floor((o+34)/17),f=e.get(d);f||e.set(d,f=[]),f.push([a,o,l,c])};for(let[r,a,o]of[["tree",fi.tree,2],["mush",fi.mush,1],["rock",fi.rock,2],["basalt",fi.basalt,2],["crystal",fi.crystal,2],["wall",fi.wall,1],["brick",fi.brick,1],["bush",fi.bush,1],["dry",fi.dry,1]])for(let l=0;l<o;l++)n[r+l]=ga(t(a(l?.8:.2)),r==="wall"||r==="brick"?.035:.055);for(let r=0;r<54;r++)for(let a=0;a<50;a++){let o=Qe[r*50+a];if(o!==1&&o!==2)continue;let l=-50+a*2+1,c=-34+r*2+1,d=ys(a,r),f=d>.5?1:0,h=Math.floor(d*40)*.7;if(o===2){s(c>9&&r<34?"dry0":"bush0",l,c,.96,0);continue}r>=34?s("brick0",l,c,1,0):Math.abs(l)>38&&Math.abs(c)<11?s("wall0",l,c,1,0):c<-9?d>.86?s("mush0",l,c,.95,h):d<.12?s("rock"+f,l,c,.95,h):s("tree"+f,l,c,.95+d*.15,h):c>9?d>.75?s("crystal"+f,l,c,.95,h):s("basalt"+f,l,c,1+d*.1,h):s("rock"+f,l,c,.95,h)}for(let r=-4;r<38;r++)for(let a=-6;a<56;a++){if(r>=0&&r<34&&a>=0&&a<50)continue;let o=-50+a*2+1,l=-34+r*2+1,c=ys(a+60,r+60);c<.35||(Math.abs(l)<10?s("rock"+(c>.7?1:0),o,l,1,c*6):l<0?s("tree"+(c>.7?1:0),o,l,1.05,c*6):s("basalt"+(c>.7?1:0),o,l,1.05,c*6))}for(let[r,a]of e){let o=new qs(n[r.split("|")[0]],this.matD,a.length);a.forEach(([l,c,d,f],h)=>o.setMatrixAt(h,ap.compose(op.set(l,0,c),ay.setFromAxisAngle(cp,f),lp.setScalar(d)))),o.computeBoundingSphere(),o.matrixAutoUpdate=!1,this.scene.add(o)}}pools(){let t=(r,a,o,l=0)=>{let c=new qs(r,a,o);return c.frustumCulled=!1,c.count=0,c.renderOrder=l,c.instanceMatrix.setUsage(Ih),c.setColorAt(0,_a.set("#fff")),this.scene.add(c),c},e=r=>r.rotateX(-Math.PI/2),n=r=>new xn(r);this.shadow=t(e(new Ys(1,16)),n({color:"#1b1330",transparent:!0,opacity:.28,depthWrite:!1}),96,1),this.rings=t(e(new Oi(.86,1.08,24)),n({depthWrite:!1,transparent:!0,opacity:.95}),40,2),this.bar=t(new Fi(1,1),n({depthTest:!1,transparent:!0}),260,20),this.parts=t(new us(.5,0),n({}),180),this.bullet=t(new Wn(.5,8,6),n({}),80),this.bulletIn=t(new Wn(.5,6,5),n({color:"#1b1330",side:We}),80),this.P=[],this.domeG=new Wn(1,24,8,0,Math.PI*2,0,Math.PI/2),this.disc=e(new Ys(1,36)),this.ringG=e(new Oi(.9,1,36)),this.rect=e(new Fi(1,1)).translate(.5,0,0);let s=new Js;s.moveTo(0,-.5),s.lineTo(.86,-.5),s.lineTo(.86,-.5),s.lineTo(1,0),s.lineTo(.86,.5),s.lineTo(0,.5),this.arrow=e(new Zr(s)),this.aimM=new de(this.arrow,n({color:"#fff",transparent:!0,opacity:.6,depthWrite:!1})),this.aimC=new de(this.disc,this.aimM.material),this.aimM.renderOrder=this.aimC.renderOrder=3,this.aimM.visible=this.aimC.visible=!1,this.scene.add(this.aimM,this.aimC),this.num=[];for(let r=0;r<26;r++){let a=document.createElement("b");a.className="dmg",this.labels.append(a),this.num.push({e:a,t:0})}this.ni=0,this.names=Array.from({length:12}).map(()=>{let r=document.createElement("div");return r.className="name",this.labels.append(r),r})}put(t,e,n,s,r,a,o,l,c){if(t.count>=t.instanceMatrix.count)return;let d=t.count++;t.setMatrixAt(d,ap.compose(op.set(e,n,s),l||oy,lp.set(r,a,o))),c&&t.setColorAt(d,up(c))}burst(t,e,n,s,r=8,a=4,o=.3){for(;r-- >0;){this.P.length>175&&this.P.shift();let l=Math.random()*6.3,c=a*(.4+Math.random()*.7);this.P.push({x:t,y:e,z:n,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:2+Math.random()*a,c:Array.isArray(s)?s[Math.random()*s.length|0]:s,s:o*(.6+Math.random()*.7),t:0,l:.35+Math.random()*.3})}}flat(t,e,n,s,r){this.fx.length>36&&this.kill(this.fx.shift());let a=this.free.pop()||new de(t,new xn({transparent:!0,depthWrite:!1}));a.geometry=t,a.material.color.copy(up(e)),a.material.opacity=n,a.renderOrder=3,a.position.set(0,.06,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),this.scene.add(a);let o={m:a,t:0,life:s,f:r,o:n};return r(o,0),this.fx.push(o),o}kill(t){this.scene.remove(t.m),t.keep||this.free.push(t.m)}warmUp(){let t=this.warmS=new ls,e=new ds("#fff",1);t.add(new fs("#fff","#888",1),e),this.warmC=new Ve(40,1,.1,30),this.warmC.position.set(0,2,12),this.r.compile(this.scene,this.cam);for(let n of[this.white,this.ghost,this.ice,this.gold])t.add(new de(xa(0,0).parts.body.geo,n));for(this.r.render(t,this.warmC);t.children.length>2;)t.remove(t.children[2])}warm(){let t=this.todo.pop();if(!t)return;let e=xa(...t),n=Object.values(e.parts).map(s=>new de(s.geo,this.mat));this.warmS.add(...n),this.r.render(this.warmS,this.warmC),this.warmS.remove(...n)}number(t,e,n,s,r){let a=this.num[this.ni=(this.ni+1)%this.num.length];a.t=.7,a.x=t+(Math.random()-.5)*.8,a.y=e,a.z=n,a.e.textContent=s,a.e.className="dmg "+r}pos(t,e){return e<4?t.heroes[e]:t.units.get(e)}event(t,e,n){let[,s,r,a,o,l,c,d,f]=t,h=e.heroes[n];if(this.known(t,n))return!0;if(s==="s"){let u=Math.max(0,e.delay*.4);this.shots.set(r,{x:a,y:o,a:l,v:c,left:d,look:f,x0:a,t:0,to:t[10]??-1})}else if(s==="x"){let u=this.shots.get(r);if(u&&this.burst(a,1,o,Ql[u.look][0],l?12:4,l?5:3,l?.4:.22),l){let m=u?Ql[u.look][0]:"#fff";this.ringFx(a,o,l,m)}this.shots.delete(r)}else if(s==="d"){let u=this.pos(e,r);if(!u)return;this.time-(u.flash||0)>.16&&(u.flash=this.time+.07),(o===n||r===n||o>=0&&Math.hypot(u.x-this.look.x,u.y-this.look.z)<9&&a>200)&&this.number(u.x,2.2+(u.key?kt[u.key].h*.35:.6),u.y,a,r===n?"bad":o===n?a>900?"big":"":"soft"),r===n&&a>u.mhp*.12&&(this.shake=.3)}else if(s==="e"){let u=e.heroes[r];u&&this.number(u.x,2.8,u.y,"Esquiv\xE9","soft")}else if(s==="h"){let u=this.pos(e,r);u&&a>30&&(this.number(u.x,2.6,u.y,"+"+a,"heal"),this.burst(u.x,1,u.y,"#7dff8a",5,2,.22))}else if(s==="k"){let u=a>=200?1:kt[Zn[a]].rk;this.burst(o,1,l,a>=200?["#fff",Ae[this.teams?.[r]??0]]:["#fff","#d9c9ff","#b48cff"],10+u*8,4+u,.35+u*.12),(Zn[a]==="cheval"||Zn[a]==="coeur"||Zn[a]==="boss")&&(this.shake=.8,this.burst(o,2,l,["#ffb13b","#8a5228"],40,8,.6)),this.units?.delete(r)}else if(s==="g")l===n&&this.number(r,1.6,a,"+"+o,"gold"),this.burst(r,1,a,"#ffcb2e",6,3,.2);else if(s==="u"){let u=e.heroes[r];u&&(this.ringFx(u.x,u.y,2,"#ffe27a"),this.burst(u.x,1,u.y,["#ffe27a","#fff"],12,4,.25),r===n&&this.number(u.x,3.2,u.y,"Niveau "+a,"gold"))}else if(s==="c"){let u=e.heroes[r];u&&(this.ringFx(u.x,u.y,2.6,wi[Cn(a)]),this.burst(u.x,1,u.y,[wi[Cn(a)],"#fff"],22,5,.35))}else if(s==="v"){let u=e.heroes[r];u&&this.slash(u,a)}else if(s==="f"){for(let u=0;u<12;u++){let m=o+(Math.random()-.5)*.8,y=7+Math.random()*6;this.P.push({x:r+Math.cos(o)*.8,y:1,z:a+Math.sin(o)*.8,vx:Math.cos(m)*y,vz:Math.sin(m)*y,vy:.6,c:["#ffd23b","#ff8a1f","#ff4d1f"][u%3],s:.3+Math.random()*.4,t:0,l:l/13+.1,nog:1})}this.P.length>175&&this.P.splice(0,this.P.length-175)}else if(s==="l"){let u=t.slice(2);for(let m=0;m+3<u.length;m+=2)this.bolt(u[m],u[m+1],u[m+2],u[m+3])}else if(s==="a"){let u=[["#7dff6b",6],["#c9b28a",16],["#9fe4ff",20],["#fff3a8",16],["#ff7a1f",34],["#b48cff",8],["#ff2f4f",26],["#ff8a1f",14],["#5fe0c8",22],["#a566ff",26],["#3dffc0",26],["#d6fbff",10]][r];this.ringFx(a,o,l,u[0]),this.burst(a,.5,o,[u[0],"#fff"],u[1],3+l,.3+(r===4?.25:0)),(r===1||r===4)&&Math.hypot(a-this.look.x,o-this.look.z)<14&&(this.shake=Math.max(this.shake,r===4?.7:.4))}else if(s==="o"){let u=e.heroes[r];u&&r!==n&&this.roll(u)}else if(s==="j")this.sword(r,a),this.burst(r,.5,a,["#fff3a8","#ffcb2e"],10,5,.3),this.shake=Math.max(this.shake,.35);else if(s==="w")this.warn(r,a,o,l,c,d,f,t[9]);else if(s==="r")for(let u=1;u<l;u+=1.3)this.burst(r+Math.cos(o)*u,.3,a+Math.sin(o)*u,["#7a4f2c","#58b04e"],3,3,.5)}mineShot(t,e,n){let s=e.count||1;for(let r=0;r<s;r++){let a=n+(r-(s-1)/2)*(e.fan||0),o="p"+(this.pn=(this.pn||0)+1);this.shots.set(o,{x:t.x+Math.cos(a)*t.r0,y:t.y+Math.sin(a)*t.r0,a,v:e.v,left:e.range,look:e.look,t:0,pred:1,pierce:e.pierce,splash:e.splash}),this.wait.push({k:"s",look:e.look,id:o,t:this.time})}}mineHit(t,e,n,s){e.fire?this.event([0,"f",t.x,t.y,n,e.range,-1],{heroes:[]},-1):this.slash(t,e.range*(s?1.25:1)),this.wait.push({k:e.fire?"f":"v",t:this.time})}known(t,e){let n=t[1],s=n==="s"?t[9]:n==="v"?t[2]:n==="f"?t[6]:-1;if(s!==e||s<0||!this.wait.length)return!1;this.wait=this.wait.filter(o=>this.time-o.t<1.2);let r=this.wait.findIndex(o=>o.k===n&&(n!=="s"||o.look===t[8]));if(r<0)return!1;let a=this.wait.splice(r,1)[0];if(n==="s"){let o=this.shots.get(a.id);this.shots.delete(a.id),o&&(o.a+=Math.atan2(Math.sin(t[5]-o.a),Math.cos(t[5]-o.a))*.5,this.shots.set(t[2],o))}return!0}ringFx(t,e,n,s){this.flat(this.ringG,s,.9,.4,(r,a)=>{r.m.position.set(t,.08,e);let o=n*(.3+.7*Math.sqrt(a));r.m.scale.set(o,1,o),r.m.material.opacity=1-a}),this.flat(this.disc,s,.4,.35,(r,a)=>{r.m.position.set(t,.06,e),r.m.scale.set(n,1,n),r.m.material.opacity=.4*(1-a)})}slash(t,e){let n=this.slashG||(this.slashG={}),s=e.toFixed(1),r=n[s]||(n[s]=new Oi(e*.45,e,14,1,-1.1,2.2).rotateX(-Math.PI/2));this.flat(r,"#ffffff",.7,.16,(a,o)=>{a.m.position.set(t.x,.8,t.y),a.m.rotation.y=-t.ang+(o-.5)*.5,a.m.material.opacity=.7*(1-o)})}bolt(t,e,n,s){let a=t,o=e;for(let l=1;l<=5;l++){let c=l/5,d=l<5?1:0,f=t+(n-t)*c+(Math.random()-.5)*d,h=e+(s-e)*c+(Math.random()-.5)*d,u=Math.hypot(f-a,h-o),m=Math.atan2(h-o,f-a),y=a,g=o;this.flat(this.rect,l%2?"#fff":"#8fe9ff",1,.25,(_,M)=>{_.m.position.set(y,1,g),_.m.rotation.y=-m,_.m.scale.set(u,1,.22*(1-M))}),a=f,o=h}this.burst(n,1,s,["#8fe9ff","#fff"],8,4,.25)}warn(t,e,n,s,r,a,o,l){let c=o===2?"#ff2f3f":Ae[o]||"#fff";if(t===0)this.flat(this.disc,c,.2,r,d=>{d.m.position.set(e,.05,n),d.m.scale.set(s,1,s)}),this.flat(this.disc,c,.35,r,(d,f)=>{d.m.position.set(e,.055,n),d.m.scale.set(s*f,1,s*f)}),this.flat(this.ringG,c,.9,r,d=>{d.m.position.set(e,.06,n),d.m.scale.set(s,1,s)});else for(let d of[0,1])this.flat(this.rect,c,d?.35:.2,r,(f,h)=>{f.m.position.set(e,.05+d*.005,n),f.m.rotation.y=-a,f.m.scale.set(s*(d?h:1),1,l*2)})}obj(t,e,n){let s=this.objs.get(t);if(s&&s.key===e&&s.team===n)return s;s&&this.scene.remove(s.g);let r=xa(e,n),a=new ei;s={g:a,key:e,team:n,m:r,p:{},an:-1,swing:0,ph:Math.random()*6,a:void 0,mats:this.mat};for(let o in r.parts){let l=new de(r.parts[o].geo,this.mat);l.position.set(...r.parts[o].p),s.p[o]=l,a.add(l)}return this.scene.add(a),this.objs.set(t,s),s}draw(t,e,n,s,r){let a=e.p,o=e.m;e.ph+=n*(s?11:2.6);let l=Math.sin(e.ph);e.a=e.a===void 0?t.ang:cy(e.a,t.ang,Math.min(1,n*16)),e.g.rotation.y=Math.PI/2-e.a;let c=t.anL??t.an;e.an!==c&&(e.an>=0&&(e.swing=1),e.an=c),e.swing=Math.max(0,e.swing-n*4.2);let d=e.swing>0?Math.sin((1-e.swing)*Math.PI):0,f=0,h=1;if(o.hop){let y=s?Math.abs(Math.sin(e.ph*.55)):0;f=y*.55,h=1+(s?(y-.5)*.22:l*.04)}else o.float?f=Math.sin(e.ph*.5)*.15+.1:(f=s?Math.abs(l)*.1:0,h=1+(s?0:l*.018));e.g.position.set(t.x,f,t.y);let u=e.k=(e.k||1)+((t.scale||1)-(e.k||1))*Math.min(1,n*8);if(e.g.scale.set(u*(2-h),u*h,u*(2-h)),a.body.rotation.x=s&&!o.float?.1:0,a.body.rotation.x+=d*.22,a.body.rotation.y=d*-.25,a.legL&&(o.parts.legL.wheel?s&&(a.legL.rotation.x+=n*4,a.legR.rotation.x+=n*4):(a.legL.rotation.x=s?l*.8:0,a.legR.rotation.x=s?-l*.8:0)),a.armL)if(o.parts.armL.gem)a.armL.rotation.y+=n*1.2,a.armL.position.y=2.3+Math.sin(e.ph*.8)*.15;else if(o.parts.armL.wing){let y=Math.sin(this.time*9)*.5;a.armL.rotation.z=-y,a.armR.rotation.z=y}else a.armL.rotation.x=s?-l*.6:l*.05,a.armR.rotation.x=(s?l*.5:0)-d*1.9,e.key!==0&&d&&(a.armL.rotation.x-=d*.7);let m=t.flash>this.time?this.white:t.fl&64?this.ghost:t.fl&1&&!(t.fl&4)?this.ice:t.fl&32?this.gold:this.mat;if(e.mats!==m){e.mats=m;for(let y in a)a[y].material=m}}label(t,e,n,s,r,a,o){let l=this.proj(e,n,s);t._h&&(t._h=!1,t.style.display="");let c=`translate(${l.x|0}px,${l.y|0}px) translate(-50%,-100%)`;t._p!==c&&(t.style.transform=t._p=c);let d=r+"|"+a;t._t!==d&&(t._t=d,t.innerHTML="<i></i><span></span>",t.firstChild.textContent=r,t.lastChild.textContent=a),t._c!==o&&t.style.setProperty("--c",t._c=o)}unlabel(t){t._h||(t._h=!0,t.style.display="none")}healthBar(t,e,n,s,r,a,o){let l=this.cam.quaternion,c=s+.14;this.put(this.bar,t,e,n,c,.34,1,l,"#1b1330"),this.put(this.bar,t,e,n,s,.2,1,l,"#4a3b63"),r=Math.max(0,Math.min(1,r)),r>0&&this.put(this.bar,t-s*(1-r)/2,e,n,s*r,.2,1,l,a),o>=0&&(this.put(this.bar,t-c/2-.14,e,n,.36,.36,1,l,"#1b1330"),this.put(this.bar,t-c/2-.14,e,n,.24,.24,1,l,wi[o]))}frame(t,e,n,s,r){this.time+=s,this.teams=n.map(x=>x.team),this.pace.step(s)&&this.resize();let a=t.heroes[e];if(!a)return;let o=a;(a.fl&128||a.dead>0)&&t.step===4&&(o=t.heroes.find(x=>x.id!==e&&n[x.id].team===n[e].team&&!(x.fl&128))||a);let l=Math.hypot(this.look.x-o.x,this.look.z-o.y)>12,c=l?1:Math.min(1,s*9);this.look.x+=(o.x-this.look.x)*c,this.look.z+=(o.y-this.look.z)*c,this.shake=Math.max(0,this.shake-s*1.8);let d=this.shake*.35,f=this.dist;this.cam.position.set(this.look.x+(Math.random()-.5)*d,f*.83,this.look.z+f*.56+(Math.random()-.5)*d),this.cam.lookAt(this.look.x,0,this.look.z-.6),this.cam.updateMatrixWorld();for(let x of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn])x.count=0;let h=f*.34*Math.max(this.cam.aspect,1.2)+4,u=f*.42+4,m=x=>Math.abs(x.x-this.look.x)<h&&Math.abs(x.y-this.look.z)<u,y=this.seen||(this.seen=new Set);y.clear();let g=n[e].team,_=t.heroes.filter(x=>n[x.id].team===g&&!x.dead&&!(x.fl&128));t.heroes.forEach((x,b)=>{let R=n[b].team,p=this.names[b],v=R!==g,w=Na(x.x,x.y);if(x.vis=!(x.dead>0||x.fl&128||x.hp<=0)&&!(v&&(x.fl&64||w)&&!_.some(N=>Math.hypot(N.x-x.x,N.y-x.y)<(x.fl&64?1.8:4))&&!(x.fireT>this.time)),x.lan!==x.an&&(x.lan=x.an,x.fireT=this.time+1),!x.vis||!m(x))return this.unlabel(p);x.scale=x.fl&16?1.45:1,x.scale*=x.fl&65536?1.5:uy[x.cls]||1.08;let E=x.fl&4?"frog":x.fl&65536?"colosse":x.cls,C=this.obj(b,E,R);y.add(b);let P=b===e?x.moving:Math.hypot(x.x-(x.ox??x.x),x.y-(x.oy??x.y))>s*1.2;if(x.ox=x.x,x.oy=x.y,this.draw(x,C,s,P),this.tumble(x,C),x.fl&2048&&(C.g.rotation.y=this.time*20,this.time-(x.spinT||0)>.16&&(x.spinT=this.time,this.ringFx(x.x,x.y,3.2,"#fff"))),x.fl&4096&&this.put(this.rings,x.x,.5,x.y,1.2,1,1.2,null,"#ff7a1f"),x.fl&8192&&(this.put(this.rings,x.x,.4,x.y,1.4,1,1.4,null,"#ffd23b"),Math.random()<s*25&&this.P.push({x:x.x+Math.random()-.5,y:.4,z:x.y+Math.random()-.5,vx:0,vz:0,vy:4,c:["#ffd23b","#ff8a1f"][Math.random()*2|0],s:.35,t:0,l:.45,nog:1})),x.fl&16384){let N=1.25+Math.sin(this.time*24)*.08;this.put(this.rings,x.x,.6,x.y,N,1,N,null,"#d6fbff"),this.put(this.rings,x.x,1.3,x.y,N*.9,1,N*.9,null,"#fff")}if(x.souls&&Math.random()<s*x.souls*2&&this.P.push({x:x.x+(Math.random()-.5)*1.4,y:.4,z:x.y+(Math.random()-.5)*1.4,vx:0,vz:0,vy:2.2,c:"#3dffc0",s:.26,t:0,l:.7,nog:1}),x.air&&(C.g.position.y+=x.air),this.put(this.shadow,x.x,.02,x.y,.7*x.scale,1,.7*x.scale),this.put(this.rings,x.x,.035,x.y,.85*x.scale,1,.85*x.scale,null,Ae[R]),t.g[R][5]&&this.put(this.rings,x.x,.045,x.y,.62*x.scale,1,.62*x.scale,null,"#ffb21f"),b===e&&this.put(this.rings,x.x,.04,x.y,1.08*x.scale,1,1.08*x.scale,null,"#fff"),x.fl&131072){let N=1.2+Math.sin(this.time*6)*.06;this.put(this.rings,x.x,.5,x.y,N,1,N,null,"#ffe27a"),this.put(this.rings,x.x,1.3,x.y,N,1,N,null,"#fff6c8")}x.fl&8&&this.put(this.rings,x.x,.9,x.y,1.3,1,1.3,null,"#cfe4ff");let L=2.5*x.scale+.25;this.healthBar(x.x,L,x.y,1.9,x.hp/x.mhp,Ae[R]),this.label(p,x.x,L+.45,x.y,x.lvl,n[b].name,b===e?"#fff":R?"#ff9a9a":"#9fcaff")});let M=4;for(let x of t.units.values()){if(!m(x))continue;let b=kt[x.key];if(x.key==="spectre"&&!(x.hp<x.mhp)&&!_.some(p=>Math.hypot(p.x-x.x,p.y-x.y)<5.5))continue;if(x.key==="double"){let p=t.heroes[x.own],v=x.team!==g;if(!p)continue;y.add(x.id),x.scale=1.08,this.draw(x,this.obj(x.id,x.fl&4?"frog":p.cls,x.team),s,!!(x.fl&512)),this.put(this.shadow,x.x,.02,x.y,.76,1,.76),this.put(this.rings,x.x,.035,x.y,.92,1,.92,null,Ae[x.team]),t.g[x.team][5]&&this.put(this.rings,x.x,.045,x.y,.67,1,.67,null,"#ffb21f"),this.healthBar(x.x,2.95,x.y,v?1.9:1.2,(v?p.hp/p.mhp:1)*x.hp/x.mhp,Ae[x.team]),v&&M<this.names.length&&this.label(this.names[M++],x.x,3.4,x.y,p.lvl,n[x.own].name,x.team?"#ff9a9a":"#9fcaff");continue}let R=this.obj(x.id,x.fl&4?"frog":x.key,x.team);y.add(x.id),x.scale=Math.min(1,(this.time-(x.t0??(x.t0=this.time)))*4+.1)*(b.size||1),this.draw(x,R,s,!!(x.fl&512)),this.put(this.shadow,x.x,.02,x.y,x.team===2||!b.pet?b.r*1.1:b.r,1,b.r*1.1),(b.pet||b.army)&&this.put(this.shadow,x.x,.025,x.y,0,0,0),(x.hp<x.mhp||b.rk>0||x.key==="coeur"||x.key==="cheval"||b.keep)&&this.healthBar(x.x,b.h+.7+(x.key==="coeur"?.6:0),x.y,x.key==="boss"?5:x.key==="coeur"?3.6:b.rk===3||x.key==="cheval"||b.keep?3:b.rk===2?2.2:1.4,x.hp/x.mhp,x.team===2?"#ffc93b":Ae[x.team],x.team===2?b.rk:-1)}for(;M<this.names.length;)this.unlabel(this.names[M++]);for(let[x,b]of this.objs)y.has(x)||(this.scene.remove(b.g),this.objs.delete(x));let S=new Set;for(let[x,b,R,p,v,w,E]of t.zones){if(S.add(x),b===11){let P=this.zo.get(x);P||(P=new de(hy(v,w),this.mat),P.position.set(R,-2,p),P.rotation.y=-E,this.zo.set(x,P),this.scene.add(P)),P.position.y=Math.min(0,P.position.y+s*12);continue}let C=this.zo.get(x);if(!C){let P=b===3,L=b>8;if(C=new de(P?this.domeG:this.disc,new xn({color:b===9?"#8a3dff":b===10?"#1b0b33":Ae[w],transparent:!0,opacity:P?.26:b===9?.85:b===10?.6:.3,depthWrite:!1})),L){let N=new de(this.ringG,new xn({color:Ae[w],transparent:!0,opacity:.95,depthWrite:!1}));N.position.y=.02,N.renderOrder=3,C.add(N)}C.position.set(R,.05,p),C.scale.set(v,P?v*.8:1,v),P&&this.ringFx(R,p,v,"#fff3a8"),C.renderOrder=2,this.zo.set(x,C),this.scene.add(C)}if(b>8){if(Math.random()<s*(b===9?18:60)){let P=Math.random()*6.3,L=b===9?v*.8:v,N=b===9?0:-v/.5;this.P.push({x:R+Math.cos(P)*L,y:.3,z:p+Math.sin(P)*L,vx:Math.cos(P)*N,vz:Math.sin(P)*N,vy:b===9?3:.6,c:["#c58bff","#8a3dff","#fff"][Math.random()*3|0],s:.34,t:0,l:.48,nog:1})}}else if(b===4){if(Math.random()<s*45){let P=Math.random()*6.3,L=Math.sqrt(Math.random())*v;this.P.push({x:R+Math.cos(P)*L,y:.2,z:p+Math.sin(P)*L,vx:0,vz:0,vy:3.5,c:["#ffd23b","#ff8a1f","#ff4d1f"][Math.random()*3|0],s:.4,t:0,l:.45,nog:1})}}else if(b!==3&&Math.random()<s*40){let P=Math.random()*6.3,L=Math.sqrt(Math.random())*v;this.P.push({x:R+Math.cos(P)*L,y:4.5,z:p+Math.sin(P)*L,vx:0,vz:0,vy:-14,c:"#fff0c9",s:.16,t:0,l:.32,nog:1,tall:6})}}for(let[x,b]of this.zo)S.has(x)||this.unzone(x,b);for(let[x,b]of this.shots){let R=b.v*s,p=b.to>=0?this.pos(t,b.to):null;if(p){let C=Math.hypot(p.x-b.x,p.y-b.y);C>.1&&(b.a=Math.atan2(p.y-b.y,p.x-b.x)),R=Math.min(R,Math.max(0,C-.3)),b.left-=b.v*s-R}if(b.x+=Math.cos(b.a)*R,b.y+=Math.sin(b.a)*R,b.left-=R,b.left<-1){this.shots.delete(x);continue}if(b.pred&&!b.hide&&(b.hide=b.left<0||[1,9].includes(fn(b.x,b.y))||!b.pierce&&(t.heroes.some(C=>C.vis&&n[C.id].team!==g&&Math.hypot(C.x-b.x,C.y-b.y)<.9)||[...t.units.values()].some(C=>C.team!==g&&C.hp>0&&Math.hypot(C.x-b.x,C.y-b.y)<kt[C.key].r+.3))),b.hide)continue;let v=Ql[b.look],w=v[1]*1.7,E=ly.setFromAxisAngle(cp,-b.a);this.put(this.bulletIn,b.x,1,b.y,w*v[2]+.12,w+.12,w+.12,E),this.put(this.bullet,b.x,1,b.y,w*v[2],w,w,E,v[0]),b.look===1&&Math.random()<.5&&this.P.push({x:b.x,y:1,z:b.y,vx:0,vz:0,vy:1,c:"#ffd23b",s:.4,t:0,l:.25,nog:1})}this.P=this.P.filter(x=>{if(x.t+=s,x.t>x.l)return!1;x.nog||(x.vy-=14*s),x.x+=x.vx*s,x.y=Math.max(.1,x.y+x.vy*s),x.z+=x.vz*s;let b=x.s*(1-x.t/x.l*.9);return this.put(this.parts,x.x,x.y,x.z,b,b*(x.tall||1),b,null,x.c),!0}),this.fx=this.fx.filter(x=>(x.t+=s,x.t>=x.life?(this.kill(x),!1):(x.f(x,x.t/x.life),!0)));for(let x of this.num)if(x.t>0){x.t-=s;let b=this.proj(x.x,x.y+(.7-x.t)*1.8,x.z);x.e.style.transform=`translate(${b.x|0}px,${b.y|0}px) translate(-50%,-50%) scale(${Math.min(1,(.7-x.t)*9)})`,x.e.style.opacity=x.t<.2?x.t*5:1,x.t<=0&&(x.e.style.opacity=0)}this.aimM.visible=this.aimC.visible=!1,r&&(r.r&&(this.aimC.visible=!0,this.aimC.position.set(r.x,.07,r.y),this.aimC.scale.set(r.r,1,r.r)),r.len&&(this.aimM.visible=!0,this.aimM.position.set(a.x,.07,a.y),this.aimM.rotation.y=-r.a,this.aimM.scale.set(r.len,1,r.w))),this.liquid.material.color.setScalar(.92+Math.sin(this.time*1.6)*.08);for(let x of[this.shadow,this.rings,this.bar,this.parts,this.bullet,this.bulletIn]){let b=x.count;if(x.visible=b>0)for(let[R,p]of[[x.instanceMatrix,16],[x.instanceColor,3]])R.clearUpdateRanges(),R.addUpdateRange(0,b*p),R.needsUpdate=!0}this.r.render(this.scene,this.cam)}proj(t,e,n){let s=this._v||(this._v=new F);return s.set(t,e,n).project(this.cam),{x:(s.x*.5+.5)*this.w,y:(-s.y*.5+.5)*this.h}}clear(){for(let t of this.objs.values())this.scene.remove(t.g);this.objs.clear(),this.shots.clear(),this.wait=[],this.fx.forEach(t=>this.kill(t)),this.fx=[],this.P=[];for(let[t,e]of this.zo)this.unzone(t,e)}unzone(t,e){this.scene.remove(e);for(let n of e.children)n.material.dispose();e.material!==this.mat&&e.material.dispose(),this.zo.delete(t)}sword(t,e){let n=new de(this.swordG||(this.swordG=ga([["b","#fff3a8",0,1.6,0,.34,2.6,.12],["p","#fff3a8",0,.2,0,.34,.5,.12,3.14],["b","#ffcb2e",0,3,0,1.1,.2,.2],["c","#9a5b2c",0,3.4,0,.16,.7,.16]],.06)),this.mat);this.scene.add(n);let s={m:n,t:0,life:.6,keep:1,f:(r,a)=>{n.position.set(t,Math.max(0,6-a*30)-(a>.75?(a-.75)*12:0),e)}};s.f(s,0),this.fx.push(s)}roll(t){t.rollT=this.time,this.burst(t.x,.2,t.y,["#fff","#d9d2ea"],7,3,.25)}tumble(t,e){let n=(this.time-(t.rollT??-9))/(Rn.t+.06),s=n<1?n*Math.PI*2:0,r=.85*t.scale;if(e.g.rotation.order="YXZ",e.g.rotation.x=s,!s)return;let a=e.g.rotation.y,o=Math.sin(s)*r;e.g.position.y+=r*(1-Math.cos(s)),e.g.position.x-=Math.sin(a)*o,e.g.position.z-=Math.cos(a)*o}portraits(t,e){let s=this.r,r=new ls,a=new Ve(30,1,.1,20),o=[],l=document.createElement("canvas"),c=l.getContext("2d");l.width=l.height=224,r.add(new fs("#fff","#8a7fb0",2.6));let d=new ds("#fff",2);d.position.set(-2,4,5),r.add(d),a.position.set(0,1.9,4.6),a.lookAt(0,1.12,0),s.setPixelRatio(1),s.setSize(224,224,!1);for(let f=0;f<t;f++){let h=new ei,u=xa(f,e);for(let m in u.parts){let y=new de(u.parts[m].geo,this.mat);y.position.set(...u.parts[m].p),h.add(y)}h.rotation.y=.35,h.scale.setScalar(.95),r.add(h),r.background=new Wt(wi[Cn(f)]),s.render(r,a),c.drawImage(s.domElement,0,0,224,224),o.push(l.toDataURL("image/jpeg",.85)),r.remove(h)}return this.resize(),o}};var Ma=class{constructor(){this.heroes=[],this.units=new Map,this.p=[0,0,0,-1],this.g=[[0,0,0,0,0,0],[0,0,0,0,0,0]],this.zones=[],this.t=-1,this.lastEv=0,this.off=null,this.delay=.1,this.late=.03,this.every=.06,this.auto=!0,this.last=0,this.events=[],this.at=0}get stage(){return this.p[0]}get step(){return this.p[1]}apply(t,e){if(t.t<=this.t)return!1;let n=t.t-this.t;this.t=t.t,this.at=e;let s=t.t-e;this.off=this.off===null||Math.abs(s-this.off)>1?s:s>this.off?this.off+(s-this.off)*.3:this.off+(s-this.off)*.03,n<1&&(this.every+=(n-this.every)*.1);let r=Math.min(.4,Math.max(0,this.off-s));this.late=r>this.late?this.late+(r-this.late)*.5:this.late+(r-this.late)*.02,this.p=t.p,this.left=t.p[2],this.g=t.g,this.zones=t.z,t.h.forEach((o,l)=>{var B;let c=(B=this.heroes)[l]||(B[l]={id:l,q:[]}),[d,f,h,u,m,y,g,_,M,S,x,b,R,p,v,w,E,C,P,L,N]=o;c.tp!==void 0&&c.tp!==p&&(c.q=[]),Object.assign(c,{cls:d,lvl:f,xp:h,hp:u,mhp:m,an:M,cdS:S/10,sup:x,fl:b,dead:R/10,tp:p,k:v,d:w,dmgOut:E,gold:C,has:P,purse:L,souls:N,tx:y/50,ty:g/50}),this.sample(c,t.t,y/50,g/50,_/50,n)});for(let o of t.x)this.units.delete(o);let a=t.F?new Set:null;for(let o of t.u){let[l,c,d,f,h,u,m,y,g,_,M]=o;a?.add(l);let S=this.units.get(l);S||this.units.set(l,S={id:l,q:[],born:e}),Object.assign(S,{kind:c,key:Zn[c],team:d,hp:u,mhp:m,an:g,fl:_,own:M}),this.sample(S,t.t,f/20,h/20,y/20,n)}if(a)for(let o of this.units.keys())a.has(o)||this.units.delete(o);for(let o of t.v)o[0]>this.lastEv&&(this.lastEv=o[0],this.events.push(o));return!0}sample(t,e,n,s,r,a){let o=t.q,l=o[o.length-1];for(l&&Math.hypot(l.x-n,l.y-s)>6?o.length=0:l&&e-l.t>a*1.6&&o.push({t:e-a,x:l.x,y:l.y,a:l.a}),o.push({t:e,x:n,y:s,a:r});o.length>8;)o.shift();t.x===void 0&&(t.x=n,t.y=s,t.ang=r)}update(t){let e=Math.min(.1,t-this.last);if(this.last=t,this.auto){let r=Math.max(.06,Math.min(.4,this.every*1.1+this.late+.01)),a=r-this.delay;this.delay+=Math.sign(a)*Math.min(Math.abs(a),e*(a>0?.25:.06))}let n=t+(this.off||0)-this.delay,s=r=>{let a=r.q;if(!a.length)return;let o=a.length-1;for(;o>0&&a[o].t>n;)o--;let l=a[o],c=a[o+1]||l,d=c===l?0:Math.max(0,Math.min(1,(n-l.t)/(c.t-l.t)));if(r.x=l.x+(c.x-l.x)*d,r.y=l.y+(c.y-l.y)*d,c===l&&o>0&&n>l.t){let h=a[o-1],u=l.t-h.t,m=Math.min(.09,n-l.t),y=(l.x-h.x)/u,g=(l.y-h.y)/u;u>0&&y*y+g*g<90&&(r.x+=y*m,r.y+=g*m)}let f=c.a-l.a;f=Math.atan2(Math.sin(f),Math.cos(f)),r.ang=l.a+f*d};for(let r of this.heroes)s(r);for(let r of this.units.values())s(r);this.step!==7&&(this.left=Math.max(0,this.p[2]-(t-this.at)))}};var Me=Math.random,Ht=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y),fp=i=>Math.atan2(Math.sin(i),Math.cos(i)),sc=i=>i[Me()*i.length|0],ba={x:0,y:0},rc=i=>({x:i?Fn-5:5-Fn,y:0}),pp=[[],[]];for(let i=1;i<34;i++)for(let t=6;t<44;t++){let e=-50+t*2+1,n=-34+i*2+1,s=zu(n);s<0||Qe[i*50+t]||pp[s].push({x:e,y:n})}var se=i=>i.cls!==void 0,vs=i=>se(i)||i.key==="double",Sa=class i{constructor(t){this.t=0,this.units=new Map,this.next=10,this.evs=[],this.evId=1,this.shots=[],this.zones=[],this.later=[],this.stage=0,this.step=rt.COUNT,this.left=da.COUNT,this.winner=-1,this.spawnT=0,this.bossCame=!1,this.teams=[0,1].map(()=>({up:[0,0,0,0],wins:0,boss:0})),this.gone=[];let e=[0,0];this.heroes=t.map((n,s)=>{let r=e[n.team]++,a={id:s,pid:n.pid,team:n.team,slot:r,cls:0,has:1,lvl:1,xp:0,x:rc(n.team).x,y:r?2:-2,ang:n.team?Math.PI:0,an:0,sup:0,cdA:0,cdS:0,cdR:0,roll:0,stun:0,slow:0,frog:0,guard:0,titan:0,invul:0,hid:0,dead:0,out:0,tp:1,k:0,d:0,dmgOut:0,gold:0,goldOut:0,hurt:-9,seen:-9,inp:null,casts:new Set,br:{t:Me(),goal:null,str:1},mx:0,my:0,r:.6};return a.mhp=a.hp=this.hpMax(a),a.r=Ct[a.cls].r,this.units.set(s,a),a}),this.hearts=[0,1].map(n=>this.mk("coeur",n,n?Fn:-Fn,0,{id:4+n}));for(let n of[0,1])for(let s=0;s<4;s++)for(let r=0;r<$n(0).q[s];r++)this.spawnWild(n,s)}mk(t,e,n,s,r={}){let a=kt[t],o={id:r.id??this.next++,key:t,team:e,x:n,y:s,r:a.r,ang:e===1?Math.PI:0,an:0,mhp:Math.round(a.hp*(r.mh||1)),mul:r.md||1,cd:Me(),sp:3+Me()*3,stun:0,slow:0,frog:0,wind:0,think:Me()*.3,tgt:null,hx:n,hy:s,own:r.own??-1,life:a.life||0,wx:n,wy:s,hurt:-9,mx:0,my:0,side:n<0?-1:1};return o.hp=o.mhp,this.units.set(o.id,o),o}spawnWild(t,e){let n=Zn.filter(l=>kt[l].b===t&&kt[l].rk===e&&!kt[l].extra),s=sc(n),r=0,a=0;for(let l of this.units.values())l.key&&kt[l.key].b===t&&kt[l.key].rk===e&&(l.side<0?r++:a++);let o=r===a?Me()<.5?-1:1:r<a?-1:1;for(let l=0;l<40;l++){let c=sc(pp[t]),d=Math.abs(c.y);if(!(e<3&&c.x*o<0)&&!(e===0?d>28:e===3?Math.abs(c.x)>14||d<20:d<15+e*3)&&!this.heroes.some(f=>!f.dead&&Ht(f,c)<10))return this.mk(s,2,c.x,c.y)}}ev(...t){this.evs.push([this.evId++,...t])}say(...t){this.ev("m",...t)}hpMax(t){return Math.round(Ct[t.cls].hp*(1+.05*(t.lvl-1))*(1+.08*(this.teams?.[t.team].up[1]||0)))}mult(t){return(1+.05*(t.lvl-1))*(1+.08*this.teams[t.team].up[0])*(t.titan>0||t.stone>0?1.5:1)*(t.rage>0?1.3:1)*(1+(Ct[t.cls].atk.soul||0)*(t.souls||0))}soul(t,e){t&&Ct[t.cls].atk.soul&&(t.souls=Math.min(10,(t.souls||0)+e))}refresh(t){let e=t.hp/t.mhp;t.mhp=this.hpMax(t),t.hp=Math.round(t.mhp*e),t.r=Ct[t.cls].r}get frozen(){return this.step>=rt.INTRO&&this.step<=rt.RESULT}get playing(){return this.step===rt.FARM||this.step===rt.FIGHT}hittable(t){return t.hp<=0?!1:se(t)?!t.dead&&!t.out&&t.invul<=0&&!(t.roll>0):!this.frozen||t.own>=0}foe(t,e){return t.team!==e.team&&this.hittable(e)}hidden(t,e){return se(t)&&(t.hid>0||Na(t.x,t.y))&&Ht(t,e)>(t.hid>0?1.8:4)&&this.t-(t.lastFire||-9)>1}hurt(t,e,n){if(!this.hittable(t)||e<=0)return 0;if(t.parry>0)return n&&n!==t&&!(n.parry>0)&&(this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+n.x.toFixed(1),+n.y.toFixed(1)),this.hurt(n,e*Ct[t.cls].s.refl,t)),0;if(n?.key==="coeur"&&(se(t)||t.own>=0)&&!kt[t.key]?.army&&(e*=kt.coeur.vsHero),t.guard>0&&(e*=.5),t.stone>0&&(e*=.7),this.step===rt.FIGHT&&(e*=jl),n&&this.teams[n.team]?.boss>0&&(e*=1+ui.bonus),t.key==="coeur"){let a=n&&n.own<0&&!se(n);e*=a?1:.55}if(t.shield>0){let a=Math.min(t.shield,e);if(t.shield-=a,e-=a,e<1){if(t.hurt=this.t,se(t)&&n){let o=se(n)?n:this.heroes[n.own];o&&this.defend(t,o)}return 0}}e=Math.max(1,Math.round(e));let s=Math.min(e,t.hp);t.hp-=e,t.hurt=this.t;let r=n?se(n)?n:n.own>=0?this.heroes[n.own]:null:null;return r&&t.team===2&&((t.by||(t.by={}))[r.id]=this.t),r&&(r.dmgOut+=s,!kt[t.key]?.army&&t.key!=="coeur"&&!this.giant(r)&&(r.sup=Math.min(100,r.sup+e/(Ct[r.cls].atk.dmg*this.mult(r))*(se(n)?5:1.6))),t.team===2&&(!t.tgt||Me()<.15)&&(t.tgt=n)),r&&se(t)&&this.defend(t,r),this.ev("d",t.id,e,r?r.id:-1),t.hp<=0&&(t.phx>0?this.rebirth(t):this.die(t,n,r)),s}rebirth(t){let e=Ct[t.cls].u;t.phx=0,t.hp=Math.round(t.mhp*e.back),t.invul=1,t.stun=t.slow=t.pois=0,this.ev("h",t.id,t.hp),this.ev("a",4,+t.x.toFixed(1),+t.y.toFixed(1),e.r),this.area(t,t.x,t.y,e.r,e.dmg*this.mult(t))}heal(t,e,n){t.hp<=0||t.dead||kt[t.key]?.keep||(this.step===rt.FIGHT&&se(t)&&!n&&(e*=jl),e=Math.min(Math.round(e),t.mhp-t.hp),e>0&&(t.hp+=e,this.ev("h",t.id,e)))}area(t,e,n,s,r,a={}){for(let o of[...this.units.values()])this.foe(t,o)&&this.near(t,o,e,n,s+o.r*.85)&&(this.hurt(o,r,t),a.stun&&this.stun(o,a.stun,a.frog),a.slow&&(o.slow=Math.max(o.slow||0,a.slow)))}stun(t,e,n){t.key==="coeur"||t.key==="cheval"||t.firm>0||t.titan>0||t.stone>0||t.parry>0||t.blade>0||(t.key&&kt[t.key].rk===3&&(e*=.4),t.stun=Math.max(t.stun,e),t.wind=0,t.act=null,n&&(t.frog=e))}die(t,e,n){if(t.hp=0,this.ev("k",t.id,se(t)?200+t.cls:kt[t.key].i,+t.x.toFixed(1),+t.y.toFixed(1),n?n.id:-1),se(t)){t.d++,t.souls=0,this.soul(n,3);for(let r of[...this.units.values()])r.own===t.id&&(kt[r.key].keep?this.die(r):this.drop(r));n&&(n.k++,this.gain(n,jd)),this.step===rt.FIGHT?t.out=1:t.dead=$n(this.stage).respawn;return}if(this.drop(t),t.key==="boss"){if(!n)return;this.teams[n.team].boss=ui.time,this.say("bossDead",n.team);return}if(t.key==="coeur")return this.winner=1-t.team,this.go(rt.END);let s=kt[t.key];if(s.split)for(let r of[-1,1]){let a=this.mk(s.split,2,t.x+r,t.y);a.tgt=t.tgt}if(n&&t.team===2){if(this.soul(n,1),!s.extra||s.rk){let a=this.heroes.filter(l=>l===n||l.team===n.team&&this.t-(t.by?.[l.id]??-9)<6),o=Math.round(Kd[s.rk]/a.length);for(let l of a)l.gold+=o,l.goldOut+=o,this.ev("g",+t.x.toFixed(1),+t.y.toFixed(1),o,l.id)}let r=s.extra?6:nu[s.rk];this.gain(n,r);for(let a of this.heroes)a!==n&&a.team===n.team&&!a.dead&&Ht(a,t)<14&&this.gain(a,r*.8)}else n&&kt[t.key].army&&this.gain(n,t.key==="cheval"?150:30)}giant(t){let e=t.big;return e&&e.hp>0&&this.units.get(e.id)===e?e:null}drop(t){this.units.delete(t.id),this.gone.push([t.id,this.t])}gain(t,e){if(!(t.lvl>=15)){for(t.xp+=e;t.lvl<15&&t.xp>=fa(t.lvl);)t.xp-=fa(t.lvl),t.lvl++,this.refresh(t),t.dead||(t.hp=Math.min(t.mhp,t.hp+t.mhp*.25|0)),this.ev("u",t.id,t.lvl);t.lvl>=15&&(t.xp=0)}}go(t){this.step=t,this.left=da[fy[t]]||0,this.shots=[],this.later=[];let e=()=>{for(let n of[...this.units.values()])n.own>=0&&this.drop(n);this.zones=[]};if(t===rt.FARM&&e(),t===rt.FARM&&this.say("farm",this.stage),t===rt.PREP){e();for(let n of[...this.units.values()])n.key&&kt[n.key].army&&n.team<2&&n.key!=="coeur"&&this.drop(n);for(let n of this.heroes)this.home(n);this.say("prep",this.stage)}if(t===rt.INTRO){e();for(let n of this.heroes)n.dead=n.out=0,this.cure(n),n.hp=n.mhp,this.warp(n,ns.x+(n.team?12:-12),ns.y+(n.slot?3:-3)),n.ang=n.team?Math.PI:0;this.winner=-1,this.say("battle",this.stage)}if(t===rt.INTRO||t===rt.FIGHT)for(let n of this.heroes)n.cdS=n.cdA=n.cdR=0,n.sup=50;t===rt.FIGHT&&this.say("fight"),t===rt.RESULT&&(this.winner>=0&&this.teams[this.winner].wins++,this.say("won",this.winner)),t===rt.END&&this.say("end",this.winner)}cure(t){t.stun=t.slow=t.frog=t.pois=t.hid=t.phx=t.guard=t.firm=t.titan=t.rage=t.whirl=t.parry=t.blade=t.stone=t.shield=0,t.pend=null}home(t){t.dead=t.out=0,this.cure(t),t.hp=t.mhp;let e=rc(t.team);this.warp(t,e.x,t.slot?2.5:-2.5)}warp(t,e,n){t.x=e,t.y=n,t.tp=(t.tp+1)%1e3,t.dash=t.sw=null,t.past=[],t.hist&&(t.hist.length=0),t.br.goal=null,t.inp&&(t.inp.fire=0)}army(t,e,n=4,s=1){let r=t?1:-1;this.mk("cheval",t,r*36,0,{mh:e*s,md:e});for(let a=0;a<n;a++)this.mk("soldat",t,r*(34-(a>>1)*1.6),a%2?2.2:-2.2,{mh:e,md:e});this.say("horse",t)}phases(t){if(this.step!==rt.END){if(this.left-=t,this.step===rt.COUNT&&this.left<=0)this.go(rt.FARM);else if(this.step===rt.FARM&&this.left<=0)this.go(rt.PREP);else if(this.step===rt.PREP&&this.left<=0)this.go(rt.INTRO);else if(this.step===rt.INTRO&&this.left<=0)this.go(rt.FIGHT);else if(this.step===rt.FIGHT){let e=[0,0],n=[0,0];for(let s of this.heroes)s.out||(e[s.team]++,n[s.team]+=s.hp/s.mhp);(!e[0]||!e[1]||this.left<=0)&&(this.winner=!e[0]&&!e[1]?-1:e[0]?e[1]?Math.abs(n[0]-n[1])<.02?-1:n[0]>n[1]?0:1:0:1,this.go(rt.RESULT))}else if(this.step===rt.RESULT&&this.left<=0){let e=this.winner,n=$n(this.stage).horse;this.winner=-1;for(let s of this.heroes)this.home(s);this.stage++,this.go(rt.FARM),e>=0&&this.army(e,n)}}}wildSpawn(t){if(!this.bossCame&&this.step===rt.FARM&&this.stage>=ui.stage&&this.left<da.FARM-ui.after&&(this.bossCame=!0,this.mk("boss",2,0,0),this.say("boss")),this.step!==rt.FARM||(this.spawnT-=t)>0)return;this.spawnT=1.1;let e=[[0,0,0,0],[0,0,0,0]];for(let n of this.units.values())n.team===2&&n.key&&!kt[n.key].extra&&e[kt[n.key].b][kt[n.key].rk]++;for(let n of[0,1]){let s=-1,r=0;$n(this.stage).q.forEach((a,o)=>{a&&1-e[n][o]/a>r&&(r=1-e[n][o]/a,s=o)}),s>=0&&this.spawnWild(n,s)}}atHome(t){return this.step===rt.PREP||this.step!==rt.END&&!this.frozen&&!t.dead&&Math.abs(t.x-(t.team?1:-1)*Fn)<10&&Math.abs(t.y)<8}buy(t,e){let n=this.teams[t.team],s=pa(e,n.up[e]);if(!s||t.gold<s||!this.atHome(t)||e===3&&this.step!==rt.FARM)return!1;if(t.gold-=s,n.up[e]++,this.ev("b",t.id,e,n.up[e]),e===1)for(let r of this.heroes)r.team===t.team&&this.refresh(r);if(e===2){let r=this.hearts[t.team];r.mhp=Math.round(kt.coeur.hp*(1+.15*n.up[2])),r.hp=Math.min(r.mhp,r.hp+r.mhp*.35|0)}return e===3&&this.army(t.team,$n(this.stage).horse*.8,2,s/ar[3].cost[0]),!0}become(t,e){let n=Ct[e],s=!(t.has>>e&1);if(!n||e===t.cls||!this.atHome(t)||s&&t.gold<n.cost)return!1;s&&(t.gold-=n.cost,t.has|=1<<e),t.cls=e,t.whirl=t.rage=t.titan=t.hid=t.phx=t.parry=t.blade=t.souls=t.stone=t.shield=0;for(let r of[...this.units.values()])r.own===t.id&&r.key&&this.drop(r);return this.refresh(t),this.ev("c",t.id,e,s?1:0),!0}aim(t,e,n,s){if(n||s)return{a:Math.atan2(s,n),d:Math.min(1,Math.hypot(n,s))*e};let r=[];for(let a of this.units.values())this.foe(t,a)&&!this.hidden(a,t)&&r.push({u:a,x:a.x,y:a.y,r:a.r,hero:vs(a)});return Oa(t.x,t.y,r,e)||{a:t.ang,d:e*.7}}track(t){let e=t.hist||(t.hist=[]);e.length>9?e.push(e.shift()):e.push([0,0,0]);let n=e[e.length-1];n[0]=this.t,n[1]=t.x,n[2]=t.y}seenAt(t,e){let n=e?.lag||0,s=t.hist;if(n<.03||!s?.length)return t;let r=s[0];for(let a of s)a[0]<=this.t-n&&(r=a);return{x:r[1],y:r[2]}}near(t,e,n,s,r){if(Math.hypot(e.x-n,e.y-s)<r)return!0;let a=this.seenAt(e,t);return a!==e&&Math.hypot(a.x-n,a.y-s)<r}walled(t,e,n,s,r){return this.zones.some(a=>a.wall&&a.src.team!==t&&Wu(a,e,n,s,r))}block(){for(let t of this.zones)if(t.wall)for(let e of this.units.values())e.team!==t.src.team&&e.key!=="coeur"&&!e.dead&&!e.out&&!(e.blade>0)&&!e.dash?.jump&&Fa(t,e,Math.min(e.r,.8))&&Ge(e,.5)}dodged(t,e){se(e)&&se(t)&&e.team!==t.team&&e.roll>0&&!e.dead&&!e.out&&this.t-(e.dodgeT??-9)>.5&&(e.dodgeT=this.t,this.ev("e",e.id))}blow(t){let e=t.sw;if(e){if(this.t>e.t||t.stun>0){t.sw=null;return}for(let n of[...this.units.values()]){if(n.team===t.team||e.hit.has(n.id))continue;let s=se(n)?.25:0;if(![n,this.seenAt(n,t)].some(o=>{let l=Ht(t,o);return l<e.rg+n.r+s&&(l<n.r+.8||Math.abs(fp(Math.atan2(o.y-t.y,o.x-t.x)-e.a))<e.arc+Math.asin(Math.min(1,n.r/l)))})||this.walled(t.team,t.x,t.y,n.x,n.y))continue;if(!this.foe(t,n)){this.dodged(t,n);continue}e.hit.add(n.id);let a=this.hurt(n,e.dmg,t);e.steal&&this.heal(t,a*e.steal,1)}}}attack(t,e,n){if(t.cdA>0||t.stun>0||t.dash||t.whirl>0||t.blade>0)return;let s=Ct[t.cls].atk,r=this.aim(t,s.range,e,n),a=this.mult(t);if(t.cdA=s.cd*(t.rage>0?.75:1),t.ang=r.a,t.an=(t.an+1)%100,t.lastFire=this.t,t.fireAng=r.a,t.hid>0&&(a*=Ct[t.cls].u.mul||1,t.hid=0),s.k==="melee"){s.fire?this.ev("f",+t.x.toFixed(1),+t.y.toFixed(1),+r.a.toFixed(2),s.range,t.id):this.ev("v",t.id,s.range*(t.titan>0||t.stone>0?1.25:1));let o=s.range*(t.titan>0||t.stone>0?1.25:1);t.sw={t:this.t+.12,a:r.a,rg:o,arc:s.arc,dmg:s.dmg*a,steal:s.steal,hit:new Set},this.blow(t),s.combo&&(t.combo=this.t-(t.comboT??-9)<s.cd+.6?t.combo+1:1,t.comboT=this.t,t.combo>=3&&(t.combo=0,this.shoot(t,s.combo,r.a,s.combo.dmg*a)))}else this.shoot(t,s,r.a,s.dmg*a)}shoot(t,e,n,s,r=null){let a=e.count||1;for(let o=0;o<a;o++){let l=n+(o-(a-1)/2)*(e.fan||0),c={id:this.next++,x:t.x+Math.cos(l)*t.r,y:t.y+Math.sin(l)*t.r,dx:Math.cos(l),dy:Math.sin(l),v:e.v,left:e.range+(se(t)||e.boom?0:2),dmg:s,splash:e.splash||0,src:t,team:t.team,pierce:e.pierce,stun:e.stun||0,r:e.r>.4&&se(t)?e.r:.32,look:e.look,slow:e.slow||0,poison:e.poison?e.poison*t.mul:0,hit:new Set,home:r,tp:r?.tp,boom:e.boom||0};r&&(c.left=60),this.shots.push(c),this.ev("s",c.id,+c.x.toFixed(1),+c.y.toFixed(1),+l.toFixed(3),c.v,c.left,c.look,se(t)?t.id:-1,r?r.id:-1)}}cast(t,e,n=0,s=0){let r=e===1?Ct[t.cls].s:Ct[t.cls].u;if(t.stun>0||t.dead||t.out||t.dash||t.blade>0)return!1;let a=e===2&&r.k==="giant"&&this.giant(t);if(a)return this.t-a.t0>1&&(this.ev("a",5,+a.x.toFixed(1),+a.y.toFixed(1),3),this.die(a)),!0;if(e===1?t.cdS>0:t.sup<100)return!1;e===1?t.cdS=r.cd:t.sup=0;let o=this.aim(t,r.range||r.dist||8,n,s),l=this.mult(t),c=t.x+Math.cos(o.a)*o.d,d=t.y+Math.sin(o.a)*o.d;t.ang=t.fireAng=o.a,t.an=(t.an+1)%100,t.lastFire=r.k==="stealth"?-9:this.t,this.ev("p",t.id,e,+o.a.toFixed(2));let f=(h,u,m,y)=>this.ev("a",h,+u.toFixed(1),+m.toFixed(1),y);switch(r.k){case"shot":this.shoot(t,r,o.a,r.dmg*l);break;case"dash":t.dash={a:o.a,v:22,t:r.dist/22,dmg:r.dmg*l,stun:r.stun,steal:r.steal,hit:new Set};break;case"jump":{t.dash={a:o.a,v:o.d/.5,t:.5,jump:1},t.invul=Math.max(t.invul,.5),this.later.push({t:.5,f:()=>{if(t.hp<=0)return;let h=this.free(c,d);t.inp||(t.x=h.x,t.y=h.y),f(1,c,d,r.r),this.area(t,c,d,r.r,r.dmg*l,r),r.burn&&this.zones.push({id:this.next++,look:4,x:c,y:d,r:r.r,t:r.burn,dps:r.dps*l,src:t,tick:.5})}});break}case"guard":t.guard=r.t,this.heal(t,t.mhp*r.heal);break;case"titan":t.titan=r.t,this.heal(t,t.mhp*r.heal);break;case"rebirth":t.phx=r.t,this.heal(t,t.mhp*r.heal),f(4,t.x,t.y,2.5);break;case"rewind":{let h=t.past?.[0]||{x:t.x,y:t.y,hp:t.hp},u=()=>{f(8,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*l,{slow:1.5})};u(),this.warp(t,h.x,h.y),t.invul=Math.max(t.invul,.4),this.heal(t,h.hp-t.hp,1),u();break}case"parry":t.parry=r.t,f(11,t.x,t.y,1.8);break;case"blink":{let h=m=>[...this.units.values()].filter(y=>this.foe(t,y)&&y.key!=="coeur"&&Ht(y,t)<r.r+(m?3:0)).sort((y,g)=>(y===m)-(g===m)||vs(g)-vs(y)||Ht(y,t)-Ht(g,t));if(!h().length)return t.sup=100,!1;t.blade=r.hits*r.gap+.25,t.invul=Math.max(t.invul,t.blade);let u=null;for(let m=0;m<r.hits;m++)this.later.push({t:.08+m*r.gap,f:()=>{if(t.dead||t.out||!(t.blade>0))return;let y=h(u)[0];if(!y)return;u=y;let g=m*2.4+o.a,_=this.free(y.x+Math.cos(g)*(y.r+1),y.y+Math.sin(g)*(y.r+1));this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+_.x.toFixed(1),+_.y.toFixed(1)),this.warp(t,_.x,_.y),t.ang=t.fireAng=Math.atan2(y.y-_.y,y.x-_.x),t.an=(t.an+1)%100,t.lastFire=this.t,f(11,y.x,y.y,1.4),this.hurt(y,r.dmg*l,t)}});break}case"hook":{let h=[...this.units.values()].filter(u=>this.foe(t,u)&&u.key!=="coeur"&&u.key!=="cheval"&&u.key!=="boss"&&!(u.parry>0)&&!(u.stone>0)&&[u,this.seenAt(u,t)].some(m=>{let y=m.x-t.x,g=m.y-t.y,_=y*Math.cos(o.a)+g*Math.sin(o.a);return _>-.3&&_<r.range+u.r&&Math.abs(g*Math.cos(o.a)-y*Math.sin(o.a))<r.w/2+u.r})&&ws(t.x,t.y,u.x,u.y)).sort((u,m)=>vs(m)-vs(u)||Ht(u,t)-Ht(m,t)).slice(0,r.max);h.length||this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+c.toFixed(1),+d.toFixed(1)),h.forEach((u,m)=>{this.ev("l",+t.x.toFixed(1),+t.y.toFixed(1),+u.x.toFixed(1),+u.y.toFixed(1));let y=o.a+(m?m%2?.8:-.8:0),g=Math.min(Ht(u,t),t.r+u.r+.7),_=this.free(t.x+Math.cos(y)*g,t.y+Math.sin(y)*g);this.hurt(u,r.dmg*l,t),!(u.hp<=0)&&(se(u)?this.warp(u,_.x,_.y):(u.x=_.x,u.y=_.y),this.stun(u,r.stun))});break}case"reap":f(10,t.x,t.y,r.r);for(let h of[...this.units.values()])this.foe(t,h)&&Ht(h,t)<r.r+h.r*.7&&(this.hurt(h,r.dmg*l,t),h.hp>0&&h.key!=="coeur"&&h.key!=="boss"&&!(h.parry>0)&&h.hp<h.mhp*r.exec&&(t.dmgOut+=h.hp,h.hp=1,f(10,h.x,h.y,1.6),this.hurt(h,9999,t)));break;case"portal":{this.zones=this.zones.filter(y=>!(y.gate&&y.src===t));let h=this.free(c,d),u={x:t.x,y:t.y};t.gate=t.human?1:0;for(let[y,g]of[[u,h],[h,u]])this.zones.push({id:this.next++,look:9,x:y.x,y:y.y,r:1.2,t:r.t,dps:0,src:t,tick:0,gate:g});let m=new Set;for(let y of[h,u]){f(9,y.x,y.y,r.r);for(let g of[...this.units.values()])this.foe(t,g)&&!m.has(g)&&Ht(g,y)<r.r+g.r*.7&&(m.add(g),this.hurt(g,r.dmg*l,t),this.stun(g,r.stun))}break}case"hole":this.zones.push({id:this.next++,look:10,x:c,y:d,r:r.r,t:r.t,dps:r.dps*l,src:t,tick:0,pull:r.pull}),this.later.push({t:r.t,f:()=>{f(9,c,d,r.r),this.area(t,c,d,r.r,r.dmg*l,r)}});break;case"rage":t.rage=r.t,this.heal(t,t.mhp*r.heal);break;case"whirl":t.whirl=r.t,t.whT=0;break;case"drain":{f(6,t.x,t.y,r.r);let h=0;for(let u of[...this.units.values()])this.foe(t,u)&&Ht(u,t)<r.r+u.r*.7&&(this.hurt(u,r.dmg*l,t),h++);this.heal(t,t.mhp*Math.min(.6,h*r.heal));break}case"dome":this.zones.push({id:this.next++,look:3,x:t.x,y:t.y,r:r.r,t:r.t,dps:r.dps*l,src:t,tick:0,ally:1}),f(3,t.x,t.y,r.r);break;case"barrage":for(let h=0;h<r.bombs;h++){let u=Me()*6.28,m=h?Math.sqrt(Me())*(r.r-1):0,y=c+Math.cos(u)*m,g=d+Math.sin(u)*m,_=r.wait+h*.13;this.ev("w",0,+y.toFixed(1),+g.toFixed(1),r.rad,+_.toFixed(2),0,t.team),this.later.push({t:_,f:()=>{f(7,y,g,r.rad),this.area(t,y,g,r.rad,r.dmg*l,r)}})}break;case"judge":for(let h of[...this.units.values()].filter(u=>this.foe(t,u)&&u.key!=="coeur"&&Ht(u,t)<r.r).sort((u,m)=>vs(m)-vs(u)||m.hp-u.hp).slice(0,r.max)){let u=h.x,m=h.y;this.ev("w",0,+u.toFixed(1),+m.toFixed(1),1.6,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{this.ev("j",+u.toFixed(1),+m.toFixed(1)),this.units.has(h.id)&&this.foe(t,h)&&Math.hypot(h.x-u,h.y-m)<1.7+h.r&&this.hurt(h,r.dmg*l,t)}})}break;case"stealth":t.hid=r.t;for(let h of this.units.values())h.tgt===t&&(h.tgt=null);f(5,t.x,t.y,1.5);break;case"nova":f(r.look??2,t.x,t.y,r.r),this.area(t,t.x,t.y,r.r,r.dmg*l,r);break;case"taunt":f(1,t.x,t.y,r.r),t.guard=Math.max(t.guard,r.t),t.firm=Math.max(t.firm||0,r.t),this.area(t,t.x,t.y,r.r,r.dmg*l,r);for(let h of this.units.values())!se(h)&&this.foe(t,h)&&Ht(h,t)<r.r+3&&(h.tgt=t);break;case"wall":f(3,t.x,t.y,r.r);for(let h of this.heroes)h.team===t.team&&!h.dead&&!h.out&&Ht(h,t)<r.r&&(h.guard=Math.max(h.guard,r.t),h.firm=Math.max(h.firm||0,r.t),this.heal(h,h.mhp*r.heal));break;case"zone":this.zones.push({id:this.next++,look:r.look,x:c,y:d,r:r.r,t:r.t,dps:r.dps*l,src:t,tick:0});break;case"meteor":this.ev("w",0,+c.toFixed(1),+d.toFixed(1),r.r,r.wait,0,t.team),this.later.push({t:r.wait,f:()=>{f(4,c,d,r.r),this.area(t,c,d,r.r,r.dmg*l,r)}});break;case"chain":{let h=t,u=[+t.x.toFixed(1),+t.y.toFixed(1)],m=new Set;for(let y=0;y<r.hops;y++){let g=null,_=y?5.5:r.range+1;for(let M of this.units.values())if(this.foe(t,M)&&!m.has(M)&&!this.hidden(M,h)){let S=Ht(h,M);S<_&&(y||!(n||s)||Math.abs(fp(Math.atan2(M.y-t.y,M.x-t.x)-o.a))<.5)&&(_=S,g=M)}if(!g)break;m.add(g),u.push(+g.x.toFixed(1),+g.y.toFixed(1)),this.hurt(g,r.dmg*l*(1-y*.12),t),h=g}u.length<4&&u.push(+c.toFixed(1),+d.toFixed(1)),this.ev("l",...u);break}case"rampart":{let h=Math.max(1.6,Math.min(r.range,o.d)),u=t.x+Math.cos(o.a)*h,m=t.y+Math.sin(o.a)*h,y={id:this.next++,look:11,x:u,y:m,r:r.w,w:r.w,a:o.a+Math.PI/2,wall:1,t:r.t,dps:0,src:t,tick:0};for(let g of[...this.units.values()])this.foe(t,g)&&Ua(y,g.x,g.y,g.r+.5)&&this.hurt(g,r.dmg*l,t);this.zones.push(y),f(1,u,m,r.w);break}case"golem":t.stone=r.t,t.stun=t.slow=0,this.heal(t,t.mhp*r.heal),f(1,t.x,t.y,2.6);break;case"guardfly":{let h=this.mate(t),u=h&&!h.dead&&!h.out&&Ht(h,t)<r.range+1.5,m=r.shield*l*(this.step===rt.FIGHT?jl:1),y=g=>{g.shield=Math.max(g.shield||0,m),g.shT=r.t,f(3,g.x,g.y,1.6)};if(y(t),u){let g=Math.atan2(h.y-t.y,h.x-t.x),_=Math.max(.3,Ht(h,t)-1);t.ang=t.fireAng=g,t.dash={a:g,v:_/.5,t:.5,jump:1},t.invul=Math.max(t.invul,.5),this.later.push({t:.5,f:()=>{!t.inp&&!t.dead&&!t.out&&Object.assign(t,this.free(t.x,t.y)),!h.dead&&!h.out&&y(h)}})}break}case"revive":{let h=this.mate(t);if(h&&(h.dead||h.out)){h.dead=h.out=0,this.cure(h),h.hp=Math.round(h.mhp*r.back);let u=this.free(t.x+Math.cos(o.a)*1.4,t.y+Math.sin(o.a)*1.4);this.warp(h,u.x,u.y),h.invul=1.2,f(3,u.x,u.y,3),this.ev("h",h.id,h.hp)}else this.heal(t,t.mhp*r.heal),f(3,t.x,t.y,2.5);break}case"decoy":{let h=t.inp,u=h?Math.hypot(h.mx||0,h.my||0)>.2:t.mv;this.double(t,r,t.x,t.y,l).lone={a:h&&u?Math.atan2(h.my,h.mx):t.ang,go:u},t.hid=r.t;for(let m of this.units.values())m.tgt===t&&(m.tgt=null);f(5,t.x,t.y,1.5);break}case"mirage":{for(let m of[...this.units.values()])m.own===t.id&&this.drop(m);let h={x:t.x,y:t.y},u=Me()*(r.count+1)|0;for(let m=0;m<=r.count;m++){let y=o.a+Math.PI/4+m*Math.PI*2/(r.count+1),g=this.free(h.x+Math.cos(y)*1.7,h.y+Math.sin(y)*1.7);f(5,g.x,g.y,1.3),m===u?this.warp(t,g.x,g.y):this.double(t,r,g.x,g.y,l)}break}case"giant":{let h=this.free(t.x+Math.cos(o.a)*2.2,t.y+Math.sin(o.a)*2.2);t.big=this.mk(r.pet,t.team,h.x,h.y,{own:t.id,mh:l,md:l}),t.big.t0=this.t,f(5,h.x,h.y,3);break}case"sum":{let h=[...this.units.values()].filter(u=>u.own===t.id&&!kt[u.key]?.keep);if(r.count===1)for(let u of h.splice(0))this.drop(u);for(;h.length+r.count>9;)this.drop(h.shift());for(let u=0;u<r.count;u++){let m=o.a+(u-(r.count-1)/2)*.7,y=this.free(t.x+Math.cos(m)*1.8,t.y+Math.sin(m)*1.8);this.mk(r.pet,t.team,y.x,y.y,{own:t.id,mh:l,md:l}),f(5,y.x,y.y,1.2)}}}return!0}mate(t){return this.heroes.find(e=>e!==t&&e.team===t.team)}double(t,e,n,s,r){let a=this.mk(e.pet,t.team,n,s,{own:t.id,md:r});return a.hp=a.mhp=Math.round(t.mhp*kt[e.pet].part),a.life=e.life,a.ang=t.ang,a}roll(t,e,n){if(t.cdR>.3||t.stun>0||t.dead||t.out||t.dash||t.blade>0||this.step===rt.INTRO||this.step===rt.RESULT||this.step===rt.END)return!1;let s=e||n?Math.atan2(n,e):t.ang;return t.cdR=Rn.cd,t.roll=Rn.t,t.ang=s,t.dash={a:s,v:Rn.v,t:Rn.t},this.ev("o",t.id),!0}free(t,e){let n={x:t,y:e};for(let s=0;s<6&&(Ge(n,.6),!!Un(fn(n.x,n.y)));s++);return n}tick(t){if(this.t+=t,this.phases(t),this.step===rt.END)return;for(let n of this.heroes)this.hero(n,t);if(this.playing)for(let n of[...this.units.values()])!se(n)&&this.units.has(n.id)&&(!this.frozen||n.own>=0)&&this.unit(n,t);if(this.wildSpawn(t),this.playing)for(let n of this.teams)n.boss>0&&(n.boss=Math.max(0,n.boss-t));for(let n of this.later.splice(0))n.t-=t,n.t<=0?n.f():this.later.push(n);let e=this.shots;this.fresh=[];for(let n=e.length-1;n>=0;n--)this.fly(e[n],t)&&e.splice(n,1);if(e.push(...this.fresh),this.step!==rt.END){this.gates();for(let n of this.zones){if(n.t-=t,n.gate||n.wall)continue;n.pull&&this.suck(n,t),n.tick-=t;let s=n.tick<=0;s&&(n.tick=.5);for(let r of[...this.units.values()])this.foe(n.src,r)&&Ht(r,n)<n.r+r.r*.5&&(r.slow=.4,s&&this.hurt(r,n.dps*.5,n.src));if(n.ally)for(let r of this.heroes)r.team===n.src.team&&!r.dead&&!r.out&&Ht(r,n)<n.r&&(r.guard=Math.max(r.guard,.3))}this.zones=this.zones.filter(n=>n.t>0),this.push(),this.block();for(let n of this.units.values())this.track(n);this.gone=this.gone.filter(n=>this.t-n[1]<1.2)}}gates(){let t=this.zones.filter(e=>e.gate);for(let e of this.heroes){if(e.dead||e.out||e.blade>0)continue;let n=t.find(r=>r.src.team===e.team&&Ht(r,e)<r.r);if(!n){e.gate=0;continue}if(e.gate)continue;e.gate=1;let s=this.free(n.gate.x,n.gate.y);this.ev("a",9,+e.x.toFixed(1),+e.y.toFixed(1),1.3),this.warp(e,s.x,s.y),this.ev("a",9,+s.x.toFixed(1),+s.y.toFixed(1),1.3)}}suck(t,e){for(let n of this.units.values()){if(!this.foe(t.src,n)||n.key==="coeur"||n.key==="boss"||n.key==="cheval"||n.stone>0||se(n)&&n.human)continue;let s=Ht(n,t);s>t.r||s<.4||(n.x+=(t.x-n.x)/s*t.pull*e,n.y+=(t.y-n.y)/s*t.pull*e,Ge(n,Math.min(n.r,.8)))}}fly(t,e){if(t.home){let r=t.home,a=Math.hypot(r.x-t.x,r.y-t.y),o=t.v*e;if(t.left-=o,t.left<=0||!this.units.has(r.id)||r.hp<=0||r.dead||r.out||r.tp!==t.tp)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0;if(a<=o+r.r+t.r)return t.x=r.x,t.y=r.y,this.hittable(r)?(this.hurt(r,t.dmg,t.src),this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0):void 0;t.x+=(r.x-t.x)/a*o,t.y+=(r.y-t.y)/a*o;return}if(t.ret){let r=t.src,a=t.v*e,o=Math.hypot(r.x-t.x,r.y-t.y);if(t.left-=a,t.left<=0||o<a+r.r||r.dead||r.out||r.key&&!this.units.has(r.id)||r.tp!==t.tp)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),0),!0;t.x+=(r.x-t.x)/o*a,t.y+=(r.y-t.y)/o*a;for(let l of[...this.units.values()])this.foe(r,l)&&!t.hit.has(l.id)&&this.near(r,l,t.x,t.y,l.r+t.r+.15)&&(t.hit.add(l.id),this.hurt(l,t.dmg,r));return}let n=t.v*e,s=Math.ceil(n/.5);for(;s--;){let r=n/Math.ceil(n/.5);t.x+=t.dx*r,t.y+=t.dy*r,t.left-=r;let a=fn(t.x,t.y),o=t.left<=0||a===1||a===9||this.zones.some(l=>l.wall&&l.src.team!==t.team&&Ua(l,t.x,t.y));if(!o){for(let l of this.units.values())if(l.team!==t.team&&!t.hit.has(l.id)&&this.near(t.src,l,t.x,t.y,l.r+t.r+(se(l)&&se(t.src)?.15:0))){if(!this.hittable(l)){this.dodged(t.src,l);continue}if(t.hit.add(l.id),t.splash||(this.hurt(l,t.dmg,t.src),t.stun&&this.stun(l,t.stun),t.poison&&(l.pois=4,l.poisN=t.poison,l.poisS=t.src)),!t.pierce){o=!0;break}}}if(o)return this.ev("x",t.id,+t.x.toFixed(1),+t.y.toFixed(1),t.splash),t.splash&&this.area(t.src,t.x,t.y,t.splash,t.dmg,{slow:t.slow}),t.boom&&this.comeback(t),!0}}comeback(t){let e=t.src,n=Math.atan2(e.y-t.y,e.x-t.x),s={...t,id:this.next++,ret:1,left:40,dmg:t.dmg*t.boom,hit:new Set,tp:e.tp};this.fresh.push(s),this.ev("s",s.id,+s.x.toFixed(1),+s.y.toFixed(1),+n.toFixed(3),s.v,40,s.look,-1,e.id)}push(){let t=[...this.units.values()].filter(e=>e.key!=="coeur"&&!(e.dead||e.out)&&(!this.frozen||se(e)||e.own>=0));for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=r.x-s.x,o=(s.r+r.r)*.9;if(a>o||a<-o)continue;let l=r.y-s.y,c=Math.hypot(a,l);if(c>=o||c<.001)continue;let d=(o-c)*.5,f=se(s)||s.key==="cheval",h=se(r)||r.key==="cheval",u=a/c,m=l/c;f&&h||(f||(s.x-=u*d,s.y-=m*d,Ge(s,Math.min(s.r,.9))),h||(r.x+=u*d,r.y+=m*d,Ge(r,Math.min(r.r,.9))))}}status(t,e){for(let n of["stun","slow","frog","guard","firm","titan","invul","hid","cdA","cdS","cdR","roll","whirl","rage","phx","parry","blade","stone","shT"])t[n]>0&&(t[n]=Math.max(0,t[n]-e));if(t.shield>0&&!(t.shT>0)&&(t.shield=0),t.pois>0){let n=Math.ceil(t.pois);t.pois-=e,Math.ceil(t.pois)<n&&this.hurt(t,t.poisN,t.poisS)}}hero(t,e){if(t.dead){t.dead-=e,t.dead<=0&&(t.dead=0,this.home(t),t.invul=1.5);return}if(t.out)return;let n=t.x,s=t.y;if(this.status(t,e),t.hp<=0)return;this.playing&&!this.giant(t)&&(t.sup=Math.min(100,t.sup+e*1.2)),Ct[t.cls].s.k==="rewind"&&(t.pastT=(t.pastT||0)-e)<=0&&(t.pastT=.25,(t.past||(t.past=[])).push({x:t.x,y:t.y,hp:t.hp}),t.past.length>12&&t.past.shift());let r=this.atHome(t)&&this.step!==rt.PREP;this.t-t.hurt>(r?1.5:4)&&this.step!==rt.FIGHT&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*(r?.22:.07)*e));let a=!!t.inp&&this.t-t.seen<3;if(a&&t.human===!1&&(t.tp=(t.tp+1)%1e3),t.human=a,t.pend&&(this.t>t.pend.t||t.pend.f())&&(t.pend=null),a){if(t.inp.tp===t.tp&&!(t.blade>0)){let o=t.inp,l=Math.hypot(o.x-t.x,o.y-t.y);if(t.loc||t.dash||l>1.6){let c=1.2+26*e,d=l>c?c/l:1;t.x+=(o.x-t.x)*d,t.y+=(o.y-t.y)*d}else{let c=Ct[t.cls].spd*(t.slow>0||t.pois>0?.6:1)*(t.rage>0?1.25:1),d=Math.max(-.04,Math.min(.12,this.t-t.at)),f=this.t-t.at<.25?e:0,h=Math.min(1,e*7);t.x+=o.mx*c*f,t.y+=o.my*c*f,t.x+=(o.x+o.mx*c*d-t.x)*h,t.y+=(o.y+o.my*c*d-t.y)*h}t.dash?.jump||Ge(t,.5)}t.inp.mx||t.inp.my?(this.t-(t.lastFire||-9)>.35&&(t.ang=Math.atan2(t.inp.my,t.inp.mx)),t.mv=1):t.mv=0,t.inp.fire&&this.playing&&this.t-t.seen<.6&&this.attack(t,t.inp.ax,t.inp.ay)}else this.bot(t,e);if(t.sw&&this.playing&&this.blow(t),t.whirl>0&&this.playing&&(t.whT-=e)<=0){t.whT=.25;let o=Ct[t.cls].s;this.area(t,t.x,t.y,o.r,o.dps*.25*this.mult(t)),t.lastFire=this.t,t.fireAng=t.ang}if(this.step===rt.PREP||this.step===rt.COUNT){let o=rc(t.team);a||(t.x=Math.max(o.x-7,Math.min(o.x+7,t.x)),t.y=Math.max(-7,Math.min(7,t.y)))}if(t.dash){let o=t.dash;if(o.t-=e,!a)for(let c=0;c<3;c++)t.x+=Math.cos(o.a)*o.v*e/3,t.y+=Math.sin(o.a)*o.v*e/3,o.jump||Ge(t,.5);if(o.dmg){for(let l of[...this.units.values()])if(this.foe(t,l)&&!o.hit.has(l.id)&&this.near(t,l,t.x,t.y,t.r+l.r+.7)){o.hit.add(l.id);let c=this.hurt(l,o.dmg,t);o.steal&&this.heal(t,c*o.steal,1),o.stun&&this.stun(l,o.stun)}}o.t<=(a?-.12:0)&&(t.dash=null,a||Object.assign(t,this.free(t.x,t.y)))}a||(t.mv=Math.hypot(t.x-n,t.y-s)>.02?1:0)}walk(t,e,n,s,r){if(t.stun>0)return;Hu(t.x,t.y,e,n,ba);let a=s*(t.slow>0?.6:1)*r,o=Math.hypot(e-t.x,n-t.y),l=Math.min(a,o);t.x+=ba.x*l,t.y+=ba.y*l,Ge(t,Math.min(t.r,.8)),this.t-(t.lastFire||-9)<.35||(t.ang=Math.atan2(ba.y,ba.x)),t.mv=1}unit(t,e){let n=kt[t.key];if(this.status(t,e),t.hp<=0)return;if(t.mv=0,t.cd-=e,t.sp-=e,t.life&&(t.life-=e,t.life<=0))return this.drop(t);if(t.stun>0)return;if(t.act){if(t.act.t-=e,t.act.go){let r=t.act;for(let a=0;a<2;a++)t.x+=Math.cos(r.a)*15*e/2,t.y+=Math.sin(r.a)*15*e/2,Ge(t,Math.min(t.r,.9));for(let a of[...this.units.values()])this.foe(t,a)&&!r.hit.has(a.id)&&Ht(t,a)<t.r+a.r+.3&&(r.hit.add(a.id),this.hurt(a,r.dmg,t),this.stun(a,.35))}if(t.act.t<=0){let r=t.act.f;t.act=null,r?.()}return}if(t.key==="coeur")return this.tower(t,n);t.think-=e,t.think<=0&&(t.think=.25+Me()*.1,this.retarget(t,n));let s=t.tgt;if(t.key==="cheval"){let r=this.hearts[1-t.team];Ht(t,r)<t.r+r.r+1?this.swing(t,n,r):this.walk(t,r.x,0,n.spd,e);return}if(s){let r=Ht(t,s)-t.r-s.r,a=n.range||n.reach,o=n.sp2&&t.alt?n.sp2:n.sp;if(o&&t.sp<=0&&r<(o.k==="charge"?o.dist-1:o.k==="sum"?9:o.k==="line"?o.len-2:o.rad-.8))return this.special(t,o,s);if(r<=a&&(!n.range||ws(t.x,t.y,s.x,s.y))){if(this.swing(t,n,s),n.range&&r<2.5&&n.spd&&t.own<0){let l=Math.atan2(t.y-s.y,t.x-s.x);this.walk(t,t.x+Math.cos(l)*2,t.y+Math.sin(l)*2,n.spd*.6,e)}}else n.spd&&this.walk(t,s.x,s.y,n.spd,e);return}if(!(t.own>=0&&!n.spd)){if(t.lone){let r=t.lone.a,a=t.x+Math.cos(r)*1.5,o=t.y+Math.sin(r)*1.5;t.lone.go&&!Un(fn(a,o))?this.walk(t,a,o,n.spd,e):t.lone.go=!1;return}if(t.own>=0){let r=this.heroes[t.own],a=t.id*2.4,o=r.x+Math.cos(a)*2,l=r.y+Math.sin(a)*2;if(Math.hypot(o-t.x,l-t.y)>.8){let c=Un(fn(o,l));this.walk(t,c?r.x:o,c?r.y:l,n.spd,e)}return}if(n.army&&t.team<2){let r=this.hearts[1-t.team];return this.walk(t,r.x,0,n.spd,e)}if(n.spd){if(Math.hypot(t.x-t.hx,t.y-t.hy)>5)this.walk(t,t.hx,t.hy,n.spd*1.3,e);else if(Math.hypot(t.x-t.wx,t.y-t.wy)>.5)this.walk(t,t.wx,t.wy,n.spd*.4,e);else if(Me()<e*.35){let r=this.free(t.hx+(Me()-.5)*6,t.hy+(Me()-.5)*6);t.wx=r.x,t.wy=r.y}this.t-t.hurt>5&&t.hp<t.mhp&&(t.hp=Math.min(t.mhp,t.hp+t.mhp*.12*e))}}}inZone(t,e){return this.units.has(e.id)&&e.team!==t.team&&e.hp>0&&!e.dead&&!e.out&&!(e.team===2&&e.own<0)&&Ht(t,e)-e.r<kt.coeur.range}tower(t,e){let n=t.line=(t.line||[]).filter(r=>this.inZone(t,r)),s=[];for(let r of this.units.values())this.inZone(t,r)&&!n.includes(r)&&s.push(r);n.push(...s.sort((r,a)=>Ht(t,r)-r.r-Ht(t,a)+a.r)),n.includes(t.tgt)||(t.tgt=n[0]||null,t.angry=!1),t.tgt&&this.swing(t,e,t.tgt)}defend(t,e){let n=this.hearts[t.team];e.team===t.team||!this.inZone(n,e)||Ht(n,t)-t.r>=kt.coeur.range||n.angry&&n.tgt&&this.inZone(n,n.tgt)||(n.tgt=e,n.angry=!0)}retarget(t,e){let n=t.team===2,s=t.tgt;if(s&&(!this.units.has(s.id)||!this.foe(t,s)||this.hidden(s,t)||Ht(t,s)>(e.ag||8)+6||n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)&&(t.tgt=null,n&&Math.hypot(t.x-t.hx,t.y-t.hy)>15)){t.think=2;return}if(t.own>=0&&e.spd&&!t.lone){let o=this.heroes[t.own];if(Ht(t,o)>13){t.tgt=null,Ht(t,o)>22&&Object.assign(t,this.free(o.x+Me()-.5,o.y+Me()-.5));return}}if(t.tgt&&Me()<.7)return;let r=null,a=e.ag;for(let o of this.units.values())if(this.foe(t,o)&&!this.hidden(o,t)){if(o.team===2&&t.own<0||n&&o.own<0&&!se(o))continue;let l=Ht(t,o)-o.r;l<a&&(a=l,r=o)}t.tgt=r||t.tgt}swing(t,e,n){t.cd>0||(t.cd=e.cd*(t.slow>0?1.4:1),t.an=(t.an+1)%100,t.ang=Math.atan2(n.y-t.y,n.x-t.x),t.lastFire=this.t,t.act={t:e.quick?0:e.range?.18:.22,f:()=>{let s=t.mul;e.range?this.shoot(t,e,Math.atan2(n.y-t.y,n.x-t.x),e.dmg*s,t.key==="coeur"?n:null):this.units.has(n.id)&&Ht(t,n)<e.reach+t.r+n.r+.7&&this.hurt(n,e.dmg*s,t)}})}special(t,e,n){t.alt=!t.alt;let s=Math.atan2(n.y-t.y,n.x-t.x);t.sp=e.cd,t.ang=s,t.lastFire=this.t,t.an=(t.an+1)%100;let r=+t.x.toFixed(1),a=+t.y.toFixed(1);e.k==="charge"&&(this.ev("w",1,r,a,e.dist,e.w,+s.toFixed(2),2,t.r),t.act={t:e.w,f:()=>{t.act={t:e.dist/15,go:1,a:s,dmg:e.dmg*t.mul,hit:new Set}}}),e.k==="line"&&(this.ev("w",1,r,a,e.len,e.w,+s.toFixed(2),2,e.wd),t.act={t:e.w,f:()=>{this.ev("r",r,a,+s.toFixed(2),e.len);for(let o of[...this.units.values()])if(this.foe(t,o)){let l=o.x-t.x,c=o.y-t.y,d=l*Math.cos(s)+c*Math.sin(s),f=Math.abs(c*Math.cos(s)-l*Math.sin(s));d>0&&d<e.len&&f<e.wd+o.r*.6&&this.hurt(o,e.dmg,t)}}}),e.k==="slam"&&(this.ev("w",0,r,a,e.rad,e.w,0,2),t.act={t:e.w,f:()=>{this.ev("a",t.key==="golave"?4:1,r,a,e.rad),this.area(t,t.x,t.y,e.rad,e.dmg)}}),e.k==="sum"&&(t.act={t:e.w,f:()=>{for(let o=0;o<e.count;o++){let l=this.free(t.x+Math.cos(o*1.6)*2,t.y+Math.sin(o*1.6)*2),c=this.mk(e.pet,2,l.x,l.y);c.tgt=n,this.ev("a",5,+l.x.toFixed(1),+l.y.toFixed(1),1.2)}}})}bot(t,e){let n=Ct[t.cls],s=t.br;if(t.dash||t.blade>0||(s.t-=e,s.t<=0&&(s.t=.3+Me()*.2,Me()<.2&&(s.str*=-1),this.plan(t,n,s)),!this.playing||t.stun>0))return;let r=s.goal;if(!r)return;let a=n.spd*(t.rage>0?1.2:.95);if(r.k==="go"){Math.hypot(r.x-t.x,r.y-t.y)>.6&&this.walk(t,r.x,r.y,a,e);let h=this.aim(t,n.atk.range,0,0);h.u&&Ht(t,h.u)-h.u.r<n.atk.range&&this.attack(t,0,0);return}let o=r.u;if(!this.units.has(o.id)||!this.foe(t,o)){s.goal=null,s.t=0;return}let l=Ht(t,o)-o.r,c=n.atk.k==="melee",d=c?n.atk.range*.55:n.atk.range*.75,f=ws(t.x,t.y,o.x,o.y);if(l>d+.6||!f)this.walk(t,o.x,o.y,a,e);else{let h=Math.atan2(t.y-o.y,t.x-o.x)+s.str*.9,u=l<d*.6&&!c?1:.35;(!c||this.step===rt.FIGHT)&&this.walk(t,t.x+Math.cos(h)*2*u,t.y+Math.sin(h)*2*u,a*(u<1?.55:.9),e)}if(l<n.atk.range&&f&&!this.hidden(o,t)){let h=o.x-t.x,u=o.y-t.y,m=(Me()-.5)*.22,y=Math.hypot(h,u)||1,g=Math.cos(m),_=Math.sin(m),M=(h*g-u*_)/y,S=(h*_+u*g)/y;this.attack(t,M,S);let x=se(o)||o.hp>n.atk.dmg*this.mult(t)*4,b=this.mate(t),R=w=>w.k==="rampart"?l<6&&Me()<.5:w.k==="golem"?l<5:w.k==="guardfly"?t.hp<t.mhp*.7||b&&!b.dead&&!b.out&&b.hp<b.mhp*.7:w.k==="revive"?b&&(b.dead||b.out)||t.hp<t.mhp*.4:w.k==="decoy"?t.hp<t.mhp*.75:w.k==="mirage"?l<9:w.k==="parry"?l<4.5&&this.t-t.hurt<.6:w.k==="blink"?l<w.r-1:w.k==="reap"?l<w.r-.5&&o.hp<o.mhp*.35:w.k==="portal"?l<2.8:w.k==="rewind"?t.past?.length>8&&t.past[0].hp-t.hp>t.mhp*.22:w.k==="rebirth"?t.hp<t.mhp*.55:w.k==="guard"||w.k==="wall"?t.hp<t.mhp*.6||this.heroes.some(E=>E.team===t.team&&!E.dead&&!E.out&&Ht(E,t)<7&&E.hp<E.mhp*.5):["nova","taunt","whirl","drain","dome"].includes(w.k)?l<w.r-.5:w.k==="dash"?l<w.dist&&t.hp>t.mhp*.35:x;if(se(o)&&t.cdR<=0&&Me()<.01)return void this.roll(t,-S*s.str,M*s.str);let p=w=>w.range||8,v=w=>Math.min(1,(l+o.r)/p(w));t.cdS<=0&&Me()<.04&&R(n.s)?this.cast(t,1,...n.s.k==="portal"?[-M,-S]:[M*v(n.s),S*v(n.s)]):t.sup>=100&&Me()<.03&&x&&R(n.u)&&this.cast(t,2,M*v(n.u),S*v(n.u))}}plan(t,e,n){let s=this.teams[t.team],r=this.stage>=3&&this.step===rt.FARM&&Cn(t.cls)<3;if((this.step===rt.PREP||this.step===rt.FARM&&this.atHome(t))&&this.t-(n.buy||0)>2){let S=Ct.map((b,R)=>R).filter(b=>Ct[b].rk>Cn(t.cls)&&Ct[b].cost<=t.gold),x=Math.max(...S.map(Cn));if(S.length)return n.buy=this.t,this.become(t,sc(S.filter(b=>Cn(b)===x))),void(n.t=0)}if((this.step===rt.PREP||this.step===rt.FARM&&this.atHome(t))&&!r&&this.t-(n.buy||0)>2){n.buy=this.t;let S=[0,1,2,3].filter(b=>pa(b,s.up[b])<=t.gold),x=this.hearts[t.team];S.length&&this.buy(t,x.hp<x.mhp*.5&&S.includes(2)?2:sc(S))}if(this.step===rt.FIGHT){let S=null,x=1e9;for(let b of this.units.values())if(this.foe(t,b)&&!(this.hidden(b,t)&&Ht(b,t)>9)){let R=Ht(t,b)+(se(b)?b.hp/b.mhp*4:b.key==="double"?2:3);R<x&&(x=R,S=b)}n.goal=S?{u:S}:null;return}if(!this.playing)return void(n.goal=null);let a=t.hp/t.mhp,o=rc(t.team),l=this.hearts[t.team];if(n.flee&&a<.85){n.goal={k:"go",x:o.x,y:t.slot*2-1};return}if(n.flee=0,a<.28){n.flee=1,n.goal={k:"go",x:o.x,y:t.slot*2-1};return}let c=null,d=9;for(let S of this.heroes)this.foe(t,S)&&!this.hidden(S,t)&&Ht(t,S)<d&&S.hp/S.mhp<a+.25&&S.lvl<=t.lvl+3&&(d=Ht(t,S),c=S);if(c)return void(n.goal={u:c});let f=null,h=1e9;for(let S of this.units.values())if(S.key&&kt[S.key].army&&S.team!==t.team&&Ht(S,l)<40){let x=Ht(S,t)-(S.key==="cheval"?6:0);x<h&&(h=x,f=S)}if(f&&(t.slot===0||Ht(f,l)<14))return void(n.goal={u:f});let u=this.stage>=5&&[...this.units.values()].find(S=>S.team===t.team&&S.key==="cheval");if(u){let S=this.hearts[1-t.team];return Ht(u,S)>12?void(n.goal={k:"go",x:u.x+(t.team?-2:2),y:u.y+(t.slot?2.5:-2.5)}):void(n.goal={u:S})}if(t.gold>(r?5e3:1800)&&this.left>25)return void(n.goal={k:"go",x:o.x,y:0});let m=this.step===rt.FARM&&[...this.units.values()].find(S=>S.key==="boss");if(m&&a>.5&&(this.left<70||m.hp<m.mhp*.35||this.heroes.some(S=>S!==t&&S.team===t.team&&!S.dead&&Ht(S,m)<9)))return void(n.goal={u:m});let y=null,g=-1e9,_=e.atk.dmg/e.atk.cd*this.mult(t),M=[...this.units.values()].filter(S=>{let x=kt[S.key];return S.team===2&&S.key!=="boss"&&!x.extra&&x.dmg/x.cd*S.hp/_>t.mhp*.8});if(M.some(S=>S.tgt===t||S.tgt?.id===t.id))return void(n.goal={k:"go",x:o.x,y:0});for(let S of this.units.values())if(S.team===2&&S.key!=="boss"){let x=kt[S.key],b=S.hp/_;if(b>24+t.lvl||M.includes(S))continue;let R=(x.extra?15:nu[x.rk])*(x.rk===$n(this.stage).focus?1.6:1)/(b+Ht(t,S)/4.5+1.2)+(n.goal?.u===S?3:0)-(Math.sign(S.y)!==(t.slot?1:-1)?.8:0)-(S.x*(t.team?-1:1)>8?3:0);R>g&&(g=R,y=S)}n.goal=y?{u:y}:{k:"go",x:o.x*.3,y:t.slot?16:-16}}packHero(t){return[t.cls,t.lvl,t.lvl>=15?100:t.xp/fa(t.lvl)*100|0,Math.ceil(t.hp),t.mhp,Math.round(t.x*50),Math.round(t.y*50),Math.round((this.t-(t.lastFire||-9)<.35?t.fireAng??t.ang:t.ang)*50),t.an,Math.ceil(t.cdS*10),t.sup|0,dp(t)|(t.human?256:0),Math.ceil(t.dead*10),t.tp,t.k,t.d,t.dmgOut|0,t.goldOut,t.has,t.gold,t.souls||0]}packUnit(t){return[t.id,kt[t.key].i,t.team,Math.round(t.x*20),Math.round(t.y*20),Math.ceil(t.hp),t.mhp,Math.round(t.ang*20),t.an,dp(t),t.own]}snap(t,e=[],n=null){let s=[];for(let r of this.units.values())if(!se(r)){let a=this.packUnit(r);if(n){let o=a.join();if(!t&&n.get(r.id)===o)continue;n.set(r.id,o)}s.push(a)}if(n)for(let r of this.gone)n.delete(r[0]);return{t:+this.t.toFixed(3),F:t?1:0,p:[this.stage,this.step,+this.left.toFixed(1),this.winner],g:this.teams.map(r=>[r.wins,...r.up,Math.ceil(r.boss)]),h:this.heroes.map(r=>this.packHero(r)),u:s,x:this.gone.map(r=>r[0]),z:this.zones.map(r=>[r.id,r.look,+r.x.toFixed(1),+r.y.toFixed(1),r.r,r.src.team,...r.wall?[+r.a.toFixed(2)]:[]]),v:e}}static restore(t,e){let n=new i(t);for(let s of[...n.units.keys()])s>5&&n.units.delete(s);n.t=e.t,n.evId=e.lastEv+50,[n.stage,n.step,n.left,n.winner]=e.p,e.g.forEach((s,r)=>{n.teams[r]={wins:s[0],up:s.slice(1,5),boss:s[5]}}),e.heroes.forEach((s,r)=>{let a=n.heroes[r];Object.assign(a,{cls:s.cls,has:s.has,lvl:s.lvl,x:s.x,y:s.y,tp:s.tp,k:s.k,d:s.d,dmgOut:s.dmgOut,gold:s.purse,goldOut:s.gold,souls:s.souls||0,sup:s.sup,cdS:s.cdS,dead:s.dead,out:s.fl&128?1:0,r:Ct[s.cls].r}),a.mhp=n.hpMax(a),a.hp=a.dead||a.out?0:Math.min(a.mhp,Math.max(1,s.hp)),a.xp=s.xp/100*fa(s.lvl)});for(let s of e.units.values()){let r=Zn[s.kind];if(r==="coeur"){let o=n.hearts[s.team];o.hp=s.hp,o.mhp=s.mhp;continue}let a=n.mk(r,s.team,s.x,s.y,{id:s.id,own:s.own,mh:s.mhp/kt[r].hp,md:s.own>=0||kt[r].army?Math.min(s.mhp/kt[r].hp,r==="cheval"?$n(e.p[0]).horse:99):1});a.hp=s.hp,kt[r].keep&&s.own>=0&&(n.heroes[s.own].big=a,a.t0=n.t),n.next=Math.max(n.next,s.id+1e3)}return n.bossCame=n.stage>ui.stage||n.teams.some(s=>s.boss>0)||[...n.units.values()].some(s=>s.key==="boss")||n.stage===ui.stage&&(n.step!==rt.FARM||n.left<da.FARM-ui.after),n}},fy=["COUNT","FARM","PREP","INTRO","FIGHT","RESULT","","END"],dp=i=>(i.stun>0?1:0)|(i.slow>0||i.pois>0?2:0)|(i.frog>0?4:0)|(i.guard>0?8:0)|(i.titan>0?16:0)|(i.invul>0?32:0)|(i.hid>0?64:0)|(i.out?128:0)|(i.mv?512:0)|(i.act?1024:0)|(i.whirl>0?2048:0)|(i.rage>0?4096:0)|(i.phx>0?8192:0)|(i.parry>0?16384:0)|(i.blade>0?32768:0)|(i.stone>0?65536:0)|(i.shield>0?131072:0);var dy=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],py=["localhost","127.0.0.1"].includes(location.hostname),mp=py&&new URLSearchParams(location.search).get("relay"),gp=new TextEncoder,my=new TextDecoder,lc=i=>{let t=gp.encode(i);return[t.length>>8,t.length&255,...t]};function cc(i,t){let e=[],n=t.length;do{let r=n%128;n=n>>7,n&&(r|=128),e.push(r)}while(n);let s=new Uint8Array(1+e.length+t.length);return s[0]=i,s.set(e,1),s.set(t,1+e.length),s}var ou=class{constructor(t,e,n,s){Object.assign(this,{url:t,topic:e,onText:n,onState:s,ready:!1,wait:500,closed:!1}),this.open()}open(){if(this.closed)return;this.buf=new Uint8Array(0),this.lastIn=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.retry()}t.binaryType="arraybuffer",t.onopen=()=>t.send(cc(16,[...lc("MQTT"),4,2,0,30,...lc("rd"+Math.random().toString(36).slice(2,14))])),t.onmessage=e=>{this.ws===t&&this.read(new Uint8Array(e.data))},t.onclose=()=>{this.ws===t&&this.retry()},clearInterval(this.beat),this.beat=setInterval(()=>{if(Date.now()-this.lastIn>16e3)return this.kick();this.ready&&t.readyState===1&&t.send(cc(192,[]))},5e3)}retry(){clearInterval(this.beat),clearTimeout(this.timer),this.ready=!1,this.onState(),!this.closed&&(this.timer=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,8e3))}kick(){let t=this.ws;this.ws=null;try{t?.close()}catch{}this.wait=500,clearTimeout(this.timer),clearInterval(this.beat),this.ready=!1,this.onState(),this.open()}read(t){this.lastIn=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n+2<=e.length;){let s=n+1,r=0,a=1,o;do{if(s>=e.length){this.buf=e.slice(n);return}o=e[s++],r+=(o&127)*a,a*=128}while(o&128&&a<3e8);if(s+r>e.length)break;let l=e[n]>>4,c=e.subarray(s,s+r);if(l===2){if(c[1]!==0){this.ws.close();return}this.ws.send(cc(130,[0,1,...lc(this.topic),0]))}else if(l===9)this.ready=!0,this.wait=500,this.onState();else if(l===3){let d=c[0]<<8|c[1];this.onText(my.decode(c.subarray(2+d)))}n=s+r}this.buf=e.slice(n)}send(t){this.ready&&this.ws?.readyState===1&&this.ws.bufferedAmount<6e4&&this.ws.send(cc(48,[...lc(this.topic),...gp.encode(t)]))}close(){this.closed=!0,clearInterval(this.beat),clearTimeout(this.timer);try{this.ws?.close()}catch{}}},hc=class{constructor(t,e,n,s){this.me=e,this.seq=0,this.run=Math.random().toString(36).slice(2,6),this.seen=new Set;let r=o=>{let l;try{l=JSON.parse(o)}catch{return}if(!l||typeof l!="object"||typeof l.f!="string"||l.f===e||l.f.length>20)return;let c=l.f+l.r+l.q;this.seen.has(c)||(this.seen.add(c),this.seen.size>1500&&(this.seen=new Set([...this.seen].slice(-500))),n(l))},a=()=>s(this.connected);this.relays=[],this.relays=(mp?mp.split(","):dy).map(o=>new ou(o,"rdd-mini/v11/"+t,r,a)),this.wake=()=>{document.hidden||this.relays.forEach(o=>{(!o.ready||Date.now()-o.lastIn>7e3)&&o.kick()})},document.addEventListener("visibilitychange",this.wake),addEventListener("online",this.wake)}get connected(){return this.relays.some(t=>t.ready)}send(t){let e=JSON.stringify({...t,f:this.me,r:this.run,q:this.seq++});this.relays.forEach(n=>n.send(e))}close(){document.removeEventListener("visibilitychange",this.wake),removeEventListener("online",this.wake),this.relays.forEach(t=>t.close())}},gy={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]},uc=class{constructor(t,e,n,s){Object.assign(this,{id:t,host:e,signal:n,onMessage:s,tries:0,last:0,asked:0}),e&&this.offer()}get open(){return this.dc?.readyState==="open"&&performance.now()-this.last<1200}check(){this.host&&!this.ended&&!this.open&&performance.now()-this.asked>(this.tries<4?7e3:this.tries<8?2e4:6e4)&&this.offer()}fresh(){this.close();let t=this.pc=new RTCPeerConnection(gy);return t.ondatachannel=e=>this.use(e.channel),t}use(t){this.dc=t,t.onopen=()=>{this.last=performance.now(),this.tries=0},t.readyState==="open"&&t.onopen(),t.onmessage=e=>{this.last=performance.now();try{this.onMessage(JSON.parse(e.data))}catch{}}}async full(t){return t.iceGatheringState!=="complete"&&await new Promise(e=>{let n=setTimeout(e,1500);t.onicegatheringstatechange=()=>{t.iceGatheringState==="complete"&&(clearTimeout(n),e())}}),t.localDescription.sdp}async offer(){if(this.asked=performance.now(),this.tries++,!(typeof RTCPeerConnection>"u"))try{let t=this.fresh();this.use(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer());let e=await this.full(t);this.pc===t&&this.signal({k:"o",sdp:e})}catch{}}async got(t){try{if(t.k==="o"&&!this.host){let e=this.fresh();await e.setRemoteDescription({type:"offer",sdp:String(t.sdp)}),await e.setLocalDescription(await e.createAnswer());let n=await this.full(e);this.pc===e&&this.signal({k:"a",sdp:n})}else t.k==="a"&&this.host&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:String(t.sdp)})}catch{}}send(t){if(this.dc?.readyState!=="open"||this.dc.bufferedAmount>6e4)return!1;try{return this.dc.send(t),this.open}catch{return!1}}close(){try{this.dc?.close(),this.pc?.close()}catch{}this.dc=this.pc=null}end(){this.ended=!0,this.close()}};var cr=function(i,t){let s=i,r=wa[t],a=null,o=0,l=null,c=[],d={},f=function(p,v){o=s*4+17,a=(function(w){let E=new Array(w);for(let C=0;C<w;C+=1){E[C]=new Array(w);for(let P=0;P<w;P+=1)E[C][P]=null}return E})(o),h(0,0),h(o-7,0),h(0,o-7),y(),m(),_(p,v),s>=7&&g(p),l==null&&(l=x(s,r,c)),M(l,v)},h=function(p,v){for(let w=-1;w<=7;w+=1)if(!(p+w<=-1||o<=p+w))for(let E=-1;E<=7;E+=1)v+E<=-1||o<=v+E||(0<=w&&w<=6&&(E==0||E==6)||0<=E&&E<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=E&&E<=4?a[p+w][v+E]=!0:a[p+w][v+E]=!1)},u=function(){let p=0,v=0;for(let w=0;w<8;w+=1){f(!0,w);let E=qi.getLostPoint(d);(w==0||p>E)&&(p=E,v=w)}return v},m=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},y=function(){let p=qi.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let w=0;w<p.length;w+=1){let E=p[v],C=p[w];if(a[E][C]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[E+P][C+L]=!0:a[E+P][C+L]=!1}},g=function(p){let v=qi.getBCHTypeNumber(s);for(let w=0;w<18;w+=1){let E=!p&&(v>>w&1)==1;a[Math.floor(w/3)][w%3+o-8-3]=E}for(let w=0;w<18;w+=1){let E=!p&&(v>>w&1)==1;a[w%3+o-8-3][Math.floor(w/3)]=E}},_=function(p,v){let w=r<<3|v,E=qi.getBCHTypeInfo(w);for(let C=0;C<15;C+=1){let P=!p&&(E>>C&1)==1;C<6?a[C][8]=P:C<8?a[C+1][8]=P:a[o-15+C][8]=P}for(let C=0;C<15;C+=1){let P=!p&&(E>>C&1)==1;C<8?a[8][o-C-1]=P:C<9?a[8][15-C-1+1]=P:a[8][15-C-1]=P}a[o-8][8]=!p},M=function(p,v){let w=-1,E=o-1,C=7,P=0,L=qi.getMaskFunction(v);for(let N=o-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let B=0;B<2;B+=1)if(a[E][N-B]==null){let q=!1;P<p.length&&(q=(p[P]>>>C&1)==1),L(E,N-B)&&(q=!q),a[E][N-B]=q,C-=1,C==-1&&(P+=1,C=7)}if(E+=w,E<0||o<=E){E-=w,w=-w;break}}},S=function(p,v){let w=0,E=0,C=0,P=new Array(v.length),L=new Array(v.length);for(let O=0;O<v.length;O+=1){let Y=v[O].dataCount,W=v[O].totalCount-Y;E=Math.max(E,Y),C=Math.max(C,W),P[O]=new Array(Y);for(let Gt=0;Gt<P[O].length;Gt+=1)P[O][Gt]=255&p.getBuffer()[Gt+w];w+=Y;let Q=qi.getErrorCorrectPolynomial(W),Mt=Ta(P[O],Q.getLength()-1).mod(Q);L[O]=new Array(Q.getLength()-1);for(let Gt=0;Gt<L[O].length;Gt+=1){let K=Gt+Mt.getLength()-L[O].length;L[O][Gt]=K>=0?Mt.getAt(K):0}}let N=0;for(let O=0;O<v.length;O+=1)N+=v[O].totalCount;let B=new Array(N),q=0;for(let O=0;O<E;O+=1)for(let Y=0;Y<v.length;Y+=1)O<P[Y].length&&(B[q]=P[Y][O],q+=1);for(let O=0;O<C;O+=1)for(let Y=0;Y<v.length;Y+=1)O<L[Y].length&&(B[q]=L[Y][O],q+=1);return B},x=function(p,v,w){let E=xp.getRSBlocks(p,v),C=_p();for(let L=0;L<w.length;L+=1){let N=w[L];C.put(N.getMode(),4),C.put(N.getLength(),qi.getLengthInBits(N.getMode(),p)),N.write(C)}let P=0;for(let L=0;L<E.length;L+=1)P+=E[L].dataCount;if(C.getLengthInBits()>P*8)throw"code length overflow. ("+C.getLengthInBits()+">"+P*8+")";for(C.getLengthInBits()+4<=P*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=P*8||(C.put(236,8),C.getLengthInBits()>=P*8));)C.put(17,8);return S(C,E)};d.addData=function(p,v){v=v||"Byte";let w=null;switch(v){case"Numeric":w=xy(p);break;case"Alphanumeric":w=_y(p);break;case"Byte":w=yy(p);break;case"Kanji":w=vy(p);break;default:throw"mode:"+v}c.push(w),l=null},d.isDark=function(p,v){if(p<0||o<=p||v<0||o<=v)throw p+","+v;return a[p][v]},d.getModuleCount=function(){return o},d.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=xp.getRSBlocks(p,r),w=_p();for(let C=0;C<c.length;C++){let P=c[C];w.put(P.getMode(),4),w.put(P.getLength(),qi.getLengthInBits(P.getMode(),p)),P.write(w)}let E=0;for(let C=0;C<v.length;C++)E+=v[C].dataCount;if(w.getLengthInBits()<=E*8)break}s=p}f(!1,u())},d.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+v+"px;",w+='">',w+="<tbody>";for(let E=0;E<d.getModuleCount();E+=1){w+="<tr>";for(let C=0;C<d.getModuleCount();C+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+p+"px;",w+=" height: "+p+"px;",w+=" background-color: ",w+=d.isDark(E,C)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},d.createSvgTag=function(p,v,w,E){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,v=C.margin,w=C.alt,E=C.title),p=p||2,v=typeof v>"u"?p*4:v,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let P=d.getModuleCount()*p+v*2,L,N,B,q,O="",Y;for(Y="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=C.scalable?"":' width="'+P+'px" height="'+P+'px"',O+=' viewBox="0 0 '+P+" "+P+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=E.text||w.text?' role="img" aria-labelledby="'+b([E.id,w.id].join(" ").trim())+'"':"",O+=">",O+=E.text?'<title id="'+b(E.id)+'">'+b(E.text)+"</title>":"",O+=w.text?'<description id="'+b(w.id)+'">'+b(w.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',B=0;B<d.getModuleCount();B+=1)for(q=B*p+v,L=0;L<d.getModuleCount();L+=1)d.isDark(B,L)&&(N=L*p+v,O+="M"+N+","+q+Y);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},d.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let w=d.getModuleCount()*p+v*2,E=v,C=w-v;return wy(w,w,function(P,L){if(E<=P&&P<C&&E<=L&&L<C){let N=Math.floor((P-E)/p),B=Math.floor((L-E)/p);return d.isDark(B,N)?0:1}else return 1})},d.createImgTag=function(p,v,w){p=p||2,v=typeof v>"u"?p*4:v;let E=d.getModuleCount()*p+v*2,C="";return C+="<img",C+=' src="',C+=d.createDataURL(p,v),C+='"',C+=' width="',C+=E,C+='"',C+=' height="',C+=E,C+='"',w&&(C+=' alt="',C+=b(w),C+='"'),C+="/>",C};let b=function(p){let v="";for(let w=0;w<p.length;w+=1){let E=p.charAt(w);switch(E){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=E;break}}return v},R=function(p){p=typeof p>"u"?2:p;let w=d.getModuleCount()*1+p*2,E=p,C=w-p,P,L,N,B,q,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},W="";for(P=0;P<w;P+=2){for(N=Math.floor((P-E)/1),B=Math.floor((P+1-E)/1),L=0;L<w;L+=1)q="\u2588",E<=L&&L<C&&E<=P&&P<C&&d.isDark(N,Math.floor((L-E)/1))&&(q=" "),E<=L&&L<C&&E<=P+1&&P+1<C&&d.isDark(B,Math.floor((L-E)/1))?q+=" ":q+="\u2588",W+=p<1&&P+1>=C?Y[q]:O[q];W+=`
`}return w%2&&p>0?W.substring(0,W.length-w-1)+Array(w+1).join("\u2580"):W.substring(0,W.length-1)};return d.createASCII=function(p,v){if(p=p||1,p<2)return R(v);p-=1,v=typeof v>"u"?p*2:v;let w=d.getModuleCount()*p+v*2,E=v,C=w-v,P,L,N,B,q=Array(p+1).join("\u2588\u2588"),O=Array(p+1).join("  "),Y="",W="";for(P=0;P<w;P+=1){for(N=Math.floor((P-E)/p),W="",L=0;L<w;L+=1)B=1,E<=L&&L<C&&E<=P&&P<C&&d.isDark(N,Math.floor((L-E)/p))&&(B=0),W+=B?q:O;for(N=0;N<p;N+=1)Y+=W+`
`}return Y.substring(0,Y.length-1)},d.renderTo2dContext=function(p,v){v=v||2;let w=d.getModuleCount();for(let E=0;E<w;E++)for(let C=0;C<w;C++)p.fillStyle=d.isDark(E,C)?"black":"white",p.fillRect(C*v,E*v,v,v)},d};cr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};cr.createStringToBytes=function(i,t){let e=(function(){let s=by(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),d=r(),f=r(),h=String.fromCharCode(l<<8|c),u=d<<8|f;o[h]=u,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Ke={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},wa={L:1,M:0,Q:3,H:2},Xi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},qi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Xi.PATTERN000:return function(o,l){return(o+l)%2==0};case Xi.PATTERN001:return function(o,l){return o%2==0};case Xi.PATTERN010:return function(o,l){return l%3==0};case Xi.PATTERN011:return function(o,l){return(o+l)%3==0};case Xi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Xi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Xi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Xi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Ta([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Ta([1,Yi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Ke.MODE_NUMBER:return 10;case Ke.MODE_ALPHA_NUM:return 9;case Ke.MODE_8BIT_BYTE:return 8;case Ke.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Ke.MODE_NUMBER:return 12;case Ke.MODE_ALPHA_NUM:return 11;case Ke.MODE_8BIT_BYTE:return 16;case Ke.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Ke.MODE_NUMBER:return 14;case Ke.MODE_ALPHA_NUM:return 13;case Ke.MODE_8BIT_BYTE:return 16;case Ke.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let h=0;h<o;h+=1){let u=0,m=a.isDark(f,h);for(let y=-1;y<=1;y+=1)if(!(f+y<0||o<=f+y))for(let g=-1;g<=1;g+=1)h+g<0||o<=h+g||y==0&&g==0||m==a.isDark(f+y,h+g)&&(u+=1);u>5&&(l+=3+u-5)}for(let f=0;f<o-1;f+=1)for(let h=0;h<o-1;h+=1){let u=0;a.isDark(f,h)&&(u+=1),a.isDark(f+1,h)&&(u+=1),a.isDark(f,h+1)&&(u+=1),a.isDark(f+1,h+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let h=0;h<o-6;h+=1)a.isDark(f,h)&&!a.isDark(f,h+1)&&a.isDark(f,h+2)&&a.isDark(f,h+3)&&a.isDark(f,h+4)&&!a.isDark(f,h+5)&&a.isDark(f,h+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let h=0;h<o-6;h+=1)a.isDark(h,f)&&!a.isDark(h+1,f)&&a.isDark(h+2,f)&&a.isDark(h+3,f)&&a.isDark(h+4,f)&&!a.isDark(h+5,f)&&a.isDark(h+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let h=0;h<o;h+=1)a.isDark(h,f)&&(c+=1);let d=Math.abs(100*c/o/o-50)/5;return l+=d*10,l},s})(),Yi=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Ta=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Yi.gexp(Yi.glog(n.getAt(a))+Yi.glog(s.getAt(o)));return Ta(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Yi.glog(n.getAt(0))-Yi.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Yi.gexp(Yi.glog(s.getAt(o))+r);return Ta(a,0).mod(s)},n},xp=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case wa.L:return i[(s-1)*4+0];case wa.M:return i[(s-1)*4+1];case wa.Q:return i[(s-1)*4+2];case wa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let d=a[c*3+0],f=a[c*3+1],h=a[c*3+2];for(let u=0;u<d;u+=1)l.push(t(f,h))}return l},e})(),_p=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},xy=function(i){let t=Ke.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},_y=function(i){let t=Ke.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},yy=function(i){let t=Ke.MODE_8BIT_BYTE,e=i,n=cr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},vy=function(i){let t=Ke.MODE_KANJI,e=i,n=cr.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},yp=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},My=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},by=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Sy=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,d,f){s[d*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let d=2,f=o(d);c.writeByte(d);let h=0;for(;f.length-h>255;)c.writeByte(255),c.writeBytes(f,h,255),h+=255;c.writeByte(f.length-h),c.writeBytes(f,h,f.length-h),c.writeByte(0),c.writeString(";")};let a=function(c){let d=c,f=0,h=0,u={};return u.write=function(m,y){if(m>>>y)throw"length over";for(;f+y>=8;)d.writeByte(255&(m<<f|h)),y-=8-f,m>>>=8-f,h=0,f=0;h=m<<f|h,f=f+y},u.flush=function(){f>0&&d.writeByte(h)},u},o=function(c){let d=1<<c,f=(1<<c)+1,h=c+1,u=l();for(let M=0;M<d;M+=1)u.add(String.fromCharCode(M));u.add(String.fromCharCode(d)),u.add(String.fromCharCode(f));let m=yp(),y=a(m);y.write(d,h);let g=0,_=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let M=String.fromCharCode(s[g]);g+=1,u.contains(_+M)?_=_+M:(y.write(u.indexOf(_),h),u.size()<4095&&(u.size()==1<<h&&(h+=1),u.add(_+M)),_=M)}return y.write(u.indexOf(_),h),y.write(f,h),y.flush(),m.toByteArray()},l=function(){let c={},d=0,f={};return f.add=function(h){if(f.contains(h))throw"dup key:"+h;c[h]=d,d+=1},f.size=function(){return d},f.indexOf=function(h){return c[h]},f.contains=function(h){return typeof c[h]<"u"},f};return r},wy=function(i,t,e){let n=Sy(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=yp();n.write(s);let r=My(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},vp=cr,xS=cr.stringToBytes;var Ea={rock:'<path d="M7 3l8-1 7 7-1 9-8 4-8-2-3-8zM9 6l-3 5 4 2 3-5z" fill-rule="evenodd"/>',wall:'<path d="M1 20V9l4-5 4 4 3-6 4 5 3-2 4 6v9zM1 21h22v2H1z"/>',golem:'<path fill-rule="evenodd" d="M8 1h8l1 5 5 2 1 9h-4l-1-5-1 11h-4l-1-5-1 5H7L6 12l-1 5H1l1-9 5-2zM9 3v2h2V3zM13 3v2h2V3z"/>',halo:'<path fill-rule="evenodd" d="M12 1c5 0 8 1.500 8 3.500S17 8 12 8 4 6.500 4 4.500 7 1 12 1zm0 2C9 3 7 4 7 4.500S9 6 12 6s5-1 5-1.500S15 3 12 3zM10.500 10h3v4H18v3h-4.500v6h-3v-6H6v-3h4.500z"/>',revive:'<path d="M12 22C5 16 1 12 1 7a5.500 5.500 0 0111-2 5.500 5.500 0 0111 2c0 5-4 9-11 15zM10.500 7v3h-3v3h3v3h3v-3h3v-3h-3V7z" fill-rule="evenodd"/>',cards:'<path d="M2 6l7-3 6 14-7 3zM12 3h8v15h-3.500L12 7z"/>',decoy:'<path d="M8 2a4 4 0 110 8 4 4 0 010-8zM1 22c0-7 3-10 7-10s7 3 7 10z"/><path d="M17 4a3.500 3.500 0 110 7c-.8 0-1.500-.2-2-.6 1-2 1-4 0-5.800.5-.4 1.200-.6 2-.6zM17.500 22c0-4-.8-7-2.500-9 5-1 8 2 8 9z" opacity=".55"/>',mirror:'<path fill-rule="evenodd" d="M12 1c5 0 8 4 8 9s-3 8-6.500 8.500V20H17v3H7v-3h3.500v-1.500C7 18 4 15 4 10s3-9 8-9zm0 3c-3 0-5 3-5 6s2 5.500 5 5.500 5-2.500 5-5.500-2-6-5-6zM9 11l5-5 1.500 1.500-5 5z"/>',feather:'<path d="M22 2c-9 0-16 5-17 13l-3 7 3-1 2-4c8 0 14-6 15-15zM8 15l8-8-6 9z"/>',wing:'<path d="M2 3c9-1 17 3 20 10-2-1-4-1-5 0 1 1 2 3 2 5-2-1-4-1-5 0 0 1 0 2-1 4C7 20 2 12 2 3z"/>',phoenix:'<path d="M12 1l2.500 5C18 5 21 3 23 1c0 8-3 12-7 13l3 8-7-5-7 5 3-8C4 13 1 9 1 1c2 2 5 4 8.500 5z"/>',clock:'<path fill-rule="evenodd" d="M12 1a11 11 0 100 22 11 11 0 000-22zm-1.500 5h3v5.500l4 2.500-1.500 2.500-5.500-3.500z"/>',rewind:'<path d="M12 4v16L1 12zM23 4v16l-11-8z"/>',hourglass:'<path d="M4 1h16v3h-2c0 4-2 6-4 8 2 2 4 4 4 8h2v3H4v-3h2c0-4 2-6 4-8-2-2-4-4-4-8H4z"/>',axe:'<path d="M4 22l-2-2L13 9l-3-3c3-4 8-5 12-4 1 4 0 9-4 12l-3-3z"/>',spin:'<path d="M12 2a10 10 0 019.500 7l-3 1A7 7 0 0012 5V9L6 4.500 12 0zM12 22a10 10 0 01-9.500-7l3-1A7 7 0 0012 19v-4l6 4.500L12 24z"/>',bomb:'<path d="M10 8a7.500 7.500 0 107 7c0-2-.7-3.500-1.700-4.700l2-2 1.200 1.200 3-3-4-4-3 3 1 1-2 2A7.500 7.500 0 0010 8z"/>',turret:'<path d="M2 7h11V4h4v3a5 5 0 013 9l3 6h-4l-3-5h-4l-3 5H5l3-6a5 5 0 01-1-5H2z"/>',claw:'<path d="M3 2c3 6 3 12 1 20C9 16 9 8 3 2zM10 2c3 6 3 12 1 20 5-6 5-14-1-20zM17 2c3 6 3 12 1 20 5-6 5-14-1-20z"/>',drop:'<path d="M12 1c4 6 7 10 7 14a7 7 0 01-14 0c0-4 3-8 7-14z"/>',katana:'<path d="M22 1C20 9 14 15 8 18l-2-2C10 11 16 5 22 1zM3 13l8 8-1.500 1.500L7 20l-4 3-2-2 3-4-2.500-2.500z"/>',slashes:'<path d="M23 1L8 11l3 2L1 23l15-10-3-2z"/><path d="M3 2l7 5-1 1zM21 22l-7-5 1-1z"/>',scythe:'<path d="M5 23l-2-1L14 5C9 3 5 4 1 8 3 2 10-1 17 2l2-1 2 1-1 3c2 2 3 4 3 7-2-3-4-4-6-4z"/>',hook:'<path d="M10 1h4v9h-4zM10 12h4v3.500a3 3 0 105-1l-2 1 1-6 5 3-1.500 1a7 7 0 11-11.500 4z"/>',portal:'<path fill-rule="evenodd" d="M12 1c5 0 8 5 8 11s-3 11-8 11-8-5-8-11S7 1 12 1zm0 5c-2.500 0-4 3-4 6s1.500 6 4 6 4-3 4-6-1.500-6-4-6z"/>',hole:'<path d="M12 8a4 4 0 110 8 4 4 0 010-8zM12 1c7 0 11 5 11 10-2-4-6-6-10-6zM12 23C5 23 1 18 1 13c2 4 6 6 10 6zM1 11C1 5 5 1 9 1 6 4 5 7 5 11zM23 13c0 6-4 10-8 10 3-3 4-6 4-10z"/>',orb:'<circle cx="12" cy="12" r="8"/>',roll:'<path d="M12 3a9 9 0 11-8.500 6l3 1A6 6 0 1012 6v3.500L5.500 5 12 .5z"/>',sword:'<path d="M20 2l2 2-10 11 2 2-2 2-2.500-2.500L5 21l-2-2 4.500-4.500L5 12l2-2 2 2z"/>',bow:'<path d="M4 20L20 4M20 4h-6M20 4v6M5 6c6 0 13 7 13 13l-3-1C14 13 11 10 6 9z"/>',bolt:'<path d="M14 1L4 14h6l-2 9 12-14h-7z"/>',fire:'<path d="M12 1c1 5 7 7 7 14a7 7 0 01-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-10z"/>',shield:'<path d="M12 1l9 3v8c0 6-4 9-9 11-5-2-9-5-9-11V4z"/>',dash:'<path d="M2 6h9v-4l11 10-11 10v-4H2l5-6z"/>',snow:'<path d="M10.500 1h3v7l6-3.500 1.500 2.600L15 10.700v2.600l6 3.600-1.500 2.600-6-3.500v7h-3v-7l-6 3.500L3 16.900l6-3.600v-2.600L3 7.100l1.500-2.600 6 3.500z"/>',skull:'<path d="M12 2c6 0 9 4 9 9 0 3-1 5-3 6v4H6v-4c-2-1-3-3-3-6 0-5 3-9 9-9zM8 9.500a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z"/>',eye:'<path d="M1 12c4-7 18-7 22 0-4 7-18 7-22 0zm11-3.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z"/>',plus:'<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>',sun:'<circle cx="12" cy="12" r="5.500"/><path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 4.500L4.500 3l3 3L6 7.500zM16.500 18l1.500-1.500 3 3-1.500 1.500zM19.500 3L21 4.500l-3 3L16.500 6zM6 16.500L7.500 18l-3 3L3 19.500z"/>',fist:'<path d="M4 9l2-4h12l3 5v6l-4 5H8l-4-4z"/>',star:'<path d="M12 1l3.300 7.200 7.700.9-5.700 5.300 1.500 7.800L12 18.300 5.200 22.200l1.500-7.800L1 9.100l7.700-.9z"/>',dragon:'<path d="M2 14c2-8 8-11 14-10l5-3-1 6 2 4-6 1-3 4 4 5H7c3-2 3-4 1-6z"/>',rain:'<path d="M5 1l3 10H2zM12 5l3 10H9zM19 1l3 10h-6zM5 14l2 8H3zM19 14l2 8h-4z"/>',armor:'<path d="M7 2l5 3 5-3 5 4-3 5v10H5V11L2 6z"/>',castle:'<path d="M2 3h4v3h3V3h6v3h3V3h4v19h-7v-6H9v6H2z"/>',horse:'<path d="M7 22c0-6 2-8 4-9l-6 2-3-4 8-8 1-2 3 3c5 2 7 8 6 18z"/>'},lu=[["sword","dash","shield"],["fire","fire","snow"],["bow","bow","rain"],["skull","skull","skull"],["sword","dash","eye"],["sword","fist","shield"],["fist","fist","star"],["bolt","bolt","fire"],["fire","dash","dragon"],["axe","spin","fist"],["bomb","turret","rain"],["claw","dash","drop"],["sword","castle","sun"],["feather","wing","phoenix"],["clock","rewind","hourglass"],["katana","shield","slashes"],["scythe","hook","skull"],["orb","portal","hole"],["rock","wall","golem"],["halo","wing","revive"],["cards","decoy","mirror"]];var tt=i=>document.getElementById(i),qt=()=>performance.now()/1e3,_u=i=>Array.from({length:i},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),bs={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},Ki={get(i){try{return sessionStorage.getItem(i)}catch{return null}},set(i,t){try{sessionStorage.setItem(i,t)}catch{}}},dc=i=>String(i??"").replace(/[<>&"]/g,"").trim().slice(0,12)||"Joueur",Pp=["Chatounette","Baby Jo","Testo","JawLine","Giga Chad","Poire"],Pt={id:Ki.get("rddId")||_u(8),name:dc(bs.get("rddName")||"Joueur "+(Math.random()*90+10|0)),j:null,want:null};Ki.set("rddId",Pt.id);var Pe,$i=[],ce=null,pc="",ke=new Map,z=null;var cn,yu=0,vu=()=>{try{cn||(cn=new(window.AudioContext||window.webkitAudioContext)),cn.state!=="running"&&cn.resume(),yu=qt()}catch{}},Lp=()=>{cn?.state==="running"&&cn.suspend().catch(()=>{})},Mp={};function hn(i,t,e="square",n=.05,s=i,r=e+i){if(!cn||cn.state!=="running")return;let a=cn.currentTime;if(a-(Mp[r]||0)<.06)return;Mp[r]=a,yu=qt();let o=cn.createOscillator(),l=cn.createGain();o.type=e,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(30,s),a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(8e-4,a+t),o.connect(l).connect(cn.destination),o.start(),o.stop(a+t)}var Zi=(i,t=.11)=>i.forEach((e,n)=>setTimeout(()=>hn(e,.22,"triangle",.12,e,"t"+n),n*t*1e3));addEventListener("pointerdown",vu,!0);var bp=Ct.find(i=>i.u.k==="hole").u.pull,fu=class{constructor(t,e){Object.assign(this,{id:e.id,seats:t,host:e.host,ep:e.ep||1,hostId:e.hostId,solo:!!e.solo,view:new Ma,sim:null,acc:0,ch:[{per:.05,keep:.18},{per:.1,keep:.36}],log:[],links:new Map,casts:[],castId:Date.now()%1e6*100,inT:0,heard:qt(),over:!1}),this.me=t.findIndex(n=>n.pid===Pt.id),this.my={x:0,y:0,tp:-1,dash:null,ang:0},this.host&&(this.sim=new Sa(t),this.view.auto=!1),this.connect()}connect(){if(!this.solo){for(let t of this.links.values())t.end();if(this.links.clear(),this.host)for(let t of this.seats)t.human&&t.pid!==Pt.id&&this.link(t.pid);this.host||this.link(this.hostId)}}link(t){this.links.has(t)||this.links.set(t,new uc(t,this.host,e=>ce?.send({t:"rtc",to:t,g:this.id,...e}),e=>this.got(e,t)))}got(t,e){if(t.g===this.id&&(t.t==="s"&&!this.host&&e===this.hostId&&t.ep===this.ep&&(this.heard=qt(),this.view.apply(t.s,qt())),t.t==="i"&&this.host)){let n=this.seats.findIndex(r=>r.pid===e),s=this.sim.heroes[n];s&&t.n>(s.inN||0)&&(s.inN=t.n,this.input(s,t.i,t.c),s.loc=0)}}input(t,e,n){if(!Array.isArray(e)||e.some(u=>typeof u!="number"||!isFinite(u)))return;t.seen=this.sim.t,t.at=this.sim.t+this.acc+Math.min(.1,qt()-(this.tickT||qt()));let[s,r,a,o,l,c,d,f,h]=e;if(t.lag=h?Math.max(0,Math.min(.25,this.sim.t-h)):0,t.inp={x:s/50,y:r/50,tp:a,mx:o,my:l,fire:c,ax:d,ay:f},Array.isArray(n))for(let u of n.slice(0,8))Array.isArray(u)&&!t.casts.has(u[0])&&(t.casts.add(u[0]),t.casts.size>60&&(t.casts=new Set([...t.casts].slice(-30))),u[1]===1||u[1]===2?this.soon(t,()=>this.sim.playing&&this.sim.cast(t,u[1],+u[2]||0,+u[3]||0)):u[1]===3?this.sim.buy(t,u[2]|0):u[1]===4?this.sim.become(t,u[2]|0):u[1]===5&&this.soon(t,()=>this.sim.roll(t,+u[2]||0,+u[3]||0)))}soon(t,e){e()||(t.pend={f:e,t:this.sim.t+.3})}order(...t){let e=[this.castId++,...t];this.casts.push({c:e,t:qt()}),this.inT=0,this.host&&this.input(this.sim.heroes[this.me],this.packIn(),[e])}packIn(){let t=this.my,e=St,n=this.view,s=n.heroes[this.me],r=e.ax,a=e.ay;if(!r&&!a&&s&&fc()){let o=Ct[s.cls].atk,l=this.auto(o.range).a;r=Math.cos(l),a=Math.sin(l)}return[Math.round(t.x*50),Math.round(t.y*50),t.tp,+e.mx.toFixed(2),+e.my.toFixed(2),fc()?1:0,+r.toFixed(3),+a.toFixed(3),this.host||n.off===null?0:+(qt()+n.off-n.delay).toFixed(3)]}tick(t){let e=qt();if(this.tickT=e,this.host){let n=this.sim,s=n.heroes[this.me];for(this.acc=Math.min(this.acc+t,.2);this.acc>=1/30;){this.acc-=1/30,this.my.tp>=0&&(this.input(s,this.packIn(),null),s.loc=1),n.tick(1/30);let r=n.evs;if(n.evs=[],!this.solo)for(let a of r)this.log.push([e,a]);this.view.apply(n.snap(!0,r),e)}this.view.off=n.t+this.acc-e,this.view.delay=1/30,this.solo||this.broadcast(e)}else{this.casts=this.casts.filter(o=>e-o.t<.8);let n=this.links.get(this.hostId),s=n?.open;if(e-this.inT>(s?.05:.085)){this.inT=e;let o={t:"i",g:this.id,n:this.inN=Math.max((this.inN||0)+1,Date.now()%1e9),i:this.packIn(),c:this.casts.map(l=>l.c)};n?.send(JSON.stringify(o))||ce?.send(o)}let r=ke.get(this.hostId),a=e-this.heard;this.view.t>0&&(a>12||a>3.5&&!(r&&e-r.seen<2.5))&&this.takeOver(e)}this.view.update(e),this.move(t),this.host||this.strike(t)}broadcast(t){let e=this.sim;for(;this.log.length&&t-this.log[0][0]>.4;)this.log.shift();let n=[[],[]];for(let s of this.seats)if(s.human&&s.pid!==Pt.id&&ke.has(s.pid)){let r=this.links.get(s.pid);r?.check(),n[r?.open?0:1].push(r)}this.ch.forEach((s,r)=>{if(!n[r].length)return void(s.fullT=0);if(t-(s.t||0)<s.per)return;s.t=t-(s.t||0)<s.per*2?s.t+s.per:t;let a=t-(s.fullT||0)>1;a&&(s.fullT=t);let o={t:"s",g:this.id,ep:this.ep,s:e.snap(a,this.log.filter(c=>t-c[0]<s.keep).map(c=>c[1]),s.sent||(s.sent=new Map))};r&&ce?.send(o);let l=JSON.stringify(o);for(let c of n[r])c?.send(l)})}strike(t){let e=this.my,n=this.view.heroes[this.me];if(!n)return;e.cdA=Math.max(0,(e.cdA||0)-t);let s=this.view.step;if(!fc()||e.stop||e.dash||e.cdA>0||n.fl&2048||!(s===rt.FARM||s===rt.FIGHT))return;let r=Ct[n.cls],a=r.atk,o=St.ax||St.ay?{a:Math.atan2(St.ay,St.ax)}:this.auto(a.range),l=o.a;this.lunge(a,o),e.cdA=Math.ceil(a.cd*(n.fl&4096?.75:1)*30)/30+.01,this.pose(n,l),n.r0=r.r,a.k==="melee"?(Pe.mineHit(n,a,l,n.fl&16),hn(220,.1,"triangle",.1,90)):(Pe.mineShot(n,a,l),hn(520+a.look*30,.09,"square",.022,260,"shot"))}lunge(t,e){let n=e.u&&t.k==="melee"?e.gap-t.range*.8:0;n>0&&St.mx*Math.cos(e.a)+St.my*Math.sin(e.a)>-.2&&(this.my.step={a:e.a,v:Math.min(1,n)/.12,t:.12})}pose(t,e){let n=this.my;n.shotN=(n.shotN||0)+1,t.anL=n.shotN%100,n.fireA=n.ang=e,n.fire=qt()+.35,t.ang=e}takeOver(t){if([Pt,...ke.values()].filter(s=>s.id!==this.hostId&&this.seats.some(r=>r.pid===s.id)&&(s===Pt||t-s.seen<3.2)).sort((s,r)=>s.j-r.j)[0]!==Pt||!ce?.connected)return;let n=this.seats.find(s=>s.pid===this.hostId);n&&(n.away=!0),this.host=!0,this.ep++,this.hostId=Pt.id,this.sim=Sa.restore(this.seats,this.view),this.view.auto=!1;for(let s of this.view.heroes)s.anL=void 0;this.log=[],this.connect(),pi(),fr("Tu h\xE9berges maintenant la partie")}adopt(t,e){if(t.ep<this.ep||t.ep===this.ep&&e>this.hostId)return;let n=e!==this.hostId||t.ep!==this.ep;if(this.ep=t.ep,this.hostId=e,this.seats=t.s,this.me=t.s.findIndex(s=>s.pid===Pt.id),n){this.heard=qt(),this.host=!1,this.sim=null;let s=new Ma;s.lastEv=this.view.lastEv,this.view=s,this.my.tp=-1,this.connect()}}move(t){let e=this.view.heroes[this.me],n=this.my;if(!e)return;let s=Ct[e.cls],r=this.view.step;r===rt.INTRO&&(n.cdR=n.cdA=0,n.lock={},n.want=null),e.tp!==n.tp&&(n.tp=e.tp,n.x=e.tx,n.y=e.ty,n.dash=null,n.ang=e.ang);let a=!(e.dead>0||e.fl&1||e.fl&128||e.fl&32768)&&r!==rt.INTRO&&r!==rt.RESULT&&r!==rt.END;if(e.air=0,n.stop=!a,n.cdR=Math.max(0,(n.cdR||0)-t),n.dash){let l=n.dash;l.t-=t;for(let c=0;c<3;c++)n.x+=Math.cos(l.a)*l.v*t/3,n.y+=Math.sin(l.a)*l.v*t/3,l.jump||Ge(n,.5);if(l.jump&&(e.air=Math.sin(Math.max(0,1-l.t/l.T)*Math.PI)*2.6),l.t<=0){n.dash=null;for(let c=0;c<6&&(c===0||Un(fn(n.x,n.y)));c++)Ge(n,.55)}}else if(a&&(St.mx||St.my)){let l=s.spd*(e.fl&2?.6:1)*(e.fl&4096?1.25:1)*t;n.x+=St.mx*l,n.y+=St.my*l,Ge(n,.5),n.ang=Math.atan2(St.my,St.mx)}if(n.step){let l=n.step,c=Math.min(t,l.t);a&&!n.dash&&(n.x+=Math.cos(l.a)*l.v*c,n.y+=Math.sin(l.a)*l.v*c,Ge(n,.5)),((l.t-=t)<=0||!a)&&(n.step=null)}for(let l of this.view.zones)l[1]===11&&l[5]!==this.seats[this.me].team&&!n.dash?.jump&&!(e.fl&32768)&&Fa({x:l[2],y:l[3],w:l[4],a:l[6]},n,.55)&&Ge(n,.5);for(let l of this.view.zones)if(!(e.fl&65536)&&l[1]===10&&l[5]!==this.seats[this.me].team&&a&&!n.dash&&!(e.fl&32)){let c=l[2]-n.x,d=l[3]-n.y,f=Math.hypot(c,d);f<l[4]&&f>.4&&(n.x+=c/f*bp*t,n.y+=d/f*bp*t,Ge(n,.5))}if(r===rt.PREP||r===rt.COUNT){let l=this.seats[this.me].team?Fn-5:5-Fn;n.x=Math.max(l-7,Math.min(l+7,n.x)),n.y=Math.max(-7,Math.min(7,n.y))}e.moving=a&&!!(St.mx||St.my||n.dash),e.x=n.x,e.y=n.y,this.host?(e.pan!==e.an&&(e.pan=e.an,n.fire=qt()+.35,fc()&&!St.ax&&!St.ay&&this.lunge(s.atk,this.auto(s.atk.range)),n.ang=this.sim.heroes[this.me].ang),n.fire>qt()||(e.ang=n.ang)):n.fire>qt()?e.ang=n.fireA:e.ang=n.ang,n.lock?.[1]>qt()&&(e.cdS=Math.max(e.cdS,s.s.cd-.8)),n.lock?.[2]>qt()&&(e.sup=Math.min(e.sup,20));let o=n.want;o&&(n.want=null,qt()<o.t&&o.f(o.t))}giant(){for(let t of this.view.units.values())if(t.own===this.me&&t.hp>0&&kt[t.key].keep)return t}cast(t,e,n,s=qt()+.3){var d,f;let r=this.view.heroes[this.me];if(!r)return;if(t===2&&Ct[r.cls].u.k==="giant"&&this.giant()){let h=(d=this.my).lock||(d.lock={});return this.my.stop||this.my.dash||h[2]>qt()||!(this.view.step===rt.FARM||this.view.step===rt.FIGHT)?void 0:(h[2]=qt()+.8,this.order(2,0,0),hn(180,.4,"sawtooth",.07,60))}let a=t===1?Ct[r.cls].s:Ct[r.cls].u,o=(f=this.my).lock||(f.lock={});if(qt()<s&&!this.my.stop&&!(o[t]>qt())&&(t===1?r.cdS<.3:r.sup>=100)&&(this.my.dash||t===1&&r.cdS>0))return void(this.my.want={t:s,f:h=>this.cast(t,e,n,h)});if(this.my.stop||o[t]>qt()||this.my.dash||(t===1?r.cdS>0:r.sup<100)||!(this.view.step===rt.FARM||this.view.step===rt.FIGHT))return hn(140,.1,"sine",.06);if(a.k==="guardfly"){let h=this.view.heroes.find((_,M)=>M!==this.me&&this.seats[M].team===this.seats[this.me].team&&!(_.dead>0)&&!(_.fl&128)),u=h?h.x-this.my.x:0,m=h?h.y-this.my.y:0,y=Math.hypot(u,m),g=h&&y>.1&&y<a.range?Math.max(.3,y-1)/y/a.range:0;e=u*g,n=m*g}else if(!e&&!n){let h=a.range||a.dist||8,u=this.auto(h);e=Math.cos(u.a)*u.d/h,n=Math.sin(u.a)*u.d/h}let l=e||n?Math.atan2(n,e):this.my.ang,c=this.my;if(c.ang=l,a.k==="dash"&&(c.dash={a:l,v:22,t:a.dist/22}),a.k==="jump"||a.k==="guardfly"&&(e||n)){let h=Math.min(1,Math.hypot(e,n))*a.range;c.dash={a:l,v:h/.5,t:.5,T:.5,jump:1}}t===1?r.cdS=a.cd:r.sup=0,o[t]=qt()+.8,this.host||(this.pose(r,l),a.k==="shot"&&(r.r0=Ct[r.cls].r,Pe.mineShot(r,a,l))),this.order(t,+e.toFixed(3),+n.toFixed(3)),hn(t===1?420:260,.3,"sawtooth",.06,t===1?900:1200)}roll(t=qt()+.3){let e=this.view.heroes[this.me],n=this.my,s=this.view.step;if(e&&!n.stop&&qt()<t&&(n.dash||n.cdR>0)&&n.cdR<.3)return void(n.want={t,f:a=>this.roll(a)});if(!e||n.stop||n.dash||n.cdR>0||s===rt.INTRO||s===rt.RESULT||s===rt.END)return;let r=St.mx||St.my?Math.atan2(St.my,St.mx):n.ang;n.ang=r,n.fire=0,n.cdR=Rn.cd,n.dash={a:r,v:Rn.v,t:Rn.t},Pe.roll(e),this.order(5,+Math.cos(r).toFixed(3),+Math.sin(r).toFixed(3)),hn(300,.18,"triangle",.07,620)}auto(t){let e=this.my,n=this.seats[this.me].team,s=this.view,r=[],a=(o,l,c)=>r.push({x:o.x,y:o.y,r:l,hero:c});s.heroes.forEach((o,l)=>{this.seats[l].team!==n&&o.vis&&a(o,Ct[o.cls].r,!0)});for(let o of s.units.values())o.team!==n&&o.hp>0&&!(s.step===rt.FIGHT&&o.own<0)&&a(o,kt[o.key].r,o.key==="double");return Oa(e.x,e.y,r,t)||{a:e.ang,d:t*.7}}end(){for(let t of this.links.values())t.end()}},St={mx:0,my:0,fire:!1,tap:0,ax:0,ay:0,aim:null,hold:null},mc=new Set,fc=()=>St.fire||qt()<St.tap,du=i=>{try{navigator.vibrate?.(i)}catch{}},Mu=[],Dp=[],Np=(i,t)=>{try{i.setPointerCapture(t)}catch{}},bu=(i=!1)=>{for(let[t,e]of Mu)(!i||!Dp.some(n=>t.contains(n)))&&e()};for(let i of["touchstart","touchend","touchcancel"])addEventListener(i,t=>{Dp=[...t.touches].map(e=>e.target),setTimeout(()=>bu(!0),60)},{capture:!0,passive:!0});function Ty(){let i=tt("stickZone"),t=tt("stick"),e=t.firstElementChild,n=null,s,r,a,o=()=>{t.style.left=t.style.top="",t.style.bottom="",e.style.transform=""};i.onpointerdown=d=>{n=d.pointerId,Np(i,n),St.mx=St.my=0,e.style.transform="",a=t.offsetWidth/2,s=Math.max(a*.9,d.clientX),r=Math.min(innerHeight-a*.7,d.clientY),t.style.left=s-a+"px",t.style.top=r-a+"px",t.style.bottom="auto"},i.onpointermove=d=>{if(d.pointerId!==n)return;let f=d.clientX-s,h=d.clientY-r,u=Math.hypot(f,h),m=a*.75;u>m&&(f*=m/u,h*=m/u,u>m*1.6&&(s+=(d.clientX-s)*(1-m*1.6/u),r+=(d.clientY-r)*(1-m*1.6/u),t.style.left=s-a+"px",t.style.top=r-a+"px")),e.style.transform=`translate(${f}px,${h}px)`;let y=Math.min(1,u/m);if(y<.18)St.mx=St.my=0;else{let g=Math.min(1,y*1.25);St.mx=f/(u>m?m:u)*g,St.my=h/(u>m?m:u)*g}};let l=()=>{n!==null&&(n=null,St.mx=St.my=0,o())},c=d=>{d.pointerId===n&&l()};Mu.push([i,l]),i.onlostpointercapture=c,addEventListener("pointerup",c),addEventListener("pointercancel",c)}function Su(i,t){let e=t?"aim":"hold",n=()=>innerHeight*.2,s=null,r,a;Mu.push([i,()=>{s!==null&&(s=null,St[e]=null)}]),i.onpointerdown=o=>{s=o.pointerId,Np(i,s),r=o.clientX,a=o.clientY,St[e]={slot:t,x:0,y:0},o.preventDefault()},i.onpointermove=o=>{let l=St[e];if(o.pointerId!==s||!l)return;let c=(o.clientX-r)/n(),d=(o.clientY-a)/n(),f=Math.hypot(c,d);f>1&&(c/=f,d/=f),f<.22&&(c=d=0),l.x=c,l.y=d,l.moved||(l.moved=f>.3)},addEventListener("pointerup",o=>{if(o.pointerId!==s)return;s=null;let l=St[e];St[e]=null,!(!l||!z||l.moved&&!l.x&&!l.y)&&(t?z.cast(t,l.x,l.y):(St.ax=l.x,St.ay=l.y,St.tap=qt()+.24+Math.min(.9,(z.host?z.sim.heroes[z.me].cdA:z.my.cdA)||0),z.inT=0))}),i.onpointercancel=i.onlostpointercapture=o=>{o.pointerId===s&&(s=null,St[e]=null)}}Ty();Su(tt("bA"),0);Su(tt("bS"),1);Su(tt("bU"),2);tt("bR").querySelector("svg").innerHTML=Ea.roll;tt("bR").onpointerdown=i=>{z?.roll(),du(8),i.preventDefault()};var Up=()=>{let i=s=>mc.has(s),t=(i("KeyD")||i("ArrowRight")?1:0)-(i("KeyA")||i("ArrowLeft")?1:0),e=(i("KeyS")||i("ArrowDown")?1:0)-(i("KeyW")||i("ArrowUp")?1:0),n=Math.hypot(t,e)||1;St.mx=t/n,St.my=e/n};addEventListener("keydown",i=>{!z||i.repeat||i.target.tagName==="INPUT"||(mc.add(i.code),Up(),i.code==="Space"&&(St.fire=!0,St.ax=St.ay=0,i.preventDefault()),i.code==="KeyE"&&z.cast(1,0,0),i.code==="KeyR"&&z.cast(2,0,0),i.code.startsWith("Shift")&&z.roll(),i.code==="KeyF"&&!tt("act").hidden&&tt("act").click())});addEventListener("keyup",i=>{mc.delete(i.code)&&(Up(),i.code==="Space"&&(St.fire=!1))});addEventListener("blur",()=>{mc.clear(),St.mx=St.my=0,St.fire=!1,bu()});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Ca=i=>{tt("info").hidden=!0;for(let t of["home","lobby","end"])tt(t).hidden=t!==i;tt("hud").hidden=i!=="play",tt("labels").hidden=i!=="play",document.body.classList.toggle("play",i==="play"),ji=i},ji="home",Sp,Ei=(i,t="",e=3)=>{let n=tt("banner");n.firstElementChild.textContent=i,n.lastElementChild.textContent=t,n.classList.add("on"),clearTimeout(Sp),Sp=setTimeout(()=>n.classList.remove("on"),e*1e3)},fr=i=>Ei("",i,3),wp=i=>(i=Math.max(0,Math.ceil(i)),(i/60|0)+":"+String(i%60).padStart(2,"0"));async function wu(){try{matchMedia("(pointer:coarse)").matches&&!document.fullscreenElement&&await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}Ia(!0)}var Aa,cu=!1;async function Ia(i){if(!i){let t=Aa;Aa=null;try{await t?.release()}catch{}return}if(!(cu||Aa&&!Aa.released)){cu=!0;try{Aa=await navigator.wakeLock?.request("screen")}catch{}cu=!1,(!z||z.over)&&Ia(!1)}}document.addEventListener("visibilitychange",()=>{Pe?.pace.calm(),document.hidden?Lp():z&&!z.over&&(Ia(!0),cn&&vu())});function Tu(i,t){z?.end(),Pe.clear(),St.aim=St.hold=null,St.tap=0,tt("banner").classList.remove("on"),tt("shop").hidden=tt("info").hidden=!0,z=new fu(i,t),dr={},tt("roomCode").textContent=t.solo?"":"Code "+pc,Ca("play"),cn&&vu(),Pe.pace.renew(),Pe.resize()}var Ey={farm:i=>{Ei($n(i).farm,`Manche ${i+1} : chasse, puis ach\xE8te une classe au ch\xE2teau`,4),!i&&!bs.get("rddVise")&&(bs.set("rddVise","1"),setTimeout(()=>z&&fr("Attaque : maintiens pour viser, rel\xE2che pour tirer"),4200))},prep:()=>{Ei("Pr\xE9paration","D\xE9pense ton or au ch\xE2teau",1.5),z.view.heroes[z.me]?.purse>=500&&tt("info").hidden&&(tt("shop").hidden=!1,dr.shop=null)},battle:i=>{tt("info").hidden=tt("shop").hidden=!0,Ei($n(i).battle,"Combat 2 contre 2, sans retour en jeu",3.2)},fight:()=>Ei("Combattez !","",1.2),won:i=>{let t=z.seats[z.me].team;Ei(i<0?"\xC9galit\xE9":i===t?"Bataille gagn\xE9e !":"Bataille perdue",i<0?"":i===t?"Votre cheval de bois part \xE0 l'attaque":"Un cheval de bois arrive : d\xE9fendez votre C\u0153ur",3.6),Zi(i===t?[523,659,784,1046]:[392,330,262])},horse:i=>{z.view.step!==rt.RESULT&&fr(i===z.seats[z.me].team?"Votre cheval de bois avance sur la route":"Un cheval de bois ennemi arrive !")},end:()=>{},boss:()=>{Ei(kt.boss.n+" est l\xE0 !","Au centre de la carte : l'\xE9quipe qui le tue gagne +25 % de d\xE9g\xE2ts pendant 2 min",4.5),Zi([196,185,175,165],.16)},bossDead:i=>{let t=i===z.seats[z.me].team;Ei(t?"Colosse vaincu !":"Les "+eu[i]+" ont tu\xE9 le Colosse",(t?"Ton \xE9quipe a":"Ils ont")+" +25 % de d\xE9g\xE2ts pendant 2 min",4),Zi(t?[523,659,784,1046]:[392,330,262])}},dr={},Oe=(i,t,e)=>{dr[i]!==t&&(dr[i]=t,e(t))};function Ay(){let i=z.view;for(let t of i.events.splice(0)){let[,e,n,s]=t;Pe.event(t,i,z.me)||(e==="k"&&n===z.me?du([60,40,90]):e==="d"&&n===z.me&&s>i.heroes[n]?.mhp*.1&&du(25),e==="m"?(Ey[n]?.(s),(n==="farm"||n==="battle")&&Zi([392,523])):e==="v"&&n===z.me?hn(220,.1,"triangle",.1,90):e==="s"?Math.hypot(t[3]-Pe.look.x,t[4]-Pe.look.z)<11&&hn(520+t[8]*30,.09,"square",.022,260,"shot"):e==="d"&&n===z.me?hn(150,.12,"sawtooth",.07,70):e==="d"&&t[4]===z.me?hn(300,.05,"square",.025,180,"hit"):e==="g"&&t[5]===z.me?hn(880,.1,"square",.03,1320):e==="u"&&n===z.me?Zi([659,880],.08):e==="c"&&n===z.me?(Zi([523,659,784],.08),Ei(Ct[s].n+" !",Ct[s].role,2.4),tt("info").hidden=tt("shop").hidden=!0):e==="c"&&z.seats[n].team===z.seats[z.me].team?fr(`${z.seats[n].name} devient ${Ct[s].n}`+(t[4]?` : ${Ct[s].cost} or`:"")):e==="b"&&z.seats[n].team===z.seats[z.me].team&&(Zi([600,900],.07),fr(`${n===z.me?"":z.seats[n].name+" : "}${ar[s].n} niveau ${t[4]} pour l'\xE9quipe`),dr.shop=null))}}function Ry(){let i=z.view,t=i.heroes[z.me];if(!t)return;let e=Ct[t.cls],n=z.seats[z.me],s=i.g[n.team],r=i.step;Oe("pic",t.cls,f=>{tt("mePic").src=$i[n.team][f],tt("hud").style.setProperty("--team",Ae[n.team]),tt("mePic").style.borderColor=wi[Cn(f)],["bA","bS","bU"].forEach((h,u)=>tt(h).querySelector("svg").innerHTML=Ea[lu[f][u]])}),Oe("nom",e.n+(t.souls?` \xB7 ${t.souls} \xE2me${t.souls>1?"s":""}`:""),f=>tt("meName").textContent=f),Oe("xp",t.lvl+"|"+t.xp,()=>{tt("xp").firstElementChild.style.width=t.xp+"%",tt("xp").lastElementChild.textContent=t.lvl>=15?"Niveau max":"Niveau "+t.lvl}),Oe("gold",t.purse,f=>tt("purse").querySelector("b").textContent=f);for(let f of[0,1]){let h=i.units.get(4+f),u=h?Math.ceil(h.hp/h.mhp*100):0;Oe("h"+f,u+"|"+i.g[f][0],()=>{let m=document.querySelector(".h"+f);m.firstElementChild.style.width=u+"%",m.lastElementChild.textContent=u+" %"+(i.g[f][0]?" \xB7 "+"\u2605".repeat(i.g[f][0]):"")})}Oe("clk",wp(i.left),f=>{tt("clock").firstElementChild.textContent=f,tt("clock").classList.toggle("hurry",i.left<10)}),Oe("stg",i.stage+"|"+r,()=>tt("clock").lastElementChild.textContent=["Pr\xEAts ?",`Farm \xB7 manche ${i.stage+1}`,"Pr\xE9paration","Combat 2v2","Combat 2v2","Combat 2v2","","Fin"][r]),t.cdS=Math.max(0,t.cdS),Oe("cd",Math.ceil(t.cdS),f=>{tt("bS").lastElementChild.textContent=f||"",tt("bS").classList.toggle("wait",f>0)}),Oe("cdf",Math.round((1-t.cdS/e.s.cd)*25)*4,f=>tt("bS").firstElementChild.style.setProperty("--f",f>=100?0:f));let a=e.u.k==="giant"&&z.giant();Oe("sup",(a?"g":"")+(a?Math.ceil(a.hp/a.mhp*100):t.sup),f=>{tt("bU").firstElementChild.style.setProperty("--f",a?f.slice(1):f),tt("bU").classList.toggle("give",!!a),tt("bU").classList.toggle("on",!a&&f>=100)});let o=z.my.cdR||0;Oe("cr",Math.ceil(o),f=>{tt("bR").lastElementChild.textContent=f||"",tt("bR").classList.toggle("wait",f>0)}),Oe("crf",Math.round((1-o/Rn.cd)*25)*4,f=>tt("bR").firstElementChild.style.setProperty("--f",f>=100?0:f)),Oe("buff",s[5],f=>{tt("buff").hidden=!f,tt("buff").textContent="+25 % d\xE9g\xE2ts "+wp(f)}),Oe("dead",t.dead>0?"Retour dans "+Math.ceil(t.dead):t.fl&128&&r===rt.FIGHT?"\xC9limin\xE9 : ton \xE9quipe continue":"",f=>tt("deadMsg").textContent=f);let l=r===rt.PREP||r!==rt.END&&(r<rt.INTRO||r>rt.RESULT)&&!t.dead&&Math.abs(t.x-(n.team?Fn:-Fn))<10&&Math.abs(t.y)<8,c=!tt("shop").hidden;c&&!l&&(tt("shop").hidden=!0),Xp=l,Oe("act",l&&!c,f=>{let h=tt("act");h.hidden=!f,h.innerHTML="Boutique<small>Classes et am\xE9liorations</small>",h.onclick=()=>{tt("shop").hidden=!1,dr.shop=null}}),tt("info").hidden||Oe("sheet",[gu,t.purse,s[1],s[5]>0,t.cls,t.has,t.lvl,l].join(),()=>pr(gu)),tt("shop").hidden||Oe("shop",s.slice(0,5).join()+"|"+t.purse+"|"+r+"|"+t.cls,()=>{let f=Ct.map((m,y)=>y).filter(m=>Ct[m].rk>Cn(t.cls)&&!(t.has>>m&1)&&Ct[m].cost<=t.purse).sort((m,y)=>Ct[y].cost-Ct[m].cost||(m*7+z.id.charCodeAt(0)+z.me)%5-(y*7+z.id.charCodeAt(0)+z.me)%5)[0],h=tt("shop");h.innerHTML=`<h2><span><i class="coin"></i> ${t.purse} or pour toi</span><button class="x">Fermer</button></h2><div class="two">${f===void 0?"":`<button class="it up"><img src="${$i[n.team][f]}" alt=""><div>Devenir ${Ct[f].n}<small>Rang ${Kl[Ct[f].rk]} \xB7 ${Ct[f].cost} or</small></div></button>`}<button class="it cl"><img src="${$i[n.team][t.cls]}" alt=""><div>${f===void 0?"Changer de classe":"Autres classes"}<small>${Ct.length-1} classes, du rang C au rang S</small></div></button></div><div class="two">`+ar.map((m,y)=>{let g=s[1+y],_=pa(y,g),M=!_||t.purse<_||y===3&&r!==rt.FARM;return`<button class="it" data-i="${y}" ${M?"disabled":""}><svg viewBox="0 0 24 24">${Ea[m.ic]}</svg><div>${m.n}${g?" "+g:""}<small>${y===3&&r===rt.PREP?"Pendant le farm seulement":m.d}</small></div><b>${_?_+" or":"Max"}</b></button>`}).join("")+"</div>",h.querySelector(".x").onclick=()=>{h.hidden=!0};let u=h.querySelector(".up");u&&(u.onclick=()=>{u.disabled=!0,z.order(4,f)}),h.querySelector(".cl").onclick=()=>{h.hidden=!0,pr(t.cls)};for(let m of h.querySelectorAll(".it[data-i]"))m.onclick=()=>z.order(3,+m.dataset.i)});let d=z.links.get(z.hostId);Oe("net",z.solo?"":z.host?"H\xF4te":qt()-z.heard>1.5?"Connexion\u2026":d?.open?"Direct":"Relais",f=>hu=f),Oe("fps",hu+(hu&&" \xB7 ")+Math.round(1e3/Pe.pace.ft/5)*5+" i/s \xB7 \xD7"+Pe.pace.pr.toFixed(1),f=>tt("net").textContent=f)}var hu="",hr;function Cy(){let i=tt("map"),t=z.view.step>=rt.INTRO&&z.view.step<=rt.RESULT;if(i.style.visibility=t?"hidden":"",t)return;let e=i.getContext("2d");if(e.setTransform(2,0,0,2,0,0),e.imageSmoothingEnabled=!1,!hr){hr=document.createElement("canvas"),hr.width=200,hr.height=136;let r=hr.getContext("2d");for(let a=0;a<34;a++)for(let o=0;o<50;o++){let l=Qe[a*50+o],c=a<12,d=a>21;r.fillStyle=l===1?c?"#237a45":d?"#3b2a38":"#8d8577":l===3?d?"#ff8a1f":"#4fc8f0":c?"#6fcf6a":d?"#8f6a72":a>15&&a<18?"#e9c98f":"#a4e066",r.fillRect(o*4,a*4,4,4)}}e.drawImage(hr,0,0);let n=z.view,s=(r,a,o,l="#1b1330")=>{e.fillStyle=l,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a+1.6,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc((r.x+50)*2,(r.y+34)*2,a,0,7),e.fill()};for(let r of n.units.values()){let a=kt[r.key];r.key==="boss"?s(r,7,"#ff2f3f","#fff"):r.team===2?a.rk&&!a.extra&&s(r,1.6+a.rk,wi[a.rk]):r.key==="coeur"?s(r,6,Ae[r.team]):r.key==="double"?r.team!==z.seats[z.me].team&&s(r,4.5,Ae[r.team]):a.army&&s(r,r.key==="cheval"?6:2,Ae[r.team])}n.heroes.forEach((r,a)=>{let o=z.seats[a].team===z.seats[z.me].team;!r.dead&&(o||r.vis)&&s(r,4.5,Ae[z.seats[a].team],a===z.me?"#fff":void 0)})}function Iy(){z.solo||Ss.drop(),z.over=!0,z.overT=qt(),St.fire=!1,St.hold=null,St.tap=0,tt("info").hidden=tt("shop").hidden=!0;let i=z.view,t=i.p[3],e=z.seats[z.me].team;Zi(t===e?[523,659,784,1046,1318]:[440,392,330,262]),tt("endTitle").textContent=t<0?"\xC9galit\xE9":t===e?"Victoire !":"D\xE9faite";let n=[0,1].map(o=>{let l=i.units.get(4+o);return l?Math.ceil(l.hp/l.mhp*100):0});tt("endWhy").textContent=`C\u0153ur des Bleus : ${n[0]} %. C\u0153ur des Rouges : ${n[1]} %.`;let s=(o,l=1)=>{let c=-1,d=l-1;return i.heroes.forEach((f,h)=>{f[o]>d&&(d=f[o],c=h)}),c},r=["","","",""];[[s("gold"),"Roi du Butin"],[s("dmgOut"),"D\xE9molisseur"],[s("k"),"Terreur de l'ar\xE8ne"]].forEach(([o,l])=>{o>=0&&(r[o]||(r[o]=l))});let a=tt("endTable");a.innerHTML='<div class="hd"><span></span><span>Joueur</span><span>Niveau</span><span>K.-O.</span><span>D\xE9g\xE2ts</span><span>Or</span></div>',[...i.heroes].sort((o,l)=>z.seats[o.id].team-z.seats[l.id].team||l.dmgOut-o.dmgOut).forEach(o=>{let l=document.createElement("div");z.seats[o.id].team&&(l.className="r"),l.innerHTML=`<img src="${$i[z.seats[o.id].team][o.cls]}" alt=""><span></span><span>${o.lvl}</span><span>${o.k}/${o.d}</span><span>${Math.round(o.dmgOut/1e3)}k</span><span>${o.gold}</span>`;let c=l.children[1];if(c.textContent=z.seats[o.id].name,r[o.id]){let d=document.createElement("small");d.textContent=r[o.id],c.append(d)}a.append(l)}),setTimeout(()=>{z?.over&&(Ia(!1),Ca("end"),Fp())},1800)}var Fp=()=>{let i=z?.solo||ce&&Op();tt("again").hidden=!i},gc=()=>[...Pt.j===null?[]:[Pt],...ke.values()].sort((i,t)=>i.j-t.j||(i.id<t.id?-1:1)),Op=()=>gc()[0]===Pt;function xc(){let i=[[],[]];return gc().slice(0,4).forEach((t,e)=>{let n=t.want===0||t.want===1?t.want:i[0].length<=i[1].length?0:1;i[n].length>1&&(n=1-n),i[n].push(t)}),i}function Py(){let i=xc(),t=Pp.slice().sort(()=>Math.random()-.5),e=[];for(let n of[0,1])for(let s=0;s<2;s++){let r=i[n][s];e.push(r?{pid:r.id,name:r.name,team:n,human:1}:{pid:"bot"+e.length,name:t.pop(),team:n,human:0})}return e}var Ss={get(){try{let i=JSON.parse(bs.get("rddLast"));return i&&/^[A-Z]{4}$/.test(i.c)&&typeof i.id=="string"&&Date.now()-i.t<36e5?i:null}catch{return null}},keep(i=1){ce&&Pt.j!==null&&!z?.over&&bs.set("rddLast",JSON.stringify({c:pc,id:Pt.id,t:Date.now(),live:i}))},drop(){bs.set("rddLast","")}};async function kp(i){let t=Ss.get();if(t&&t.c===i&&t.id!==Pt.id){let e=!t.live,n=4500-(Date.now()-t.t);if(e||(n>0&&(tt("homeMsg").textContent="Retour dans la partie\u2026",await new Promise(s=>setTimeout(s,n))),e=Ss.get()?.t===t.t),ji!=="home"||ce)return;e&&(Pt.id=t.id.slice(0,20),Ki.set("rddId",Pt.id))}tt("homeMsg").textContent="",Eu(i,!1)}function _c(){let i=window.RDD_SOLO?null:Ss.get(),t=tt("resume");t.hidden=!i,i&&(t.textContent="Revenir dans la partie "+i.c,t.onclick=()=>{yc(),kp(i.c)},tt("code").value||(tt("code").value=i.c)),Ca("home")}var Ms,Bp=0,Tp="";function Eu(i,t){Pa(),pc=i,ke=new Map,Pt.want=null,Pt.j=t?0:null,Ki.set("rddRoom",i);let e=qt();ce=new hc(i,Pt.id,Dy,r=>{r&&ce&&(ce.send({t:"q"}),Pt.j!==null?pi():Ms||(Ms=setTimeout(n,1500))),Ji()});let n=()=>{if(Ms=null,!(!ce||Pt.j!==null)){if(!ce.connected)return void(Ms=setTimeout(n,800));if(!ke.size&&qt()-e<6)return ce.send({t:"q"}),void(Ms=setTimeout(n,1e3));Pt.j=Math.max(-1,...[...ke.values()].map(r=>r.j))+1,pi(),Ji()}};try{history.replaceState(null,"","#"+i)}catch{}tt("codeBig").textContent=i;let s=vp(0,"M");s.addData(pu()),s.make(),tt("qr").innerHTML=s.createSvgTag({cellSize:4,margin:8,scalable:!0}),Ca("lobby"),Ji()}var pu=()=>location.href.split("#")[0].split("?")[0]+"#"+pc;function Pa(){if(Ss.keep(0),clearTimeout(Ms),Ms=null,ce){ce.send({t:"bye"});let i=ce;setTimeout(()=>i.close(),200),ce=null}z?.end(),z=null,Ia(!1),ke=new Map,Pt.j=null}function pi(){if(!ce||Pt.j===null)return;Bp=qt(),Ss.keep();let i={t:"p",n:Pt.name,j:Pt.j,w:Pt.want};z&&z.host&&!z.over&&(i.go={g:z.id,ep:z.ep,s:z.seats}),ce.send(i)}var Ly=i=>Array.isArray(i)&&i.length===4&&i.every(t=>t&&typeof t.pid=="string"&&(t.team===0||t.team===1))?i.map(t=>({pid:t.pid.slice(0,20),name:dc(t.name),team:t.team,human:t.human?1:0})):null;function Dy(i){let t=i.f;if(i.t==="q")return pi();if(i.t==="bye"||i.t==="away"){if(i.t==="bye"?ke.delete(t):ke.has(t)&&(ke.get(t).seen=qt()-4),z?.host){let n=z.sim.heroes[z.seats.findIndex(s=>s.pid===t)];n&&(n.seen=-9)}return z?.hostId===t&&!z.host&&(z.heard=Math.min(z.heard,qt()-5)),Ji()}let e=ke.get(t);if(e&&(e.seen=qt()),i.t==="p")return!e&&ke.size>10?void 0:(ke.set(t,{id:t,name:dc(i.n),j:Math.max(0,+i.j||0),want:i.w,seen:qt()}),e||(pi(),ji==="lobby"&&hn(520,.12,"triangle",.1,780),z?.host&&!z.over&&Hp(t)),i.go&&Ep(i.go,t),Ji());if(i.t==="go")return Ep(i,t);if(i.t==="rtc"){if(i.to===Pt.id&&z&&i.g===z.id){if(z.host&&!z.links.has(t))return;z.links.get(t)?.got(i)}return}z&&z.got(i,t)}function Ep(i,t){let e=Ly(i.s);if(!(!e||typeof i.g!="string")){if(z&&z.id===i.g){JSON.stringify(e)!==JSON.stringify(z.seats)&&t===z.hostId&&(z.seats=e,z.me=e.findIndex(s=>s.pid===Pt.id)),z.adopt({ep:+i.ep||1,s:e},t),z.me<0&&(z.end(),z=null,Ca("lobby"),Ji());return}z&&z.host&&!z.over||zp===i.g||!e.some(n=>n.pid===Pt.id)||(Tu(e,{id:i.g,ep:+i.ep||1,host:!1,hostId:t}),wu())}}var zp;function Hp(i){let t=ke.get(i),e=z.seats.find(s=>s.pid===i);if(!e){if(e=z.seats.find(s=>!s.human)||z.seats.find(s=>s.human&&s.pid!==Pt.id&&!ke.has(s.pid)),!e)return;e.pid=i,e.name=t.name,e.human=1}let n=z.sim.heroes[z.seats.indexOf(e)];n.inp=null,n.inN=0,n.tp=(n.tp+1)%1e3,z.links.get(i)?.end(),z.links.delete(i),z.link(i),pi()}function Gp(){let i=Py(),t=_u(6),e={id:t,ep:1,host:!0,hostId:Pt.id};ce.send({t:"go",g:t,ep:1,s:i}),setTimeout(()=>ce?.send({t:"go",g:t,ep:1,s:i}),350),Tu(i,e),pi(),wu()}function Vp(){Pa();let i=Pp.slice().sort(()=>Math.random()-.5);Tu([{pid:Pt.id,name:Pt.name,team:0,human:1},...[0,1,1].map((t,e)=>({pid:"b"+e,name:i[e],team:t}))],{id:_u(6),host:!0,hostId:Pt.id,solo:!0}),wu()}function mu(i){Pt.j===null||xc()[i].length>1||(Pt.want=i,pi(),hn(520,.1,"triangle",.08,780),Ji())}function Ji(){if(ji==="end"&&Fp(),ji!=="lobby")return;let i=xc(),t=gc(),e=Pt.j!==null&&t.indexOf(Pt)>3,n=Op(),s=Pt.j===null||e?-1:i[0].includes(Pt)?0:1;s>=0&&Pt.want!==s&&(Pt.want=s,pi());let r=JSON.stringify([s,i.map(a=>a.map(o=>[o.id,o.name]))]);if(r!==Tp||!tt("t0").firstChild)for(let a of[0,1])tt("t"+a).replaceChildren(...[0,1].map(o=>{let l=i[a][o],c=document.createElement("li"),d=document.createElement("img"),f=document.createElement("span"),h=document.createElement("small");return d.alt="",l?(d.src=$i[a][0],f.textContent=l.name,h.textContent=l===Pt?"Toi":eu[a],f.append(h),c.append(d,f)):(c.className="free",f.textContent="Bot",h.textContent="Place libre",s===1-a&&(c.className="free go",c.setAttribute("role","button"),c.tabIndex=0,f.textContent="Place libre",h.textContent="Touche pour venir ici",c.onclick=()=>mu(a),c.onkeydown=u=>{u.key==="Enter"&&mu(a)}),f.append(h),c.append(f)),c}));Tp=r,tt("start").hidden=!n||e||!ce?.connected,tt("swap").hidden=s<0||i[1-s].length>1,tt("status").textContent=ce?.connected?Pt.j===null?"Recherche de la partie\u2026":e?"La partie est compl\xE8te.":n?t.length<2?Pt.j?"Personne ici : v\xE9rifie le code ou attends.":"Invite tes amis avec le code ou le QR code.":t.length+" joueurs. Lance quand vous \xEAtes pr\xEAts.":t[0].name+" lance la partie.":"Connexion en cours\u2026"}addEventListener("pagehide",()=>{Ss.keep(0),ce?.send({t:"bye"})});document.addEventListener("visibilitychange",()=>{document.hidden?(bu(),St.fire=!1,St.aim=St.hold=null,St.tap=St.mx=St.my=0,z&&!z.solo&&!z.over&&ce?.send({t:"away"})):(ce?.send({t:"q"}),Wp())});async function Wp(){if(window.RDD_SOLO||ji!=="home"||ce||document.activeElement?.tagName==="INPUT")return;let i=/game\.js\?v=(\w+)/,t=document.querySelector('script[src*="game.js"]')?.src.match(i)?.[1];try{let e=(await(await fetch(location.pathname+"?t="+Date.now(),{cache:"no-store"})).text()).match(i)?.[1];e&&t&&e!==t&&Ki.get("rddMaj")!==e&&ji==="home"&&!ce&&document.activeElement?.tagName!=="INPUT"&&(Ki.set("rddMaj",e),location.replace(location.pathname+"?maj="+e+location.hash))}catch{}}tt("upright").onclick=()=>document.body.classList.add("up");var yc=()=>{Pt.name=dc(tt("name").value),bs.set("rddName",Pt.name)};tt("create").onclick=()=>{yc(),Eu(Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random()*23|0]).join(""),!0)};tt("join").onclick=()=>{yc();let i=tt("code").value.toUpperCase().replace(/[^A-Z]/g,"");if(i.length!==4)return void(tt("homeMsg").textContent="Le code a 4 lettres.");tt("homeMsg").textContent="",kp(i)};tt("solo").onclick=()=>{yc(),Vp()};tt("back").onclick=()=>{Pa(),Au(),_c()};tt("swap").onclick=()=>mu(xc()[0].includes(Pt)?1:0);tt("start").onclick=Gp;tt("share").onclick=async()=>{try{navigator.share?await navigator.share({title:"Royaumes des D\xF4mes Mini",url:pu()}):(await navigator.clipboard.writeText(pu()),tt("share").textContent="Lien copi\xE9")}catch{}};tt("again").onclick=()=>{z?.solo?Vp():Gp()};tt("endHome").onclick=()=>{Pa(),Au(),_c()};var Ap=0;tt("quit").onclick=()=>{qt()-Ap<3?(Pa(),Au(),_c()):(Ap=qt(),fr("Touche encore \u2715 pour quitter la partie"))};var Au=()=>{Ki.set("rddRoom","");try{history.replaceState(null,"",location.pathname+location.search)}catch{}},ur=i=>String(i).replace(".",",")+" s";function Ny(i,t,e){let n=[];i.dmg&&n.push(Math.round(i.dmg*t)+" d\xE9g\xE2ts"+(i.count?" par "+(i.unit||"fl\xE8che"):i.bombs?" par bombe":"")),i.back&&i.k!=="revive"&&n.push("rena\xEEt avec "+Math.round(i.back*100)+" % de la vie"),i.dps&&n.push(Math.round(i.dps*t)+" d\xE9g\xE2ts par seconde pendant "+ur(i.t)),i.boom&&n.push("puis "+Math.round(i.dmg*i.boom*t)+" au retour"),i.shield&&n.push("bouclier de "+Math.round(i.shield*t)+" pendant "+ur(i.t)),(i.k==="rampart"||i.k==="golem")&&n.push("dure "+ur(i.t)),i.k==="giant"&&n.push(Math.round(kt[i.pet].hp*t)+" de vie, "+Math.round(kt[i.pet].dmg*t)+" d\xE9g\xE2ts par coup"),i.combo&&n.push("lame de vent : "+Math.round(i.combo.dmg*t)),i.hits&&n.push(i.hits+" coups"),i.heal&&n.push("soin de "+Math.round(i.heal*100)+" % de la vie"+(i.k==="drain"?" par ennemi touch\xE9":"")),i.steal&&n.push("rend "+Math.round(i.steal*100)+" % des d\xE9g\xE2ts en vie"),i.stun&&n.push("\xE9tourdit "+ur(i.stun)),n.push(e===0?"toutes les "+ur(i.cd):e===1?"recharge : "+ur(i.cd):"se charge en touchant les ennemis");let s=n.join(" \xB7 ");return s[0].toUpperCase()+s.slice(1)}var gu=0,Xp=!1;function pr(i){let t=z&&ji==="play"?z:null,e=t?.view.heroes[t.me],n=e?.cls===i,s=e?t.seats[t.me].team:0,r=e&&t.view.g[s],a=n?(1+.05*(e.lvl-1))*(1+.08*r[1])*(r[5]?1+ui.bonus:1):1,o=Ct[i],l=tt("info");gu=i;let c=u=>e?e.has>>u&1:u===0,d=u=>c(u)?"\u2713":Ct[u].cost,f=e?n?'<button class="buy" disabled>Ta classe</button>':Xp?c(i)?'<button class="buy">Choisir<small>D\xE9j\xE0 pay\xE9e</small></button>':e.purse<o.cost?`<button class="buy" disabled>${o.cost} or<small>Il manque ${o.cost-e.purse} or</small></button>`:`<button class="buy">Acheter<small>${o.cost} or</small></button>`:`<button class="buy" disabled>${c(i)?"D\xE9j\xE0 \xE0 toi":o.cost+" or"}<small>\xC0 choisir au ch\xE2teau</small></button>`:"";l.innerHTML=`<div class="box"><h2><span>${o.n} <small>Rang ${Kl[o.rk]} \xB7 ${o.role} \xB7 ${o.hp} de vie au niveau 1</small></span>${e?`<span class="gold"><i class="coin"></i> ${e.purse}</span>`:""}<button class="x">Fermer</button></h2><div class="side"><div class="all">`+iu.map((u,m)=>`<span style="color:${wi[m]}">${Kl[m]}</span>`+u.map((y,g)=>`<button data-i="${y}" ${g%5?"":'style="grid-column:2"'} aria-label="${Ct[y].n}" class="${y===i?"on":""}${e&&!c(y)&&e.purse<Ct[y].cost?" far":""}"><img src="${$i[s][y]}" alt=""><b>${d(y)}</b></button>`).join("")).join("")+`</div>${f}</div><div>`+[["Attaque",o.atk,"#ff5340"],["Sort",o.s,"#3f8fff"],["Super",o.u,"#6b5a9a"]].map(([u,m,y],g)=>`<div class="mv"><i style="background:${y}"><svg viewBox="0 0 24 24">${Ea[lu[i][g]]}</svg></i><div><b>${u} : ${m.n}</b><small>${m.d}</small><em>${Ny(m,a,g)}</em></div></div>`).join("")+"</div></div>",l.hidden=!1,l.querySelector(".x").onclick=()=>{l.hidden=!0};for(let u of l.querySelectorAll(".all button"))u.onclick=()=>pr(+u.dataset.i);let h=l.querySelector(".buy:not(:disabled)");h&&(h.onclick=()=>{h.disabled=!0,z.order(4,i)})}tt("info").onclick=i=>{i.target===tt("info")&&(tt("info").hidden=!0)};tt("infoBtn").onclick=()=>pr(0);tt("mePicB").onclick=()=>{let i=z?.view.heroes[z.me];i&&pr(i.cls)};function Uy(){tt("pick").replaceChildren(...iu.flat().map(i=>{let t=document.createElement("button");return t.innerHTML=`<img src="${$i[0][i]}" alt="${Ct[i].n}">`,t.onclick=()=>pr(i),t}))}var Rp=qt(),uu=0,Cp=-99,Ra=0,Ip=!1,Fy=matchMedia("(orientation:portrait)"),qp=()=>z&&!tt("hud").hidden,Oy=()=>qp()||document.hidden?requestAnimationFrame(xu):setTimeout(xu,100);function xu(i=performance.now()){if(Oy(),i-Cp<10)return;Cp=i;let t=qt(),e=Math.min(.1,t-Rp);Rp=t,uu+=e;let n=uu>=.1;if(n&&(uu=0,qp()?(z.view.step===rt.COUNT||z.view.step===rt.INTRO)&&Pe.warm():(Pe.warm(),t-yu>10&&Lp())),ce&&n){if(t-Bp>1&&(pi(),z?.host&&!z.over&&!z.solo))for(let d of gc())d!==Pt&&!z.seats.some(f=>f.pid===d.id)&&Hp(d.id);for(let[d,f]of ke)t-f.seen>8&&(ke.delete(d),Ji())}if(z?.host&&z.over&&!z.solo&&t-z.overT<6&&z.broadcast(t),!z||tt("hud").hidden||(z.tick(e),!z))return;let s=z.view,r=s.heroes[z.me];if(!r)return;Ay();let a=null,o=St.aim||St.hold;if(o&&!(r.dead>0)){let d=Ct[r.cls],f=[d.atk,d.s,d.u][o.slot],h=f.range||f.dist||f.r||2,u=o.x,m=o.y;if(["guard","titan","golem","guardfly","revive","decoy","mirage","giant","stealth","nova","taunt","wall","sum","rage","whirl","drain","dome","judge","rebirth","rewind","parry","blink","reap"].includes(f.k))a={x:r.x,y:r.y,r:f.r||1.6};else{if(!u&&!m){let M=z.auto(h);u=Math.cos(M.a)*M.d/h,m=Math.sin(M.a)*M.d/h}let g=Math.atan2(m,u),_=Math.min(1,Math.hypot(u,m))*h;a=["zone","jump","meteor","barrage","portal","hole"].includes(f.k)?{x:r.x+Math.cos(g)*_,y:r.y+Math.sin(g)*_,r:f.r,a:g,len:_,w:.25}:{a:g,len:h,w:f.k==="melee"?1.6:(f.count||1)>1?2.2:f.k==="hook"?f.w:1}}}Ra+=e;let l=!tt("shop").hidden||!tt("info").hidden||r.dead>0&&s.step===rt.FARM;Fy.matches&&!document.body.classList.contains("up")?Ra=0:(!l||Ra>.03)&&(l&&Pe.pace.calm(.5),Pe.frame(s,z.me,z.seats,Math.min(.1,Ra),a),Ra=0),n&&(Ry(),(Ip=!Ip)&&Cy()),s.step===rt.END&&!z.over&&(zp=z.id,Iy())}(async()=>{try{await document.fonts?.load("20px Lilita")}catch{}try{Pe=new ic(tt("c"),tt("labels")),$i=[0,1].map(t=>Pe.portraits(Ct.length,t))}catch(t){tt("load").textContent="Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.",console.error(t);return}tt("name").value=Pt.name,Uy();let i=location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g,"");i.length===4&&(tt("code").value=i,tt("join").classList.add("big"),tt("homeMsg").textContent="\xC9cris ton pseudo, puis \xAB Rejoindre \xBB."),window.RDD_SOLO&&(tt("create").hidden=tt("joinRow").hidden=!0,tt("solo").className="big"),tt("load").remove(),_c(),xu(),i.length===4&&Ki.get("rddRoom")===i?Eu(i,!1):Wp(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__g={get G(){return z},R:Pe,me:Pt,pad:St,get peers(){return ke}})})();})();
