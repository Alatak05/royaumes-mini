// Duels 2 contre 2 entre classes d'un même rang : node tests/duels.mjs RANG(0-3) NOMBRE
import { Sim } from '../src/sim.js'; import { P, CLS } from '../src/data.js';
const [rk,N]=[+process.argv[2],+process.argv[3]],L=CLS.map((c,i)=>i).filter(i=>CLS[i].rk===rk);const W={};
for(const a of L)for(const b of L)if(a<b){let w=0;for(let g=0;g<N;g++){const sw=g%2,s=new Sim([0,1,0,1].map((t,i)=>({pid:'b'+i,team:t})));s.heroes.forEach(h=>{h.cls=(h.team^sw)?b:a;h.lvl=8;s.refresh(h);h.hp=h.mhp});s.go(P.INTRO);let n=0;while(s.step!==P.RESULT&&n++<3200)s.tick(1/30);w+=s.winner<0?.5:(s.winner^sw)?0:1}console.log(CLS[a].n,'bat',CLS[b].n,Math.round(w/N*100)+'%')}
