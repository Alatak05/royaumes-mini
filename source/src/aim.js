// Visée automatique, la même sur tous les téléphones : la cible la plus proche (un héros d'abord), là où elle est. Elle n'anticipe pas : courir permet d'éviter les tirs.
import { clearShot } from './map.js';
// L : cibles { x, y, r, hero } ; more : portée en plus pour choisir une cible.
export function autoAim(x, y, L, range, more = 1.2) {
  let b = null, bd = 1e9, gap = 0;
  for (const u of L) { const g = Math.hypot(u.x - x, u.y - y) - u.r, d = g - (u.hero ? 1 : 0); if (g < range + more && d < bd && clearShot(x, y, u.x, u.y)) { bd = d; b = u; gap = g; } }
  return b && { a: Math.atan2(b.y - y, b.x - x), d: Math.min(range, Math.hypot(b.x - x, b.y - y)), u: b.u || b, gap };
}
