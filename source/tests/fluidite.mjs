// Mesures ressenties par un invité, avec latence simulée. LAT (ms aller), JIT, LOSS, MODE=relais
import { chromium } from 'playwright-core'; import { spawn } from 'child_process';
const LAT=+process.env.LAT||45,JIT=+process.env.JIT||25,LOSS=+(process.env.LOSS||.02),relay=process.env.MODE==='relais',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const srv=spawn('node',['tests/relay.mjs'],{stdio:'inherit'});const quit=c=>{srv.kill();process.exit(c)};process.on('unhandledRejection',e=>{console.log(String(e).slice(0,600));quit(1)});await sleep(1200);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
const url='http://localhost:8000/?relay=ws://localhost:9001,ws://localhost:9002';
const open=async()=>{const c=await b.newContext({viewport:{width:640,height:300},hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));
 await p.addInitScript(({LAT,JIT,LOSS,relay})=>{if(relay)delete window.RTCPeerConnection;window.__dead=false;
  if(!relay){const s=RTCDataChannel.prototype.send;RTCDataChannel.prototype.send=function(d){if(window.__dead||Math.random()<LOSS)return;setTimeout(()=>{try{s.call(this,d)}catch{}},LAT+Math.random()*JIT)}}
  const w=WebSocket.prototype.send;let last=0;WebSocket.prototype.send=function(d){const t=performance.now(),at=Math.max(last,t+LAT*1.5+Math.random()*JIT*2);last=at;setTimeout(()=>{try{w.call(this,d)}catch{}},at-t)}},{LAT,JIT,LOSS,relay});return p};
const ready=async p=>{await p.waitForSelector('#load',{state:'detached',timeout:60000});await p.evaluate(()=>{__g.R.r.render=()=>{}})};
const ps=[await open(),await open(),await open()];await ps[0].goto(url);await ready(ps[0]);await ps[0].click('#create');const code=await ps[0].textContent('#codeBig');
for(const p of ps.slice(1)){await p.goto(url+'#'+code);await ready(p);await p.click('#join');await p.waitForFunction(()=>/lance la/.test(document.querySelector('#status').textContent),null,{timeout:20000})}
await sleep(800);await ps[0].click('#start');for(const p of ps)await p.waitForFunction(()=>window.__g.G?.view.heroes.length===4,null,{timeout:15000});await sleep(4500);
await ps[0].evaluate(()=>{const S=__g.G.sim;S.step=1;S.left=110;for(const u of [...S.units.values()])if(u.team===2)S.units.delete(u.id);S.wildSpawn=()=>{};S.bot=()=>{};});await sleep(3000);
console.log('liens',await Promise.all(ps.map(p=>p.textContent('#net'))));
// 1. fluidité : l'invité 1 marche en ligne droite, l'invité 2 et l'hôte mesurent son mouvement image par image
const id=await ps[1].evaluate(()=>__g.G.me);await ps[0].evaluate(id=>{const S=__g.G.sim,h=S.heroes[id];S.warp(h,-34,0)},id);await sleep(1000);
const rec=p=>p.evaluate(id=>new Promise(r=>{const o=[];let l;const f=()=>{const h=__g.G.view.heroes[id],t=performance.now();if(l&&t-l[0]>4)o.push(Math.hypot(h.x-l[1],h.y-l[2])/(t-l[0])*1000);l=[t,h.x,h.y];o.length<200?requestAnimationFrame(f):r(o)};f()}),id);
await ps[1].evaluate(()=>{__g.pad.mx=1});await sleep(900);const R=await Promise.all([rec(ps[0]),rec(ps[2])]);await ps[1].evaluate(()=>{__g.pad.mx=0});
const st=o=>{const m=o.reduce((a,b)=>a+b)/o.length,sd=Math.sqrt(o.reduce((a,b)=>a+(b-m)**2,0)/o.length);return `vitesse ${m.toFixed(2)} m/s, à-coups ${(sd/m*100).toFixed(0)} %, images figées ${(o.filter(v=>v<m*.2).length/o.length*100).toFixed(0)} %`};
console.log('vu par hôte   :',st(R[0]));console.log('vu par invité :',st(R[1]));console.log('retard affichage invité',await ps[2].evaluate(()=>(__g.G.view.delay*1000|0)+' ms'));
// 2. délai entre l'appui et l'attaque visible, et taps rapides perdus
const L=[];for(let i=0;i<8;i++){L.push(await ps[1].evaluate(()=>new Promise(r=>{const G=__g.G,m=G.my,h=G.view.heroes[G.me],a=h.an,s=m.shotN||0,t=performance.now();__g.tapA?__g.tapA():__g.pad.fire=true;const f=()=>{if(h.an!==a||(m.shotN||0)!==s||performance.now()-t>1500){__g.pad.fire=false;r(performance.now()-t)}else requestAnimationFrame(f)};requestAnimationFrame(f)})));await sleep(900)}
console.log('appui → coup visible chez l\'invité :',L.map(v=>v|0).join(' '),'ms');
const a0=await ps[0].evaluate(id=>__g.G.sim.heroes[id].an,id);const box=await (await ps[1].$('#bA')).boundingBox();for(let i=0;i<12;i++){await ps[1].dispatchEvent('#bA','pointerdown',{pointerId:1,clientX:box.x+20,clientY:box.y+20}).catch(()=>{});await sleep(35);await ps[1].dispatchEvent('#bA','pointerup',{pointerId:1}).catch(()=>{});await sleep(900)}await sleep(500);
console.log('12 taps courts → coups portés :',await ps[0].evaluate(([id,a])=>(__g.G.sim.heroes[id].an-a+100)%100,[id,a0]));
// 3. lien direct mort sans prévenir
if(!relay){const ep=await ps[0].evaluate(()=>__g.G.ep);await ps[1].evaluate(()=>{__dead=true});await ps[0].evaluate(()=>{__dead=true});await ps[2].evaluate(()=>{});let worst=0;for(let i=0;i<40;i++){worst=Math.max(worst,await ps[1].evaluate(()=>performance.now()/1000-__g.G.view.at));await sleep(200)}
 console.log('lien direct coupé : gel max',worst.toFixed(1),'s ; hôte changé ?',await Promise.all(ps.map(p=>p.evaluate(()=>[__g.G.ep,__g.G.host]))),'avant',ep)}
// 4. l'hôte passe sur une autre appli
const hot=(await Promise.all(ps.map(p=>p.evaluate(()=>__g.G.host)))).indexOf(true),oth=ps.filter((_,i)=>i!==hot);
const e0=await oth[0].evaluate(()=>__g.G.ep);await ps[hot].evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>window.__hid,configurable:true});window.__hid=true;window.__raf=window.requestAnimationFrame;window.requestAnimationFrame=f=>{window.__f=f;return 0};document.dispatchEvent(new Event('visibilitychange'))});
const t0=Date.now();await Promise.any(oth.map(p=>p.waitForFunction(e=>__g.G.ep>e,e0,{timeout:15000,polling:50}))).catch(()=>console.log('personne'));console.log('hôte en arrière-plan : reprise en',((Date.now()-t0)/1000).toFixed(1),'s');await sleep(1500);
await ps[hot].evaluate(()=>{window.__hid=false;window.requestAnimationFrame=window.__raf;document.dispatchEvent(new Event('visibilitychange'));requestAnimationFrame(window.__f)});await sleep(3000);console.log('après son retour',await Promise.all(ps.map(p=>p.evaluate(()=>[__g.G.ep,__g.G.host]))));
console.log('ERREURS',errs);await b.close();quit(0);
