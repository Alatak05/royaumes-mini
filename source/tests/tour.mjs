// La tour du château : chaque tir doit toucher, même une cible qui court, roule, se cache ou passe derrière un mur.
import { Sim } from '../src/sim.js'; import { P, K, CLS } from '../src/data.js'; import { HEART_X, collide } from '../src/map.js';
let ko = 0; const ok = (n, v, x = '') => { if (!v) ko++; console.log(v ? 'OK   ' : 'RATE ', n, x); };
for (const mode of ['court', 'roule sans arrêt', 'invisible', 'squelette', 'cheval']) {
  const s = new Sim([0, 1, 0, 1].map((t, i) => ({ pid: 'b' + i, team: t }))); s.step = P.FARM; s.left = 119; s.bot = () => {}; s.wildSpawn = () => {}; for (const u of [...s.units.values()]) if (u.team === 2) s.units.delete(u.id); for (const h of s.heroes) if (h.id) { h.x = 0; h.y = h.id * 2; }
  const T = s.hearts[1]; let h = s.heroes[0]; if (mode === 'squelette') h = s.mk('squel', 0, HEART_X - 5, 0, { own: 0 }); if (mode === 'cheval') h = s.mk('cheval', 0, HEART_X - 7, 0); h.life = 0; h.mhp = h.hp = 1e7; if (h.key) { s.heroes[0].x = 0; const f = s.unit.bind(s); s.unit = (u, dt) => { if (u !== h) f(u, dt); }; }
  let shots = 0, hits = 0, t0 = 0, first = 0, last = 0; const L = []; for (let n = 0; n < 30 * 20; n++) {
    const a = n / 14, r = 8 + Math.sin(n / 23) * 1.2; h.x = HEART_X + Math.cos(a) * -Math.abs(r); h.y = Math.sin(a) * r; if (h.x > HEART_X + 5) h.x = HEART_X + 5; if (mode === 'court') collide(h, .5); if (mode === 'roule sans arrêt') h.roll = n % 20 < 9 ? .3 : 0; if (mode === 'invisible') h.hid = 5; h.dead = 0;
    s.tick(1 / 30); for (const e of s.evs) { if (e[1] === 's' && e[8] === K.coeur.look) { shots++; last = s.t; first ||= s.t; } if (e[1] === 'd' && e[2] === h.id) hits++; } s.evs = [];
  }
  const fly = s.shots.length; ok(mode, shots > 25 && hits + fly >= shots, `${shots} tirs, ${hits} touchés, ${fly} en vol, ${((shots - 1) / (last - first)).toFixed(2)} tirs/s`);
}
{ const s = new Sim([0, 1, 0, 1].map((t, i) => ({ pid: 'b' + i, team: t }))); s.step = P.FARM; s.left = 119; s.bot = () => {}; const h = s.heroes[0]; h.cls = 3; h.x = h.y = 0; for (const u of [...s.units.values()]) if (u.team === 2) s.units.delete(u.id); s.wildSpawn = () => {}; s.cast(h, 1, 1, 0); let t = 0; const n = () => [...s.units.values()].filter(u => u.key === 'squel').length, a = n(); while (n() && t < 20) { s.tick(1 / 30); t += 1 / 30; } ok('squelettes', a === 3 && Math.abs(t - 5) < .1, `${a} squelettes, ${t.toFixed(2)} s`); }
process.exit(ko ? 1 : 0);
