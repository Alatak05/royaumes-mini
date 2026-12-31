// Visée automatique, la même sur tous les téléphones : la cible la plus proche (un héros d'abord), en visant là où elle sera.
import { clearShot, cellAt, solid } from './map.js';
const VMAX = 7; // une roulade ne doit pas envoyer le tir trop loin
// L : cibles { x, y, r, vx, vy, hero } ; o.v : vitesse du tir ; o.wait : délai avant l'impact ; o.more : portée en plus pour choisir une cible.
export function autoAim(x, y, L, range, o = {}) {
  let b = null, bd = 1e9, gap = 0;
  for (const u of L) { const g = Math.hypot(u.x - x, u.y - y) - u.r, d = g - (u.hero ? 1 : 0); if (g < range + (o.more ?? 1.2) && d < bd && clearShot(x, y, u.x, u.y)) { bd = d; b = u; gap = g; } }
  if (!b) return null;
  const s = Math.hypot(b.vx || 0, b.vy || 0), k = s > VMAX ? VMAX / s : 1; let px = b.x, py = b.y;
  for (let i = 0; i < 3; i++) { const t = Math.min(.8, (o.v ? Math.max(0, Math.hypot(px - x, py - y) - .6) / o.v : 0) + (o.wait || 0)); px = b.x + (b.vx || 0) * k * t; py = b.y + (b.vy || 0) * k * t; }
  if (solid(cellAt(px, py)) || !clearShot(x, y, px, py)) { px = b.x; py = b.y; } // elle ne traversera pas un mur
  return { a: Math.atan2(py - y, px - x), d: Math.min(range, Math.hypot(px - x, py - y)), u: b.u || b, gap };
}
export const timing = s => s.k === 'shot' ? { v: s.v, more: .8 } : s.k === 'dash' ? { v: 22 } : s.k === 'jump' ? { wait: .5 } : s.k === 'meteor' || s.k === 'barrage' ? { wait: (s.wait || 0) * .6 } : {};
