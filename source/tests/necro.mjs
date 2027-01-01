// Squelette géant du Nécromancien : permanent, sans soin, bloque la charge du super, sacrifié en réappuyant.
import { Sim } from '../src/sim.js'; import { P, K, CLS } from '../src/data.js';
let ko = 0; const ok = (n, v, x = '') => { if (!v) ko++; console.log(v ? 'OK   ' : 'RATE ', n, x); };
const N = CLS.findIndex(c => c.u.k === 'giant'), s = new Sim([0, 1, 0, 1].map((t, i) => ({ pid: 'b' + i, team: t }))), [h, e] = s.heroes; s.bot = () => {}; s.wildSpawn = () => {}; for (const u of [...s.units.values()]) if (u.team === 2) s.units.delete(u.id);
const run = t => { for (let i = 0; i < t * 30; i++) s.tick(1 / 30); }; s.step = P.FARM; s.left = 119; h.cls = N; h.has |= 1 << N; s.refresh(h); h.hp = h.mhp; h.x = h.y = e.y = 0; e.x = 30; e.hp = e.mhp = 1e6;
h.sup = 100; s.cast(h, 2); const g = s.giant(h); ok('invoqué', g && h.sup === 0, g?.mhp + ' de vie'); s.cast(h, 2); ok('double appui : pas sacrifié', s.giant(h) === g);
g.hp = 4000; run(20); ok('reste en vie, sans se soigner', s.giant(h) === g && g.hp === 4000); s.hurt(e, 500, h); s.hurt(e, 500, g); ok('le super ne se charge pas', h.sup === 0, h.sup);
s.cast(h, 1); run(1); ok('les 3 petits ne le remplacent pas', s.giant(h) === g && [...s.units.values()].filter(u => u.key === 'squel').length === 3);
const V = { t: s.t, lastEv: 0, p: [s.stage, s.step, s.left, -1], g: s.teams.map(t => [t.wins, ...t.up, 0]), heroes: s.heroes.map(h => ({ ...h, fl: 0, purse: h.gold, gold: 0, xp: 0 })), units: new Map([...s.units].filter(([, u]) => u.key).map(([i, u]) => [i, { ...u, kind: K[u.key].i }])) }, r = Sim.restore(s.heroes.map(h => ({ pid: h.pid, team: h.team })), V); ok('changement d\'hôte : toujours là, même vie', r.giant(r.heroes[0])?.hp === g.hp && r.giant(r.heroes[0]).mhp === g.mhp);
s.cast(h, 2); ok('réappui : sacrifié', !s.giant(h) && !s.units.has(g.id)); run(1); ok('le super se recharge', h.sup > 0);
const again = () => { h.sup = 100; s.cast(h, 2); return s.giant(h); };
ok('meurt avec le Nécromancien', again() && (s.hurt(h, 1e7, e), h.dead > 0 && !s.giant(h))); run(6);
ok('disparaît avant le combat, super à 50', again() && (s.left = .01, run(.1), s.step === P.PREP && !s.giant(h)) && (s.left = .01, run(.1), s.left = .01, run(.1), s.step === P.FIGHT && h.sup >= 50));
h.invul = 0; ok('disparaît à la manche suivante', again() && (s.go(P.RESULT), s.left = .01, run(.1), s.step === P.FARM && ![...s.units.values()].some(u => u.key === 'geant')));
again(); s.home(h); s.become(h, 0); ok('changer de classe le retire', !s.giant(h));
process.exit(ko ? 1 : 0);
