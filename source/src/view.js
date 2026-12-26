// Ce que l'écran affiche : les états reçus de l'hôte, lissés entre deux envois.
import { KN } from './data.js';
export class View {
  constructor() { this.heroes = []; this.units = new Map(); this.p = [0, 0, 0, -1]; this.g = [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]; this.ems = []; this.zones = []; this.t = -1; this.lastEv = 0; this.off = null; this.delay = .12; this.events = []; this.at = 0; }
  get stage() { return this.p[0]; } get step() { return this.p[1]; }
  apply(s, now) {
    if (s.t <= this.t) return false;
    const gap = s.t - this.t; this.t = s.t; this.at = now;
    const o = s.t - now; this.off = this.off === null || Math.abs(o - this.off) > 1 ? o : o > this.off ? this.off + (o - this.off) * .3 : this.off + (o - this.off) * .03;
    this.p = s.p; this.left = s.p[2]; this.g = s.g; this.ems = s.e; this.zones = s.z;
    s.h.forEach((a, i) => {
      const h = this.heroes[i] ||= { id: i, q: [] }, [cls, lvl, xp, hp, mhp, x, y, ang, an, cdS, sup, fl, dead, tp, k, d, dmgOut, gold] = a;
      if (h.tp !== undefined && h.tp !== tp) h.q = [];
      Object.assign(h, { cls, lvl, xp, hp, mhp, an, cdS: cdS / 10, sup, fl, dead: dead / 10, tp, k, d, dmgOut, gold, tx: x / 50, ty: y / 50 }); this.sample(h, s.t, x / 50, y / 50, ang / 50, gap);
    });
    for (const id of s.x) this.units.delete(id);
    const seen = s.F ? new Set() : null;
    for (const a of s.u) {
      const [id, kind, team, x, y, hp, mhp, ang, an, fl, own] = a; seen?.add(id); let u = this.units.get(id); if (!u) this.units.set(id, u = { id, q: [], born: now }); 
      Object.assign(u, { kind, key: KN[kind], team, hp, mhp, an, fl, own }); this.sample(u, s.t, x / 20, y / 20, ang / 20, gap);
    }
    if (seen) for (const id of this.units.keys()) if (!seen.has(id)) this.units.delete(id);
    for (const e of s.v) if (e[0] > this.lastEv) { this.lastEv = e[0]; this.events.push(e); }
    return true;
  }
  sample(u, t, x, y, a, gap) {
    const q = u.q, l = q[q.length - 1]; if (l && Math.hypot(l.x - x, l.y - y) > 6) q.length = 0; else if (l && t - l.t > gap * 1.6) q.push({ t: t - gap, x: l.x, y: l.y, a: l.a });
    q.push({ t, x, y, a }); while (q.length > 8) q.shift(); if (u.x === undefined) { u.x = x; u.y = y; u.ang = a; }
  }
  update(now) {
    const t = now + (this.off || 0) - this.delay;
    const lerp = u => {
      const q = u.q; if (!q.length) return; let i = q.length - 1; while (i > 0 && q[i].t > t) i--; const a = q[i], b = q[i + 1] || a, f = b === a ? 0 : Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)));
      u.x = a.x + (b.x - a.x) * f; u.y = a.y + (b.y - a.y) * f; let d = b.a - a.a; d = Math.atan2(Math.sin(d), Math.cos(d)); u.ang = a.a + d * f;
    };
    for (const h of this.heroes) lerp(h); for (const u of this.units.values()) lerp(u);
    if (this.step !== 7) this.left = Math.max(0, this.p[2] - (now - this.at));
  }
}
