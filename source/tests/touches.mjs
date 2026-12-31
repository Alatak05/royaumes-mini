// Précision réelle de l'attaque de base sur un ennemi qui bouge sans arrêt, à portée. node tests/touches.mjs
import { Sim } from '../src/sim.js'; import { P, CLS } from '../src/data.js'; import { ARENA, grid, X0, Y0, T, COLS } from '../src/map.js';
for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) grid[Math.floor((ARENA.y + y - Y0) / T) * COLS + Math.floor((ARENA.x + x - X0) / T)] = 0; // terrain dégagé
const o = [[], []]; for (let c = 0; c < CLS.length; c++) {
  let n = 0, hit = 0; const a = CLS[c].atk, want = a.k === 'melee' ? a.range * .95 + .6 : a.range * .8;
  for (let g = 0; g < 12; g++) {
    const s = new Sim([0, 1, 0, 1].map((team, i) => ({ pid: 'b' + i, team }))); s.stage = 1; s.go(P.INTRO); s.go(P.FIGHT); s.bot = () => {}; const [h, e, x, y] = s.heroes; x.out = y.out = 1; h.cls = c; h.x = ARENA.x; h.y = ARENA.y; s.refresh(h); let dir = 1, th = g, k = 0, an = 0, pend = 0;
    for (let i = 0; i < 900; i++) { s.left = 50; e.hp = e.mhp = 1e6; h.hp = h.mhp; h.sup = 0; e.stun = e.slow = 0; if (i % 24 === 0 && Math.random() < .5) dir *= -1; th += dir * 5.9 / want / 30; e.x = h.x + Math.cos(th) * want; e.y = h.y + Math.sin(th) * want; h.x = ARENA.x; h.y = ARENA.y;
      if (i < 870) s.attack(h, 0, 0); if (h.an !== an) { an = h.an; n++; pend = 1; } s.tick(1 / 30); const d = s.evs.filter(v => v[1] === 'd' && v[2] === e.id).length; s.evs = []; if (d) hit += Math.min(d, 1); }
  }
  o[a.k === 'melee' ? 0 : 1].push(CLS[c].n + ' ' + Math.min(100, Math.round(hit / n * 100)) + ' %');
}
console.log('contact  :', o[0].join(', ')); console.log('distance :', o[1].join(', '));
// Corps à corps vu par un invité : à l'écran, il voit l'ennemi avec 0,16 s de retard. Combien de coups qui touchent à l'écran touchent vraiment ?
const LAG = .16, out = []; for (let c = 0; c < CLS.length; c++) {
  const a = CLS[c].atk; if (a.k !== 'melee') continue; let n = 0, hit = 0;
  for (let g = 0; g < 12; g++) {
    const s = new Sim([0, 1, 0, 1].map((team, i) => ({ pid: 'b' + i, team }))); s.stage = 1; s.go(P.INTRO); s.go(P.FIGHT); s.bot = () => {}; const [h, e, x, y] = s.heroes, H = []; x.out = y.out = 1; h.cls = c; s.refresh(h); let r = a.range, vr = 5, th = g, open = 0;
    for (let i = 0; i < 900; i++) { s.left = 50; e.hp = e.mhp = 1e6; h.hp = h.mhp; h.sup = 0; e.stun = e.slow = 0; if (Math.random() < .06) vr *= -1; r += vr / 30; if (r < 1.2) vr = 5; if (r > a.range + 1.6) vr = -5; th += 3 / r / 30; h.x = ARENA.x; h.y = ARENA.y; e.x = h.x + Math.cos(th) * r; e.y = h.y + Math.sin(th) * r;
      H.push([e.x, e.y]); const v = H[Math.max(0, H.length - 1 - Math.round(LAG * 30))]; h.lag = LAG; const dx = v[0] - h.x, dy = v[1] - h.y; let shown = 0;
      if (h.cdA <= 0 && Math.hypot(dx, dy) < a.range + e.r) { s.attack(h, dx, dy); shown = 1; n++; open = 5; }
      s.tick(1 / 30); const d = s.evs.some(v => v[1] === 'd' && v[2] === e.id); s.evs = []; if (d && open > 0) { hit++; open = 0; } open--; }
  }
  out.push(CLS[c].n + ' ' + Math.round(hit / n * 100) + ' %');
}
console.log('contact, invité :', out.join(', '));
