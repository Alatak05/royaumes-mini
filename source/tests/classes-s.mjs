// Phénix et Maître du Temps : renaissance, plongeon, retour en arrière, arrêt du temps.
import { Sim } from '../src/sim.js'; import { P, CLS } from '../src/data.js';
const mk=(a,b=0)=>{const s=new Sim([0,1,0,1].map((t,i)=>({pid:'b'+i,team:t})));s.heroes.forEach((h,i)=>{h.cls=i?b:a;h.lvl=8;s.refresh(h);h.hp=h.mhp});s.go(P.INTRO);s.go(P.FIGHT);s.bot=()=>{};return s},ok=(c,m,x='')=>console.log(c?'OK   ':'RATE ',m,x);
{const s=mk(13),[h,e]=s.heroes;e.x=h.x+3;e.y=h.y;h.sup=100;h.hp=h.mhp*.5;ok(s.cast(h,2)&&h.phx>0,'Renaissance lancée');h.sup=0;const hp=e.hp;s.hurt(h,99999,e);ok(h.hp>0&&!h.out&&h.d===0,'renaît',(h.hp/h.mhp).toFixed(2));ok(e.hp<hp,'explosion',hp-e.hp);for(let i=0;i<40;i++)s.tick(1/30);s.hurt(h,99999,e);ok(h.out===1,'meurt la 2e fois')}
{const s=mk(13),[h,e]=s.heroes;h.sup=100;s.cast(h,2);for(let i=0;i<330;i++)s.tick(1/30);s.hurt(h,99999,e);ok(h.out===1,'après 10 s, plus de renaissance')}
{const s=mk(13),[h,e]=s.heroes;e.x=h.x+6;e.y=h.y;const hp=e.hp;s.cast(h,1,6/8.5,0);for(let i=0;i<110;i++)s.tick(1/30);ok(Math.abs(h.x-e.x)<2,'plongeon atterrit');ok(hp-e.hp>1200*.9*s.mult(h)*1.5,'impact et brûlure',hp-e.hp)}
{const s=mk(14),[h,e]=s.heroes;const x0=h.x,y0=h.y;for(let i=0;i<30;i++)s.tick(1/30);for(let i=0;i<84;i++){h.x+=.1;s.tick(1/30)}const tp=h.tp;s.hurt(h,2000,e);const hp=h.hp;ok(s.cast(h,1)&&Math.abs(h.x-x0)<1.2&&h.tp!==tp,'retour en arrière',(h.x-x0).toFixed(1));ok(h.hp>hp,'vie rendue',h.hp-hp)}
{const s=mk(14),[h,e]=s.heroes;e.x=h.x+3;e.y=h.y;h.sup=100;s.cast(h,2);ok(e.stun>1.9,'ennemi figé',e.stun);e.stun=0;h.cdA=0;s.attack(h,1,0);for(let i=0;i<12;i++)s.tick(1/30);ok(e.slow>0,'sphère ralentit')}
{const s=mk(13,13),[h,e]=s.heroes;h.phx=e.phx=9;e.x=h.x+1;s.hurt(h,99999,e);ok(1,'deux Phénix, pas de boucle')}
