// Parties complètes entre bots : durée, retournements, durée des combats, morts.
import { Sim } from '../src/sim.js'; import { P, CLS } from '../src/data.js';
let man=[],nofin=0;const N=+process.argv[2]||40;let len=[],fight=[],early=0,first=0,fn=0,wins=[0,0,0],draw=0,deaths=[],lead=[],bat=0,sweep=0,timeout=0,lv=[],goldEnd=[],cls={},hero=0;
for(let g=0;g<N;g++){const s=new Sim([0,1,0,1].map((t,i)=>({pid:'b'+i,team:t})));let n=0,ps=s.step,ft=0,w=[],fd=[0,0,0,0];
 while(s.step!==P.END&&n++<120000){s.tick(1/30);s.evs=[];if(s.step!==ps){if(ps===P.FIGHT){fight.push(s.t-ft);if(s.left!==undefined&&s.t-ft>89)timeout++;w.push(s.winner);}if(s.step===P.FIGHT)ft=s.t;ps=s.step}
  for(const h of s.heroes)if(!isFinite(h.x+h.y+h.hp))throw 'NaN'}
 len.push(s.t);man.push(s.stage+1);if(s.step!==P.END)nofin++;if(s.t<560)early++;wins[s.winner<0?2:s.winner]++;if(w[0]>=0&&s.winner>=0){fn++;if(w[0]===s.winner)first++}if(w.length===4&&new Set(w).size===1)sweep++;draw+=w.filter(x=>x<0).length;bat+=w.length;s.heroes.forEach(h=>{deaths.push(h.d);lv.push(h.lvl);cls[CLS[h.cls].n]=(cls[CLS[h.cls].n]||0)+1})}
const a=l=>(l.reduce((x,y)=>x+y,0)/l.length).toFixed(1),q=(l,p)=>[...l].sort((x,y)=>x-y)[l.length*p|0]?.toFixed(0);
console.log({N,manches:q(man,0)+' à '+q(man,.99)+', médiane '+q(man,.5),sansFin:nofin,duree:a(len)/60,min:q(len,0)/60,finAvant9m20:early,combatMoy:a(fight),p10:q(fight,.1),p90:q(fight,.9),combatsAuTemps:timeout,nuls:draw,batailles:bat,gagnant1erGagnePartie:first/fn,balayage:sweep,morts:a(deaths),niveau:a(lv),wins,cls});
