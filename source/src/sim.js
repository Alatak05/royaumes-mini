// La partie : tout est décidé ici, sur un seul téléphone (l'hôte). Aucun affichage, donc testable sous Node.
import { cellAt, solid, inBush, biomeOf, collide, steer, clearShot, ARENA, HEART_X, X0, Y0, T, COLS, MAP_ROWS, grid, wallAt, wallPush, wallCross } from './map.js';
import { autoAim } from './aim.js';
import { CLS, K, KN, stageOf, priceOf, P, TIME, SHOP, LV_MAX, LV_UP, UP_BONUS, xpNeed, XP, GOLD, XP_HERO, ROLL, BOSS, ARENA_DMG, rankOf } from './data.js';

const R = Math.random, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const pick = a => a[R() * a.length | 0];
const dirv = { x: 0, y: 0 };
const base = t => ({ x: t ? HEART_X - 5 : 5 - HEART_X, y: 0 });
const FREE = [[], []];
for (let r = 1; r < MAP_ROWS; r++) for (let c = 6; c < COLS - 6; c++) {
  const x = X0 + c * T + 1, y = Y0 + r * T + 1, b = biomeOf(y); if (b < 0 || grid[r * COLS + c]) continue;
  FREE[b].push({ x, y });
}
const isHero = u => u.cls !== undefined, real = u => isHero(u) || u.key === 'double'; // un double trompe aussi les sorts qui visent les héros d'abord

export class Sim {
  constructor(seats) {
    this.t = 0; this.units = new Map(); this.next = 10; this.evs = []; this.evId = 1; this.shots = []; this.zones = []; this.later = [];
    this.stage = 0; this.step = P.COUNT; this.left = TIME.COUNT; this.winner = -1; this.spawnT = 0; this.bossCame = false;
    this.teams = [0, 1].map(() => ({ up: [0, 0, 0, 0], wins: 0, boss: 0 })); this.gone = [];
    const n = [0, 0];
    this.heroes = seats.map((s, i) => {
      const slot = n[s.team]++;
      const h = { id: i, pid: s.pid, team: s.team, slot, cls: 0, has: 1, lvl: 1, xp: 0, x: base(s.team).x, y: slot ? 2 : -2, ang: s.team ? Math.PI : 0, an: 0, sup: 0, cdA: 0, cdS: 0, cdR: 0, roll: 0, stun: 0, slow: 0, frog: 0, guard: 0, titan: 0, invul: 0, hid: 0, dead: 0, out: 0, tp: 1, k: 0, d: 0, dmgOut: 0, gold: 0, goldOut: 0, hurt: -9, seen: -9, inp: null, casts: new Set(), br: { t: R(), goal: null, str: 1 }, mx: 0, my: 0, r: .6 };
      h.mhp = h.hp = this.hpMax(h); h.r = CLS[h.cls].r; this.units.set(i, h); return h;
    });
    this.hearts = [0, 1].map(t => { const u = this.mk('coeur', t, t ? HEART_X : -HEART_X, 0, { id: 4 + t }); return u; });
    for (const b of [0, 1]) for (let r = 0; r < 4; r++) for (let i = 0; i < stageOf(0).q[r]; i++) this.spawnWild(b, r);
  }
  // ---------- créations ----------
  mk(key, team, x, y, o = {}) {
    const k = K[key], u = { id: o.id ?? this.next++, key, team, x, y, r: k.r, ang: team === 1 ? Math.PI : 0, an: 0, mhp: Math.round(k.hp * (o.mh || 1)), mul: o.md || 1, cd: R(), sp: 3 + R() * 3, stun: 0, slow: 0, frog: 0, wind: 0, think: R() * .3, tgt: null, hx: x, hy: y, own: o.own ?? -1, life: k.life || 0, wx: x, wy: y, hurt: -9, mx: 0, my: 0, side: x < 0 ? -1 : 1 };
    u.hp = u.mhp; this.units.set(u.id, u); return u;
  }
  spawnWild(b, r) {
    const opts = KN.filter(k => K[k].b === b && K[k].rk === r && !K[k].extra), key = pick(opts); let left = 0, right = 0;
    for (const u of this.units.values()) if (u.key && K[u.key].b === b && K[u.key].rk === r) u.side < 0 ? left++ : right++;
    const side = left === right ? (R() < .5 ? -1 : 1) : left < right ? -1 : 1;
    for (let i = 0; i < 40; i++) {
      const c = pick(FREE[b]), deep = Math.abs(c.y); if (r < 3 && c.x * side < 0) continue;
      if (r === 0 ? deep > 28 : r === 3 ? Math.abs(c.x) > 14 || deep < 20 : deep < 15 + r * 3) continue;
      if (this.heroes.some(h => !h.dead && dist(h, c) < 10)) continue;
      return this.mk(key, 2, c.x, c.y);
    }
  }
  ev(...a) { this.evs.push([this.evId++, ...a]); }
  say(...a) { this.ev('m', ...a); }
  hpMax(h) { return Math.round(CLS[h.cls].hp * (1 + LV_UP * (h.lvl - 1)) * (1 + UP_BONUS * (this.teams?.[h.team].up[1] || 0))); }
  mult(h) { return (1 + LV_UP * (h.lvl - 1)) * (1 + UP_BONUS * this.teams[h.team].up[0]) * (h.titan > 0 || h.stone > 0 ? 1.5 : 1) * (h.rage > 0 ? 1.3 : 1) * (1 + (CLS[h.cls].atk.soul || 0) * (h.souls || 0)); }
  soul(h, n) { if (h && CLS[h.cls].atk.soul) h.souls = Math.min(10, (h.souls || 0) + n); }
  refresh(h) { const f = h.hp / h.mhp; h.mhp = this.hpMax(h); h.hp = Math.round(h.mhp * f); h.r = CLS[h.cls].r; }
  get frozen() { return this.step >= P.INTRO && this.step <= P.RESULT; }
  get playing() { return this.step === P.FARM || this.step === P.FIGHT; }
  // Qui peut être touché en ce moment ?
  hittable(u) { if (u.hp <= 0) return false; if (isHero(u)) return !u.dead && !u.out && u.invul <= 0 && !(u.roll > 0); return !this.frozen || u.own >= 0; }
  foe(a, b) { return a.team !== b.team && this.hittable(b); }
  hidden(u, from) { return isHero(u) && (u.hid > 0 || inBush(u.x, u.y)) && dist(u, from) > (u.hid > 0 ? 1.8 : 4) && this.t - (u.lastFire || -9) > 1; }

  // ---------- dégâts ----------
  hurt(u, n, src) {
    if (!this.hittable(u) || n <= 0) return 0;
    if (u.parry > 0) { // Parade : rien ne passe, et le coup repart vers celui qui l'a donné.
      if (src && src !== u && !(src.parry > 0)) { this.ev('l', +u.x.toFixed(1), +u.y.toFixed(1), +src.x.toFixed(1), +src.y.toFixed(1)); this.hurt(src, n * CLS[u.cls].s.refl, u); } return 0;
    }
    if (src?.key === 'coeur' && (isHero(u) || u.own >= 0) && !K[u.key]?.army) n *= K.coeur.vsHero; // château : bien plus fort contre les joueurs et leurs invocations que contre l'armée
    if (u.guard > 0) n *= .5; if (u.stone > 0) n *= .7;
    if (this.step === P.FIGHT) n *= ARENA_DMG; // héros et invocations
    if (src && this.teams[src.team]?.boss > 0) n *= 1 + BOSS.bonus; // héros, invocations et armée
    if (u.key === 'coeur') { const h = src && src.own < 0 && !isHero(src); n *= h ? 1 : .55; }
    if (u.shield > 0) { const a = Math.min(u.shield, n); u.shield -= a; n -= a; if (n < 1) { u.hurt = this.t; if (isHero(u) && src) { const o = isHero(src) ? src : this.heroes[src.own]; if (o) this.defend(u, o); } return 0; } } // bouclier de l'Ange Gardien
    n = Math.max(1, Math.round(n)); const real = Math.min(n, u.hp); u.hp -= n; u.hurt = this.t;
    const h = src ? isHero(src) ? src : src.own >= 0 ? this.heroes[src.own] : null : null;
    if (h && u.team === 2) (u.by ||= {})[h.id] = this.t;
    if (h) { h.dmgOut += real; if (!K[u.key]?.army && u.key !== 'coeur' && !this.giant(h)) h.sup = Math.min(100, h.sup + n / (CLS[h.cls].atk.dmg * this.mult(h)) * (isHero(src) ? 5 : 1.6)); // ni l'armée ni la base ne chargent le super
      if (u.team === 2 && (!u.tgt || R() < .15)) u.tgt = src; }
    if (h && isHero(u)) this.defend(u, h);
    this.ev('d', u.id, n, h ? h.id : -1);
    if (u.hp <= 0) if (u.phx > 0) this.rebirth(u); else this.die(u, src, h);
    return real;
  }
  // Phénix : au lieu de mourir, il revient dans une explosion de feu.
  rebirth(h) {
    const s = CLS[h.cls].u; h.phx = 0; h.hp = Math.round(h.mhp * s.back); h.invul = 1; h.stun = h.slow = h.pois = 0; this.ev('h', h.id, h.hp); this.ev('a', 4, +h.x.toFixed(1), +h.y.toFixed(1), s.r); this.area(h, h.x, h.y, s.r, s.dmg * this.mult(h));
  }
  // raw : soin déjà proportionnel aux dégâts, donc pas réduit une seconde fois dans l'arène.
  heal(u, n, raw) { if (u.hp <= 0 || u.dead || K[u.key]?.keep) return; if (this.step === P.FIGHT && isHero(u) && !raw) n *= ARENA_DMG; n = Math.min(Math.round(n), u.mhp - u.hp); if (n > 0) { u.hp += n; this.ev('h', u.id, n); } }
  area(src, x, y, r, dmg, o = {}) { for (const u of [...this.units.values()]) if (this.foe(src, u) && this.near(src, u, x, y, r + u.r * .85)) { this.hurt(u, dmg, src); if (o.stun) this.stun(u, o.stun, o.frog); if (o.slow) u.slow = Math.max(u.slow || 0, o.slow); } }
  stun(u, t, frog) { if (u.key === 'coeur' || u.key === 'cheval' || u.firm > 0 || u.titan > 0 || u.stone > 0 || u.parry > 0 || u.blade > 0) return; if (u.key && K[u.key].rk === 3) t *= .4; u.stun = Math.max(u.stun, t); u.wind = 0; u.act = null; if (frog) u.frog = t; }
  die(u, src, h) {
    u.hp = 0; this.ev('k', u.id, isHero(u) ? 200 + u.cls : K[u.key].i, +u.x.toFixed(1), +u.y.toFixed(1), h ? h.id : -1);
    if (isHero(u)) {
      u.d++; u.souls = 0; this.soul(h, 3); for (const p of [...this.units.values()]) if (p.own === u.id) K[p.key].keep ? this.die(p) : this.drop(p);
      if (h) { h.k++; this.gain(h, XP_HERO); }
      if (this.step === P.FIGHT) u.out = 1; else u.dead = stageOf(this.stage).respawn;
      return;
    }
    this.drop(u);
    if (u.key === 'boss') { // Le dernier coup décide de l'équipe qui gagne le bonus.
      if (!h) return; this.teams[h.team].boss = BOSS.time; this.say('bossDead', h.team); return;
    }
    if (u.key === 'coeur') { this.winner = 1 - u.team; return this.go(P.END); }
    const k = K[u.key];
    if (k.split) for (const s of [-1, 1]) { const g = this.mk(k.split, 2, u.x + s, u.y); g.tgt = u.tgt; }
    if (h && u.team === 2) {
      this.soul(h, 1);
      if (!k.extra || k.rk) { // L'or va à celui qui tue ; il est partagé en deux si le coéquipier a frappé le monstre dans les 6 dernières secondes.
        const who = this.heroes.filter(a => a === h || (a.team === h.team && this.t - (u.by?.[a.id] ?? -9) < 6)), n = Math.round(GOLD[k.rk] / who.length); for (const a of who) { a.gold += n; a.goldOut += n; this.ev('g', +u.x.toFixed(1), +u.y.toFixed(1), n, a.id); }
      }
      const xp = k.extra ? 6 : XP[k.rk]; this.gain(h, xp);
      for (const a of this.heroes) if (a !== h && a.team === h.team && !a.dead && dist(a, u) < 14) this.gain(a, xp * .8);
    } else if (h && K[u.key].army) this.gain(h, u.key === 'cheval' ? 150 : 30);
  }
  // Squelette géant du Nécromancien, s'il est en vie.
  giant(h) { const u = h.big; return u && u.hp > 0 && this.units.get(u.id) === u ? u : null; }
  drop(u) { this.units.delete(u.id); this.gone.push([u.id, this.t]); }
  gain(h, n) {
    if (h.lvl >= LV_MAX) return; h.xp += n;
    while (h.lvl < LV_MAX && h.xp >= xpNeed(h.lvl)) { h.xp -= xpNeed(h.lvl); h.lvl++; this.refresh(h); if (!h.dead) h.hp = Math.min(h.mhp, h.hp + h.mhp * .25 | 0); this.ev('u', h.id, h.lvl); }
    if (h.lvl >= LV_MAX) h.xp = 0;
  }
  // ---------- étapes ----------
  go(step) {
    this.step = step; this.left = TIME[KEYS[step]] || 0; this.shots = []; this.later = [];
    const clean = () => { for (const u of [...this.units.values()]) if (u.own >= 0) this.drop(u); this.zones = []; };
    if (step === P.FARM) clean(); // aucune invocation ne passe d'une manche à l'autre
    if (step === P.FARM) this.say('farm', this.stage);
    if (step === P.PREP) { clean(); for (const u of [...this.units.values()]) if (u.key && K[u.key].army && u.team < 2 && u.key !== 'coeur') this.drop(u); for (const h of this.heroes) this.home(h); this.say('prep', this.stage); }
    if (step === P.INTRO) { clean(); for (const h of this.heroes) { h.dead = h.out = 0; this.cure(h); h.hp = h.mhp; this.warp(h, ARENA.x + (h.team ? 12 : -12), ARENA.y + (h.slot ? 3 : -3)); h.ang = h.team ? Math.PI : 0; } this.winner = -1; this.say('battle', this.stage); }
    if (step === P.INTRO || step === P.FIGHT) for (const h of this.heroes) { h.cdS = h.cdA = h.cdR = 0; h.sup = 50; } // combat à égalité : sort et roulade prêts, super à moitié chargé
    if (step === P.FIGHT) this.say('fight');
    if (step === P.RESULT) { if (this.winner >= 0) this.teams[this.winner].wins++; this.say('won', this.winner); }
    if (step === P.END) this.say('end', this.winner);
  }
  // Rien ne suit un héros d'une phase à l'autre : ni poison, ni étourdissement, ni bonus de sort.
  cure(h) { h.stun = h.slow = h.frog = h.pois = h.hid = h.phx = h.guard = h.firm = h.titan = h.rage = h.whirl = h.parry = h.blade = h.stone = h.shield = 0; h.pend = null; }
  home(h) { h.dead = h.out = 0; this.cure(h); h.hp = h.mhp; const b = base(h.team); this.warp(h, b.x, h.slot ? 2.5 : -2.5); }
  warp(h, x, y) { h.x = x; h.y = y; h.tp = (h.tp + 1) % 1000; h.dash = h.sw = null; h.past = []; if (h.hist) h.hist.length = 0; h.br.goal = null; if (h.inp) h.inp.fire = 0; }
  army(team, mul, n = 4, life = 1) { // life : vie du cheval en plus, selon le prix payé
    const s = team ? 1 : -1; this.mk('cheval', team, s * 36, 0, { mh: mul * life, md: mul });
    for (let i = 0; i < n; i++) this.mk('soldat', team, s * (34 - (i >> 1) * 1.6), i % 2 ? 2.2 : -2.2, { mh: mul, md: mul });
    this.say('horse', team);
  }
  phases(dt) {
    if (this.step === P.END) return; this.left -= dt;
    if (this.step === P.COUNT && this.left <= 0) this.go(P.FARM);
    else if (this.step === P.FARM && this.left <= 0) this.go(P.PREP);
    else if (this.step === P.PREP && (this.left <= 0)) this.go(P.INTRO);
    else if (this.step === P.INTRO && this.left <= 0) this.go(P.FIGHT);
    else if (this.step === P.FIGHT) {
      const al = [0, 0], hp = [0, 0]; for (const h of this.heroes) if (!h.out) { al[h.team]++; hp[h.team] += h.hp / h.mhp; }
      if (!al[0] || !al[1] || this.left <= 0) { this.winner = !al[0] && !al[1] ? -1 : !al[0] ? 1 : !al[1] ? 0 : Math.abs(hp[0] - hp[1]) < .02 ? -1 : hp[0] > hp[1] ? 0 : 1; this.go(P.RESULT); }
    } else if (this.step === P.RESULT && this.left <= 0) {
      const w = this.winner, mul = stageOf(this.stage).horse; this.winner = -1; for (const h of this.heroes) this.home(h);
      this.stage++; this.go(P.FARM);
      if (w >= 0) this.army(w, mul);
    }
  }
  wildSpawn(dt) {
    if (!this.bossCame && this.step === P.FARM && this.stage >= BOSS.stage && this.left < TIME.FARM - BOSS.after) { this.bossCame = true; this.mk('boss', 2, 0, 0); this.say('boss'); }
    if (this.step !== P.FARM || (this.spawnT -= dt) > 0) return; this.spawnT = 1.1; const n = [[0, 0, 0, 0], [0, 0, 0, 0]];
    for (const u of this.units.values()) if (u.team === 2 && u.key && !K[u.key].extra) n[K[u.key].b][K[u.key].rk]++;
    for (const b of [0, 1]) { let best = -1, gap = 0; stageOf(this.stage).q.forEach((q, r) => { if (q && 1 - n[b][r] / q > gap) { gap = 1 - n[b][r] / q; best = r; } }); if (best >= 0) this.spawnWild(b, best); }
  }
  // ---------- achats et objets ----------
  atHome(h) { return this.step === P.PREP || (this.step !== P.END && !this.frozen && !h.dead && Math.abs(h.x - (h.team ? 1 : -1) * HEART_X) < 10 && Math.abs(h.y) < 8); }
  buy(h, i) {
    const t = this.teams[h.team], c = priceOf(i, t.up[i]); if (!c || h.gold < c || !this.atHome(h) || (i === 3 && this.step !== P.FARM)) return false;
    h.gold -= c; t.up[i]++; this.ev('b', h.id, i, t.up[i]);
    if (i === 1) for (const a of this.heroes) if (a.team === h.team) this.refresh(a);
    if (i === 2) { const H = this.hearts[h.team]; H.mhp = Math.round(K.coeur.hp * (1 + .15 * t.up[2])); H.hp = Math.min(H.mhp, H.hp + H.mhp * .35 | 0); }
    if (i === 3) this.army(h.team, stageOf(this.stage).horse * .8, 2, c / SHOP[3].cost[0]);
    return true;
  }
  // Une classe payée reste à toi : tu peux y revenir gratuitement au château.
  become(h, i) {
    const c = CLS[i], paid = !(h.has >> i & 1); if (!c || i === h.cls || !this.atHome(h) || (paid && h.gold < c.cost)) return false;
    if (paid) { h.gold -= c.cost; h.has |= 1 << i; } h.cls = i; h.whirl = h.rage = h.titan = h.hid = h.phx = h.parry = h.blade = h.souls = h.stone = h.shield = 0; for (const u of [...this.units.values()]) if (u.own === h.id && u.key) this.drop(u);
    this.refresh(h); this.ev('c', h.id, i, paid ? 1 : 0); return true;
  }
  // ---------- attaques des héros ----------
  aim(h, range, ax, ay) {
    if (ax || ay) return { a: Math.atan2(ay, ax), d: Math.min(1, Math.hypot(ax, ay)) * range };
    const L = []; for (const u of this.units.values()) if (this.foe(h, u) && !this.hidden(u, h)) L.push({ u, x: u.x, y: u.y, r: u.r, hero: real(u) });
    return autoAim(h.x, h.y, L, range) || { a: h.ang, d: range * .7 };
  }
  // ---------- toucher ce que l'on voit ----------
  // Un invité voit ses ennemis avec un petit retard : son coup compte s'il touche l'ennemi là où il est, ou là où il le voyait.
  track(u) { const H = u.hist ||= []; if (H.length > 9) H.push(H.shift()); else H.push([0, 0, 0]); const e = H[H.length - 1]; e[0] = this.t; e[1] = u.x; e[2] = u.y; }
  seenAt(u, src) { const lag = src?.lag || 0, H = u.hist; if (lag < .03 || !H?.length) return u; let e = H[0]; for (const q of H) if (q[0] <= this.t - lag) e = q; return { x: e[1], y: e[2] }; }
  near(src, u, x, y, r) { if (Math.hypot(u.x - x, u.y - y) < r) return true; const p = this.seenAt(u, src); return p !== u && Math.hypot(p.x - x, p.y - y) < r; }
  // Mur de roche adverse entre deux points ?
  walled(team, x, y, tx, ty) { return this.zones.some(z => z.wall && z.src.team !== team && wallCross(z, x, y, tx, ty)); }
  block() { for (const z of this.zones) if (z.wall) for (const u of this.units.values()) if (u.team !== z.src.team && u.key !== 'coeur' && !u.dead && !u.out && !(u.blade > 0) && !u.dash?.jump && wallPush(z, u, Math.min(u.r, .8))) collide(u, .5); }
  // Un coup évité par une roulade le dit à l'écran, pour ne pas passer pour un raté du jeu.
  dodged(src, u) { if (isHero(u) && isHero(src) && u.team !== src.team && u.roll > 0 && !u.dead && !u.out && this.t - (u.dodgeT ?? -9) > .5) { u.dodgeT = this.t; this.ev('e', u.id); } }
  // Un coup au contact reste dangereux un court instant : l'ennemi qui entre dedans est touché.
  blow(h) {
    const w = h.sw; if (!w) return; if (this.t > w.t || h.stun > 0) { h.sw = null; return; }
    for (const u of [...this.units.values()]) {
      if (u.team === h.team || w.hit.has(u.id)) continue; const pad = isHero(u) ? .25 : 0;
      const ok = [u, this.seenAt(u, h)].some(p => { const d = dist(h, p); return d < w.rg + u.r + pad && (d < u.r + .8 || Math.abs(wrap(Math.atan2(p.y - h.y, p.x - h.x) - w.a)) < w.arc + Math.asin(Math.min(1, u.r / d))); });
      if (!ok || this.walled(h.team, h.x, h.y, u.x, u.y)) continue; if (!this.foe(h, u)) { this.dodged(h, u); continue; } w.hit.add(u.id); const n = this.hurt(u, w.dmg, h); if (w.steal) this.heal(h, n * w.steal, 1);
    }
  }
  attack(h, ax, ay) {
    if (h.cdA > 0 || h.stun > 0 || h.dash || h.whirl > 0 || h.blade > 0) return; const a = CLS[h.cls].atk, m = this.aim(h, a.range, ax, ay); let mul = this.mult(h);
    h.cdA = a.cd * (h.rage > 0 ? .75 : 1); h.ang = m.a; h.an = (h.an + 1) % 100; h.lastFire = this.t; h.fireAng = m.a;
    if (h.hid > 0) { mul *= CLS[h.cls].u.mul || 1; h.hid = 0; }
    if (a.k === 'melee') {
      if (a.fire) this.ev('f', +h.x.toFixed(1), +h.y.toFixed(1), +m.a.toFixed(2), a.range, h.id); else this.ev('v', h.id, a.range * (h.titan > 0 || h.stone > 0 ? 1.25 : 1));
      const rg = a.range * (h.titan > 0 || h.stone > 0 ? 1.25 : 1);
      h.sw = { t: this.t + .12, a: m.a, rg, arc: a.arc, dmg: a.dmg * mul, steal: a.steal, hit: new Set() }; this.blow(h);
      if (a.combo) { h.combo = this.t - (h.comboT ?? -9) < a.cd + .6 ? h.combo + 1 : 1; h.comboT = this.t; if (h.combo >= 3) { h.combo = 0; this.shoot(h, a.combo, m.a, a.combo.dmg * mul); } }
    } else this.shoot(h, a, m.a, a.dmg * mul);
  }
  shoot(src, s, a, dmg, home = null) {
    const n = s.count || 1;
    for (let i = 0; i < n; i++) {
      const b = a + (i - (n - 1) / 2) * (s.fan || 0), sh = { id: this.next++, x: src.x + Math.cos(b) * src.r, y: src.y + Math.sin(b) * src.r, dx: Math.cos(b), dy: Math.sin(b), v: s.v, left: s.range + (isHero(src) || s.boom ? 0 : 2), dmg, splash: s.splash || 0, src, team: src.team, pierce: s.pierce, stun: s.stun || 0, r: s.r > .4 && isHero(src) ? s.r : .32, look: s.look, slow: s.slow || 0, poison: s.poison ? s.poison * src.mul : 0, hit: new Set(), home, tp: home?.tp, boom: s.boom || 0 }; if (home) sh.left = 60;
      this.shots.push(sh); this.ev('s', sh.id, +sh.x.toFixed(1), +sh.y.toFixed(1), +b.toFixed(3), sh.v, sh.left, sh.look, isHero(src) ? src.id : -1, home ? home.id : -1);
    }
  }
  // slot 1 : sort, slot 2 : super. (ax, ay) : visée, longueur 0 à 1 ; rien : visée automatique.
  cast(h, slot, ax = 0, ay = 0) {
    const s = slot === 1 ? CLS[h.cls].s : CLS[h.cls].u; if (h.stun > 0 || h.dead || h.out || h.dash || h.blade > 0) return false; const big = slot === 2 && s.k === 'giant' && this.giant(h);
    if (big) { if (this.t - big.t0 > 1) { this.ev('a', 5, +big.x.toFixed(1), +big.y.toFixed(1), 3); this.die(big); } return true; } // réappui : sacrifice (sauf double appui juste après l'invocation)
    if (slot === 1 ? h.cdS > 0 : h.sup < 100) return false;
    if (slot === 1) h.cdS = s.cd; else h.sup = 0;
    const m = this.aim(h, s.range || s.dist || 8, ax, ay), mul = this.mult(h), X = h.x + Math.cos(m.a) * m.d, Y = h.y + Math.sin(m.a) * m.d; h.ang = h.fireAng = m.a; h.an = (h.an + 1) % 100; h.lastFire = s.k === 'stealth' ? -9 : this.t;
    this.ev('p', h.id, slot, +m.a.toFixed(2)); const fx = (look, x, y, r) => this.ev('a', look, +x.toFixed(1), +y.toFixed(1), r);
    switch (s.k) {
      case 'shot': this.shoot(h, s, m.a, s.dmg * mul); break;
      case 'dash': h.dash = { a: m.a, v: 22, t: s.dist / 22, dmg: s.dmg * mul, stun: s.stun, steal: s.steal, hit: new Set() }; break;
      case 'jump': { h.dash = { a: m.a, v: m.d / .5, t: .5, jump: 1 }; h.invul = Math.max(h.invul, .5); this.later.push({ t: .5, f: () => { if (h.hp <= 0) return; const p = this.free(X, Y); if (!h.inp) { h.x = p.x; h.y = p.y; } fx(1, X, Y, s.r); this.area(h, X, Y, s.r, s.dmg * mul, s); if (s.burn) this.zones.push({ id: this.next++, look: 4, x: X, y: Y, r: s.r, t: s.burn, dps: s.dps * mul, src: h, tick: .5 }); } }); break; }
      case 'guard': h.guard = s.t; this.heal(h, h.mhp * s.heal); break;
      case 'titan': h.titan = s.t; this.heal(h, h.mhp * s.heal); break;
      case 'rebirth': h.phx = s.t; this.heal(h, h.mhp * s.heal); fx(4, h.x, h.y, 2.5); break;
      case 'rewind': {
        const o = h.past?.[0] || { x: h.x, y: h.y, hp: h.hp }, boom = () => { fx(8, h.x, h.y, s.r); this.area(h, h.x, h.y, s.r, s.dmg * mul, { slow: 1.5 }); }; boom();
        this.warp(h, o.x, o.y); h.invul = Math.max(h.invul, .4); this.heal(h, o.hp - h.hp, 1); boom(); break;
      }
      case 'parry': h.parry = s.t; fx(11, h.x, h.y, 1.8); break;
      case 'blink': {
        const foes = last => [...this.units.values()].filter(u => this.foe(h, u) && u.key !== 'coeur' && dist(u, h) < s.r + (last ? 3 : 0)).sort((a, b) => (a === last) - (b === last) || real(b) - real(a) || dist(a, h) - dist(b, h));
        if (!foes().length) { h.sup = 100; return false; } h.blade = s.hits * s.gap + .25; h.invul = Math.max(h.invul, h.blade); let last = null;
        for (let i = 0; i < s.hits; i++) this.later.push({ t: .08 + i * s.gap, f: () => {
          if (h.dead || h.out || !(h.blade > 0)) return; const u = foes(last)[0]; if (!u) return; last = u; const a = i * 2.4 + m.a, p = this.free(u.x + Math.cos(a) * (u.r + 1), u.y + Math.sin(a) * (u.r + 1));
          this.ev('l', +h.x.toFixed(1), +h.y.toFixed(1), +p.x.toFixed(1), +p.y.toFixed(1)); this.warp(h, p.x, p.y); h.ang = h.fireAng = Math.atan2(u.y - p.y, u.x - p.x); h.an = (h.an + 1) % 100; h.lastFire = this.t; fx(11, u.x, u.y, 1.4); this.hurt(u, s.dmg * mul, h);
        } }); break;
      }
      case 'hook': {
        const L = [...this.units.values()].filter(u => this.foe(h, u) && u.key !== 'coeur' && u.key !== 'cheval' && u.key !== 'boss' && !(u.parry > 0) && !(u.stone > 0) && [u, this.seenAt(u, h)].some(p => { const X = p.x - h.x, Y = p.y - h.y, f = X * Math.cos(m.a) + Y * Math.sin(m.a); return f > -.3 && f < s.range + u.r && Math.abs(Y * Math.cos(m.a) - X * Math.sin(m.a)) < s.w / 2 + u.r; }) && clearShot(h.x, h.y, u.x, u.y)).sort((a, b) => real(b) - real(a) || dist(a, h) - dist(b, h)).slice(0, s.max);
        if (!L.length) this.ev('l', +h.x.toFixed(1), +h.y.toFixed(1), +X.toFixed(1), +Y.toFixed(1));
        L.forEach((u, i) => { this.ev('l', +h.x.toFixed(1), +h.y.toFixed(1), +u.x.toFixed(1), +u.y.toFixed(1)); const a = m.a + (i ? (i % 2 ? .8 : -.8) : 0), d = Math.min(dist(u, h), h.r + u.r + .7), p = this.free(h.x + Math.cos(a) * d, h.y + Math.sin(a) * d); this.hurt(u, s.dmg * mul, h); if (u.hp <= 0) return; if (isHero(u)) this.warp(u, p.x, p.y); else { u.x = p.x; u.y = p.y; } this.stun(u, s.stun); }); break;
      }
      case 'reap': fx(10, h.x, h.y, s.r); for (const u of [...this.units.values()]) if (this.foe(h, u) && dist(u, h) < s.r + u.r * .7) { this.hurt(u, s.dmg * mul, h); if (u.hp > 0 && u.key !== 'coeur' && u.key !== 'boss' && !(u.parry > 0) && u.hp < u.mhp * s.exec) { h.dmgOut += u.hp; u.hp = 1; fx(10, u.x, u.y, 1.6); this.hurt(u, 9999, h); } } break;
      case 'portal': {
        this.zones = this.zones.filter(z => !(z.gate && z.src === h)); const p = this.free(X, Y), q = { x: h.x, y: h.y }; h.gate = h.human ? 1 : 0; // le lanceur doit d'abord sortir de son portail
        for (const [a, b] of [[q, p], [p, q]]) this.zones.push({ id: this.next++, look: 9, x: a.x, y: a.y, r: 1.2, t: s.t, dps: 0, src: h, tick: 0, gate: b }); const hit = new Set(); for (const o of [p, q]) { fx(9, o.x, o.y, s.r); for (const u of [...this.units.values()]) if (this.foe(h, u) && !hit.has(u) && dist(u, o) < s.r + u.r * .7) { hit.add(u); this.hurt(u, s.dmg * mul, h); this.stun(u, s.stun); } } break;
      }
      case 'hole': this.zones.push({ id: this.next++, look: 10, x: X, y: Y, r: s.r, t: s.t, dps: s.dps * mul, src: h, tick: 0, pull: s.pull }); this.later.push({ t: s.t, f: () => { fx(9, X, Y, s.r); this.area(h, X, Y, s.r, s.dmg * mul, s); } }); break;
      case 'rage': h.rage = s.t; this.heal(h, h.mhp * s.heal); break;
      case 'whirl': h.whirl = s.t; h.whT = 0; break;
      case 'drain': { fx(6, h.x, h.y, s.r); let n = 0; for (const u of [...this.units.values()]) if (this.foe(h, u) && dist(u, h) < s.r + u.r * .7) { this.hurt(u, s.dmg * mul, h); n++; } this.heal(h, h.mhp * Math.min(.6, n * s.heal)); break; }
      case 'dome': this.zones.push({ id: this.next++, look: 3, x: h.x, y: h.y, r: s.r, t: s.t, dps: s.dps * mul, src: h, tick: 0, ally: 1 }); fx(3, h.x, h.y, s.r); break;
      case 'barrage': for (let i = 0; i < s.bombs; i++) { const b = R() * 6.28, q = i ? Math.sqrt(R()) * (s.r - 1) : 0, x = X + Math.cos(b) * q, y = Y + Math.sin(b) * q, w = s.wait + i * .13; this.ev('w', 0, +x.toFixed(1), +y.toFixed(1), s.rad, +w.toFixed(2), 0, h.team); this.later.push({ t: w, f: () => { fx(7, x, y, s.rad); this.area(h, x, y, s.rad, s.dmg * mul, s); } }); } break;
      case 'judge': for (const u of [...this.units.values()].filter(u => this.foe(h, u) && u.key !== 'coeur' && dist(u, h) < s.r).sort((a, b) => real(b) - real(a) || b.hp - a.hp).slice(0, s.max)) { const x = u.x, y = u.y; this.ev('w', 0, +x.toFixed(1), +y.toFixed(1), 1.6, s.wait, 0, h.team); this.later.push({ t: s.wait, f: () => { this.ev('j', +x.toFixed(1), +y.toFixed(1)); if (this.units.has(u.id) && this.foe(h, u) && Math.hypot(u.x - x, u.y - y) < 1.7 + u.r) this.hurt(u, s.dmg * mul, h); } }); } break;
      case 'stealth': h.hid = s.t; for (const u of this.units.values()) if (u.tgt === h) u.tgt = null; fx(5, h.x, h.y, 1.5); break;
      case 'nova': fx(s.look ?? 2, h.x, h.y, s.r); this.area(h, h.x, h.y, s.r, s.dmg * mul, s); break;
      case 'taunt': fx(1, h.x, h.y, s.r); h.guard = Math.max(h.guard, s.t); h.firm = Math.max(h.firm || 0, s.t); this.area(h, h.x, h.y, s.r, s.dmg * mul, s); for (const u of this.units.values()) if (!isHero(u) && this.foe(h, u) && dist(u, h) < s.r + 3) u.tgt = h; break;
      case 'wall': fx(3, h.x, h.y, s.r); for (const a of this.heroes) if (a.team === h.team && !a.dead && !a.out && dist(a, h) < s.r) { a.guard = Math.max(a.guard, s.t); a.firm = Math.max(a.firm || 0, s.t); this.heal(a, a.mhp * s.heal); } break;
      case 'zone': this.zones.push({ id: this.next++, look: s.look, x: X, y: Y, r: s.r, t: s.t, dps: s.dps * mul, src: h, tick: 0 }); break;
      case 'meteor': this.ev('w', 0, +X.toFixed(1), +Y.toFixed(1), s.r, s.wait, 0, h.team); this.later.push({ t: s.wait, f: () => { fx(4, X, Y, s.r); this.area(h, X, Y, s.r, s.dmg * mul, s); } }); break;
      case 'chain': {
        let from = h, pts = [+h.x.toFixed(1), +h.y.toFixed(1)], done = new Set();
        for (let i = 0; i < s.hops; i++) {
          let b = null, bd = i ? 5.5 : s.range + 1; for (const u of this.units.values()) if (this.foe(h, u) && !done.has(u) && !this.hidden(u, from)) { const d = dist(from, u); if (d < bd && (i || !(ax || ay) || Math.abs(wrap(Math.atan2(u.y - h.y, u.x - h.x) - m.a)) < .5)) { bd = d; b = u; } }
          if (!b) break; done.add(b); pts.push(+b.x.toFixed(1), +b.y.toFixed(1)); this.hurt(b, s.dmg * mul * (1 - i * .12), h); from = b;
        }
        if (pts.length < 4) pts.push(+X.toFixed(1), +Y.toFixed(1)); this.ev('l', ...pts); break;
      }
      case 'rampart': {
        const d = Math.max(1.6, Math.min(s.range, m.d)), x = h.x + Math.cos(m.a) * d, y = h.y + Math.sin(m.a) * d, z = { id: this.next++, look: 11, x, y, r: s.w, w: s.w, a: m.a + Math.PI / 2, wall: 1, t: s.t, dps: 0, src: h, tick: 0 };
        for (const u of [...this.units.values()]) if (this.foe(h, u) && wallAt(z, u.x, u.y, u.r + .5)) this.hurt(u, s.dmg * mul, h); this.zones.push(z); fx(1, x, y, s.w); break;
      }
      case 'golem': h.stone = s.t; h.stun = h.slow = 0; this.heal(h, h.mhp * s.heal); fx(1, h.x, h.y, 2.6); break;
      case 'guardfly': {
        const al = this.mate(h), ok = al && !al.dead && !al.out && dist(al, h) < s.range + 1.5, v = s.shield * mul * (this.step === P.FIGHT ? ARENA_DMG : 1), give = a => { a.shield = Math.max(a.shield || 0, v); a.shT = s.t; fx(3, a.x, a.y, 1.6); };
        give(h); if (ok) { const a = Math.atan2(al.y - h.y, al.x - h.x), l = Math.max(.3, dist(al, h) - 1); h.ang = h.fireAng = a; h.dash = { a, v: l / .5, t: .5, jump: 1 }; h.invul = Math.max(h.invul, .5); this.later.push({ t: .5, f: () => { if (!h.inp && !h.dead && !h.out) Object.assign(h, this.free(h.x, h.y)); if (!al.dead && !al.out) give(al); } }); } break;
      }
      case 'revive': {
        const al = this.mate(h); if (al && (al.dead || al.out)) { al.dead = al.out = 0; this.cure(al); al.hp = Math.round(al.mhp * s.back); const p = this.free(h.x + Math.cos(m.a) * 1.4, h.y + Math.sin(m.a) * 1.4); this.warp(al, p.x, p.y); al.invul = 1.2; fx(3, p.x, p.y, 3); this.ev('h', al.id, al.hp); } else { this.heal(h, h.mhp * s.heal); fx(3, h.x, h.y, 2.5); } break;
      }
      case 'decoy': { // Le leurre continue sur la lancée du vrai (ou reste sur place), sans jamais le suivre : il ne trahit pas où il est parti.
        const q = h.inp, go = q ? Math.hypot(q.mx || 0, q.my || 0) > .2 : h.mv; this.double(h, s, h.x, h.y, mul).lone = { a: q && go ? Math.atan2(q.my, q.mx) : h.ang, go }; h.hid = s.t; for (const u of this.units.values()) if (u.tgt === h) u.tgt = null; fx(5, h.x, h.y, 1.5); break;
      }
      case 'mirage': { // Le vrai change aussi de place, sinon il serait facile à suivre.
        for (const u of [...this.units.values()]) if (u.own === h.id) this.drop(u); const o = { x: h.x, y: h.y }, me = R() * (s.count + 1) | 0;
        for (let i = 0; i <= s.count; i++) { const b = m.a + Math.PI / 4 + i * Math.PI * 2 / (s.count + 1), p = this.free(o.x + Math.cos(b) * 1.7, o.y + Math.sin(b) * 1.7); fx(5, p.x, p.y, 1.3); if (i === me) this.warp(h, p.x, p.y); else this.double(h, s, p.x, p.y, mul); } break;
      }
      case 'giant': { const p = this.free(h.x + Math.cos(m.a) * 2.2, h.y + Math.sin(m.a) * 2.2); h.big = this.mk(s.pet, h.team, p.x, p.y, { own: h.id, mh: mul, md: mul }); h.big.t0 = this.t; fx(5, p.x, p.y, 3); break; }
      case 'sum': {
        const mine = [...this.units.values()].filter(u => u.own === h.id && !K[u.key]?.keep); if (s.count === 1) for (const u of mine.splice(0)) this.drop(u); while (mine.length + s.count > 9) this.drop(mine.shift());
        for (let i = 0; i < s.count; i++) { const b = m.a + (i - (s.count - 1) / 2) * .7, p = this.free(h.x + Math.cos(b) * 1.8, h.y + Math.sin(b) * 1.8); this.mk(s.pet, h.team, p.x, p.y, { own: h.id, mh: mul, md: mul }); fx(5, p.x, p.y, 1.2); }
      }
    }
    return true;
  }
  mate(h) { return this.heroes.find(a => a !== h && a.team === h.team); }
  double(h, s, x, y, mul) { const u = this.mk(s.pet, h.team, x, y, { own: h.id, md: mul }); u.hp = u.mhp = Math.round(h.mhp * K[s.pet].part); u.life = s.life; u.ang = h.ang; return u; }
  roll(h, ax, ay) {
    if (h.cdR > .3 || h.stun > 0 || h.dead || h.out || h.dash || h.blade > 0 || this.step === P.INTRO || this.step === P.RESULT || this.step === P.END) return false;
    const a = ax || ay ? Math.atan2(ay, ax) : h.ang; h.cdR = ROLL.cd; h.roll = ROLL.t; h.ang = a; h.dash = { a, v: ROLL.v, t: ROLL.t }; this.ev('o', h.id); return true;
  }
  free(x, y) { const p = { x, y }; for (let i = 0; i < 6; i++) { collide(p, .6); if (!solid(cellAt(p.x, p.y))) break; } return p; }

  // ---------- un pas de temps ----------
  tick(dt) {
    this.t += dt; this.phases(dt); if (this.step === P.END) return;
    for (const h of this.heroes) this.hero(h, dt);
    if (this.playing) for (const u of [...this.units.values()]) if (!isHero(u) && this.units.has(u.id) && (!this.frozen || u.own >= 0)) this.unit(u, dt);
    this.wildSpawn(dt); if (this.playing) for (const t of this.teams) if (t.boss > 0) t.boss = Math.max(0, t.boss - dt);
    for (const l of this.later.splice(0)) { l.t -= dt; if (l.t <= 0) l.f(); else this.later.push(l); }
    const L = this.shots; this.fresh = []; for (let i = L.length - 1; i >= 0; i--) if (this.fly(L[i], dt)) L.splice(i, 1); L.push(...this.fresh); if (this.step === P.END) return; // un tir peut finir la partie
    this.gates();
    for (const z of this.zones) { z.t -= dt; if (z.gate || z.wall) continue; if (z.pull) this.suck(z, dt); z.tick -= dt; const hit = z.tick <= 0; if (hit) z.tick = .5; for (const u of [...this.units.values()]) if (this.foe(z.src, u) && dist(u, z) < z.r + u.r * .5) { u.slow = .4; if (hit) this.hurt(u, z.dps * .5, z.src); } if (z.ally) for (const a of this.heroes) if (a.team === z.src.team && !a.dead && !a.out && dist(a, z) < z.r) a.guard = Math.max(a.guard, .3); }
    this.zones = this.zones.filter(z => z.t > 0);
    this.push(); this.block(); for (const u of this.units.values()) this.track(u); this.gone = this.gone.filter(g => this.t - g[1] < 1.2);
  }
  // Portails : un héros de l'équipe qui entre dans l'un sort par l'autre ; il doit en sortir avant de le reprendre.
  gates() {
    const G = this.zones.filter(z => z.gate); for (const h of this.heroes) { if (h.dead || h.out || h.blade > 0) continue; const z = G.find(z => z.src.team === h.team && dist(z, h) < z.r); if (!z) { h.gate = 0; continue; } if (h.gate) continue; h.gate = 1; const p = this.free(z.gate.x, z.gate.y); this.ev('a', 9, +h.x.toFixed(1), +h.y.toFixed(1), 1.3); this.warp(h, p.x, p.y); this.ev('a', 9, +p.x.toFixed(1), +p.y.toFixed(1), 1.3); }
  }
  // Trou noir : il attire les ennemis. Le téléphone d'un joueur visé applique lui-même l'attraction à son héros.
  suck(z, dt) {
    for (const u of this.units.values()) { if (!this.foe(z.src, u) || u.key === 'coeur' || u.key === 'boss' || u.key === 'cheval' || u.stone > 0 || (isHero(u) && u.human)) continue; const d = dist(u, z); if (d > z.r || d < .4) continue; u.x += (z.x - u.x) / d * z.pull * dt; u.y += (z.y - u.y) / d * z.pull * dt; collide(u, Math.min(u.r, .8)); }
  }
  fly(s, dt) {
    if (s.home) { // Tir guidé : il attend la fin d'une roulade s'il le faut, et ne s'arrête que si la cible meurt ou est téléportée.
      const u = s.home, d = Math.hypot(u.x - s.x, u.y - s.y), q = s.v * dt; s.left -= q; if (s.left <= 0 || !this.units.has(u.id) || u.hp <= 0 || u.dead || u.out || u.tp !== s.tp) { this.ev('x', s.id, +s.x.toFixed(1), +s.y.toFixed(1), 0); return true; }
      if (d <= q + u.r + s.r) { s.x = u.x; s.y = u.y; if (!this.hittable(u)) return; this.hurt(u, s.dmg, s.src); this.ev('x', s.id, +s.x.toFixed(1), +s.y.toFixed(1), 0); return true; }
      s.x += (u.x - s.x) / d * q; s.y += (u.y - s.y) / d * q; return;
    }
    if (s.ret) { // Carte sur le retour : elle suit son maître et touche encore.
      const h = s.src, q = s.v * dt, d = Math.hypot(h.x - s.x, h.y - s.y); s.left -= q; if (s.left <= 0 || d < q + h.r || h.dead || h.out || (h.key && !this.units.has(h.id)) || h.tp !== s.tp) { this.ev('x', s.id, +s.x.toFixed(1), +s.y.toFixed(1), 0); return true; }
      s.x += (h.x - s.x) / d * q; s.y += (h.y - s.y) / d * q; for (const u of [...this.units.values()]) if (this.foe(h, u) && !s.hit.has(u.id) && this.near(h, u, s.x, s.y, u.r + s.r + .15)) { s.hit.add(u.id); this.hurt(u, s.dmg, h); } return;
    }
    const d = s.v * dt; let n = Math.ceil(d / .5);
    while (n--) {
      const q = d / Math.ceil(d / .5); s.x += s.dx * q; s.y += s.dy * q; s.left -= q; const v = cellAt(s.x, s.y); let end = s.left <= 0 || v === 1 || v === 9 || this.zones.some(z => z.wall && z.src.team !== s.team && wallAt(z, s.x, s.y));
      if (!end) for (const u of this.units.values()) if (u.team !== s.team && !s.hit.has(u.id) && this.near(s.src, u, s.x, s.y, u.r + s.r + (isHero(u) && isHero(s.src) ? .15 : 0))) {
        if (!this.hittable(u)) { this.dodged(s.src, u); continue; }
        s.hit.add(u.id); if (!s.splash) { this.hurt(u, s.dmg, s.src); if (s.stun) this.stun(u, s.stun); if (s.poison) { u.pois = 4; u.poisN = s.poison; u.poisS = s.src; } }
        if (!s.pierce) { end = true; break; }
      }
      if (end) { this.ev('x', s.id, +s.x.toFixed(1), +s.y.toFixed(1), s.splash); if (s.splash) this.area(s.src, s.x, s.y, s.splash, s.dmg, { slow: s.slow }); if (s.boom) this.comeback(s); return true; }
    }
  }
  comeback(s) { const h = s.src, a = Math.atan2(h.y - s.y, h.x - s.x), b = { ...s, id: this.next++, ret: 1, left: 40, dmg: s.dmg * s.boom, hit: new Set(), tp: h.tp }; this.fresh.push(b); this.ev('s', b.id, +b.x.toFixed(1), +b.y.toFixed(1), +a.toFixed(3), b.v, 40, b.look, -1, h.id); }
  push() { // Les corps se repoussent un peu ; un héros joué à distance garde sa place, c'est l'autre qui bouge.
    const a = [...this.units.values()].filter(u => u.key !== 'coeur' && !(u.dead || u.out) && (!this.frozen || isHero(u) || u.own >= 0));
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
      const p = a[i], q = a[j], dx = q.x - p.x, m = (p.r + q.r) * .9; if (dx > m || dx < -m) continue; const dy = q.y - p.y, d = Math.hypot(dx, dy); if (d >= m || d < 1e-3) continue;
      const w = (m - d) * .5, fp = isHero(p) || p.key === 'cheval', fq = isHero(q) || q.key === 'cheval', ux = dx / d, uy = dy / d; if (fp && fq) continue;
      if (!fp) { p.x -= ux * w; p.y -= uy * w; collide(p, Math.min(p.r, .9)); } if (!fq) { q.x += ux * w; q.y += uy * w; collide(q, Math.min(q.r, .9)); }
    }
  }
  status(u, dt) { for (const k of ['stun', 'slow', 'frog', 'guard', 'firm', 'titan', 'invul', 'hid', 'cdA', 'cdS', 'cdR', 'roll', 'whirl', 'rage', 'phx', 'parry', 'blade', 'stone', 'shT']) if (u[k] > 0) u[k] = Math.max(0, u[k] - dt); if (u.shield > 0 && !(u.shT > 0)) u.shield = 0; if (u.pois > 0) { const b = Math.ceil(u.pois); u.pois -= dt; if (Math.ceil(u.pois) < b) this.hurt(u, u.poisN, u.poisS); } }
  hero(h, dt) {
    if (h.dead) { h.dead -= dt; if (h.dead <= 0) { h.dead = 0; this.home(h); h.invul = 1.5; } return; }
    if (h.out) return;
    const px = h.x, py = h.y; this.status(h, dt); if (h.hp <= 0) return;
    if (this.playing && !this.giant(h)) h.sup = Math.min(100, h.sup + dt * 1.2);
    if (CLS[h.cls].s.k === 'rewind' && (h.pastT = (h.pastT || 0) - dt) <= 0) { h.pastT = .25; (h.past ||= []).push({ x: h.x, y: h.y, hp: h.hp }); if (h.past.length > 12) h.past.shift(); }
    const safe = this.atHome(h) && this.step !== P.PREP; if (this.t - h.hurt > (safe ? 1.5 : 4) && this.step !== P.FIGHT) h.hp = Math.min(h.mhp, h.hp + h.mhp * (safe ? .22 : .07) * dt);
    const human = !!h.inp && this.t - h.seen < 3; if (human && h.human === false) h.tp = (h.tp + 1) % 1000; h.human = human; // de retour après le bot : le joueur repart de là où est son héros
    if (h.pend) { if (this.t > h.pend.t) h.pend = null; else if (h.pend.f()) h.pend = null; }
    if (human) {
      if (h.inp.tp === h.tp && !(h.blade > 0)) { // position décidée par le téléphone du joueur, avec une vitesse plausible
        // Les positions arrivent par à-coups : entre deux, le héros continue sur sa lancée, puis se recale en douceur.
        const I = h.inp, far = Math.hypot(I.x - h.x, I.y - h.y);
        if (h.loc || h.dash || far > 1.6) { const m = 1.2 + 26 * dt, f = far > m ? m / far : 1; h.x += (I.x - h.x) * f; h.y += (I.y - h.y) * f; }
        else { const v = CLS[h.cls].spd * (h.slow > 0 || h.pois > 0 ? .6 : 1) * (h.rage > 0 ? 1.25 : 1), a = Math.max(-.04, Math.min(.12, this.t - h.at)), go = this.t - h.at < .25 ? dt : 0, k = Math.min(1, dt * 7); h.x += I.mx * v * go; h.y += I.my * v * go; h.x += (I.x + I.mx * v * a - h.x) * k; h.y += (I.y + I.my * v * a - h.y) * k; }
        if (!h.dash?.jump) collide(h, .5);
      }
      if (h.inp.mx || h.inp.my) { if (this.t - (h.lastFire || -9) > .35) h.ang = Math.atan2(h.inp.my, h.inp.mx); h.mv = 1; } else h.mv = 0;
      if (h.inp.fire && this.playing && this.t - h.seen < .6) this.attack(h, h.inp.ax, h.inp.ay);
    } else this.bot(h, dt);
    if (h.sw && this.playing) this.blow(h);
    if (h.whirl > 0 && this.playing && (h.whT -= dt) <= 0) { h.whT = .25; const s = CLS[h.cls].s; this.area(h, h.x, h.y, s.r, s.dps * .25 * this.mult(h)); h.lastFire = this.t; h.fireAng = h.ang; }
    if (this.step === P.PREP || this.step === P.COUNT) { const b = base(h.team); if (!human) { h.x = Math.max(b.x - 7, Math.min(b.x + 7, h.x)); h.y = Math.max(-7, Math.min(7, h.y)); } }
    if (h.dash) {
      const D = h.dash; D.t -= dt; if (!human) { const st = 3; for (let i = 0; i < st; i++) { h.x += Math.cos(D.a) * D.v * dt / st; h.y += Math.sin(D.a) * D.v * dt / st; if (!D.jump) collide(h, .5); } }
      if (D.dmg) for (const u of [...this.units.values()]) if (this.foe(h, u) && !D.hit.has(u.id) && this.near(h, u, h.x, h.y, h.r + u.r + .7)) { D.hit.add(u.id); const n = this.hurt(u, D.dmg, h); if (D.steal) this.heal(h, n * D.steal, 1); if (D.stun) this.stun(u, D.stun); }
      if (D.t <= (human ? -.12 : 0)) { h.dash = null; if (!human) Object.assign(h, this.free(h.x, h.y)); }
    }
    if (!human) h.mv = Math.hypot(h.x - px, h.y - py) > .02 ? 1 : 0;
  }
  walk(u, tx, ty, spd, dt) {
    if (u.stun > 0) return; steer(u.x, u.y, tx, ty, dirv); const v = spd * (u.slow > 0 ? .6 : 1) * dt, d = Math.hypot(tx - u.x, ty - u.y), f = Math.min(v, d);
    u.x += dirv.x * f; u.y += dirv.y * f; collide(u, Math.min(u.r, .8)); if (!(this.t - (u.lastFire || -9) < .35)) u.ang = Math.atan2(dirv.y, dirv.x); u.mv = 1;
  }
  // ---------- monstres, alliés, armée ----------
  unit(u, dt) {
    const k = K[u.key]; this.status(u, dt); if (u.hp <= 0) return; u.mv = 0; u.cd -= dt; u.sp -= dt;
    if (u.life) { u.life -= dt; if (u.life <= 0) return this.drop(u); }
    if (u.stun > 0) return;
    if (u.act) { u.act.t -= dt; if (u.act.go) { const a = u.act; for (let i = 0; i < 2; i++) { u.x += Math.cos(a.a) * 15 * dt / 2; u.y += Math.sin(a.a) * 15 * dt / 2; collide(u, Math.min(u.r, .9)); } for (const e of [...this.units.values()]) if (this.foe(u, e) && !a.hit.has(e.id) && dist(u, e) < u.r + e.r + .3) { a.hit.add(e.id); this.hurt(e, a.dmg, u); this.stun(e, .35); } } if (u.act.t <= 0) { const f = u.act.f; u.act = null; f?.(); } return; }
    if (u.key === 'coeur') return this.tower(u, k);
    u.think -= dt;
    if (u.think <= 0) { u.think = .25 + R() * .1; this.retarget(u, k); }
    const t = u.tgt;
    if (u.key === 'cheval') { const H = this.hearts[1 - u.team]; if (dist(u, H) < u.r + H.r + 1) this.swing(u, k, H); else this.walk(u, H.x, 0, k.spd, dt); return; }
    if (t) {
      const d = dist(u, t) - u.r - t.r, rg = k.range || k.reach;
      const sp = k.sp2 && u.alt ? k.sp2 : k.sp; if (sp && u.sp <= 0 && d < (sp.k === 'charge' ? sp.dist - 1 : sp.k === 'sum' ? 9 : sp.k === 'line' ? sp.len - 2 : sp.rad - .8)) return this.special(u, sp, t);
      if (d <= rg && (!k.range || clearShot(u.x, u.y, t.x, t.y))) { this.swing(u, k, t); if (k.range && d < 2.5 && k.spd && u.own < 0) { const a = Math.atan2(u.y - t.y, u.x - t.x); this.walk(u, u.x + Math.cos(a) * 2, u.y + Math.sin(a) * 2, k.spd * .6, dt); } }
      else if (k.spd) this.walk(u, t.x, t.y, k.spd, dt);
      return;
    }
    if (u.own >= 0 && !k.spd) return;
    if (u.lone) { const a = u.lone.a, x = u.x + Math.cos(a) * 1.5, y = u.y + Math.sin(a) * 1.5; if (u.lone.go && !solid(cellAt(x, y))) this.walk(u, x, y, k.spd, dt); else u.lone.go = false; return; }
    if (u.own >= 0) { const h = this.heroes[u.own]; const a = u.id * 2.4, gx = h.x + Math.cos(a) * 2, gy = h.y + Math.sin(a) * 2; if (Math.hypot(gx - u.x, gy - u.y) > .8) { const f = solid(cellAt(gx, gy)); this.walk(u, f ? h.x : gx, f ? h.y : gy, k.spd, dt); } return; }
    if (k.army && u.team < 2) { const H = this.hearts[1 - u.team]; return this.walk(u, H.x, 0, k.spd, dt); }
    if (!k.spd) return;
    // Sauvage au repos : il rentre chez lui, se soigne, puis se promène.
    if (Math.hypot(u.x - u.hx, u.y - u.hy) > 5) this.walk(u, u.hx, u.hy, k.spd * 1.3, dt);
    else { if (Math.hypot(u.x - u.wx, u.y - u.wy) > .5) this.walk(u, u.wx, u.wy, k.spd * .4, dt); else if (R() < dt * .35) { const w = this.free(u.hx + (R() - .5) * 6, u.hy + (R() - .5) * 6); u.wx = w.x; u.wy = w.y; } }
    if (this.t - u.hurt > 5 && u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + u.mhp * .12 * dt);
  }
  // Le Cœur tire sur tout ennemi entré dans sa zone, même invisible ou derrière un mur, et son tir suit la cible.
  // Il vise le premier entré et le garde jusqu'à sa mort ou sa sortie ; un joueur qui frappe un joueur du château dans la zone devient sa cible.
  inZone(u, e) { return this.units.has(e.id) && e.team !== u.team && e.hp > 0 && !e.dead && !e.out && !(e.team === 2 && e.own < 0) && dist(u, e) - e.r < K.coeur.range; }
  tower(u, k) {
    const L = u.line = (u.line || []).filter(e => this.inZone(u, e)); // ordre d'entrée dans la zone
    const come = []; for (const e of this.units.values()) if (this.inZone(u, e) && !L.includes(e)) come.push(e); L.push(...come.sort((a, b) => dist(u, a) - a.r - dist(u, b) + b.r));
    if (!L.includes(u.tgt)) { u.tgt = L[0] || null; u.angry = false; }
    if (u.tgt) this.swing(u, k, u.tgt);
  }
  defend(u, h) { const T = this.hearts[u.team]; if (h.team === u.team || !this.inZone(T, h) || dist(T, u) - u.r >= K.coeur.range || (T.angry && T.tgt && this.inZone(T, T.tgt))) return; T.tgt = h; T.angry = true; }
  retarget(u, k) {
    const wild = u.team === 2, t = u.tgt;
    if (t && (!this.units.has(t.id) || !this.foe(u, t) || this.hidden(t, u) || dist(u, t) > (k.ag || 8) + 6 || (wild && Math.hypot(u.x - u.hx, u.y - u.hy) > 15))) { u.tgt = null; if (wild && Math.hypot(u.x - u.hx, u.y - u.hy) > 15) { u.think = 2; return; } }
    if (u.own >= 0 && k.spd && !u.lone) { const h = this.heroes[u.own]; if (dist(u, h) > 13) { u.tgt = null; if (dist(u, h) > 22) Object.assign(u, this.free(h.x + R() - .5, h.y + R() - .5)); return; } }
    if (u.tgt && R() < .7) return;
    let b = null, bd = k.ag; for (const e of this.units.values()) if (this.foe(u, e) && !this.hidden(e, u)) {
      if (e.team === 2 && u.own < 0) continue; if (wild && e.own < 0 && !isHero(e)) continue; const d = dist(u, e) - e.r; if (d < bd) { bd = d; b = e; }
    } u.tgt = b || u.tgt;
  }
  swing(u, k, t) {
    if (u.cd > 0) return; u.cd = k.cd * (u.slow > 0 ? 1.4 : 1); u.an = (u.an + 1) % 100; u.ang = Math.atan2(t.y - u.y, t.x - u.x); u.lastFire = this.t;
    u.act = { t: k.quick ? 0 : k.range ? .18 : .22, f: () => { const mul = u.mul; if (k.range) { this.shoot(u, k, Math.atan2(t.y - u.y, t.x - u.x), k.dmg * mul, u.key === 'coeur' ? t : null); } else if (this.units.has(t.id) && dist(u, t) < k.reach + u.r + t.r + .7) this.hurt(t, k.dmg * mul, u); } };
  }
  special(u, s, t) {
    u.alt = !u.alt; const a = Math.atan2(t.y - u.y, t.x - u.x); u.sp = s.cd; u.ang = a; u.lastFire = this.t; u.an = (u.an + 1) % 100; const X = +u.x.toFixed(1), Y = +u.y.toFixed(1);
    if (s.k === 'charge') { this.ev('w', 1, X, Y, s.dist, s.w, +a.toFixed(2), 2, u.r); u.act = { t: s.w, f: () => { u.act = { t: s.dist / 15, go: 1, a, dmg: s.dmg * u.mul, hit: new Set() }; } }; }
    if (s.k === 'line') { this.ev('w', 1, X, Y, s.len, s.w, +a.toFixed(2), 2, s.wd); u.act = { t: s.w, f: () => { this.ev('r', X, Y, +a.toFixed(2), s.len); for (const e of [...this.units.values()]) if (this.foe(u, e)) { const dx = e.x - u.x, dy = e.y - u.y, l = dx * Math.cos(a) + dy * Math.sin(a), w = Math.abs(dy * Math.cos(a) - dx * Math.sin(a)); if (l > 0 && l < s.len && w < s.wd + e.r * .6) this.hurt(e, s.dmg, u); } } }; }
    if (s.k === 'slam') { this.ev('w', 0, X, Y, s.rad, s.w, 0, 2); u.act = { t: s.w, f: () => { this.ev('a', u.key === 'golave' ? 4 : 1, X, Y, s.rad); this.area(u, u.x, u.y, s.rad, s.dmg); } }; }
    if (s.k === 'sum') u.act = { t: s.w, f: () => { for (let i = 0; i < s.count; i++) { const p = this.free(u.x + Math.cos(i * 1.6) * 2, u.y + Math.sin(i * 1.6) * 2), z = this.mk(s.pet, 2, p.x, p.y); z.tgt = t; this.ev('a', 5, +p.x.toFixed(1), +p.y.toFixed(1), 1.2); } } };
  }
  // ---------- bots ----------
  bot(h, dt) {
    const c = CLS[h.cls], B = h.br; if (h.dash || h.blade > 0) return; B.t -= dt;
    if (B.t <= 0) { B.t = .3 + R() * .2; if (R() < .2) B.str *= -1; this.plan(h, c, B); }
    if (!this.playing || h.stun > 0) return;
    const g = B.goal; if (!g) return; const spd = c.spd * (h.rage > 0 ? 1.2 : .95);
    if (g.k === 'go') { if (Math.hypot(g.x - h.x, g.y - h.y) > .6) this.walk(h, g.x, g.y, spd, dt); const m = this.aim(h, c.atk.range, 0, 0); if (m.u && dist(h, m.u) - m.u.r < c.atk.range) this.attack(h, 0, 0); return; }
    const t = g.u; if (!this.units.has(t.id) || !this.foe(h, t)) { B.goal = null; B.t = 0; return; }
    const d = dist(h, t) - t.r, melee = c.atk.k === 'melee', want = melee ? c.atk.range * .55 : c.atk.range * .75, see = clearShot(h.x, h.y, t.x, t.y);
    if (d > want + .6 || !see) this.walk(h, t.x, t.y, spd, dt);
    else { const a = Math.atan2(h.y - t.y, h.x - t.x) + B.str * .9, back = d < want * .6 && !melee ? 1 : .35; if (!melee || this.step === P.FIGHT) this.walk(h, h.x + Math.cos(a) * 2 * back, h.y + Math.sin(a) * 2 * back, spd * (back < 1 ? .55 : .9), dt); }
    if (d < c.atk.range && see && !this.hidden(t, h)) {
      const ax = t.x - h.x, ay = t.y - h.y, e = (R() - .5) * .22, l = Math.hypot(ax, ay) || 1, ca = Math.cos(e), sa = Math.sin(e), rx = (ax * ca - ay * sa) / l, ry = (ax * sa + ay * ca) / l; this.attack(h, rx, ry);
      const big = isHero(t) || t.hp > c.atk.dmg * this.mult(h) * 4;
      const al = this.mate(h), use = s => s.k === 'rampart' ? d < 6 && R() < .5 : s.k === 'golem' ? d < 5 : s.k === 'guardfly' ? h.hp < h.mhp * .7 || (al && !al.dead && !al.out && al.hp < al.mhp * .7) : s.k === 'revive' ? (al && (al.dead || al.out)) || h.hp < h.mhp * .4 : s.k === 'decoy' ? h.hp < h.mhp * .75 : s.k === 'mirage' ? d < 9 : s.k === 'parry' ? d < 4.5 && this.t - h.hurt < .6 : s.k === 'blink' ? d < s.r - 1 : s.k === 'reap' ? d < s.r - .5 && t.hp < t.mhp * .35 : s.k === 'portal' ? d < 2.8 : s.k === 'rewind' ? h.past?.length > 8 && h.past[0].hp - h.hp > h.mhp * .22 : s.k === 'rebirth' ? h.hp < h.mhp * .55 : s.k === 'guard' || s.k === 'wall' ? h.hp < h.mhp * .6 || this.heroes.some(a => a.team === h.team && !a.dead && !a.out && dist(a, h) < 7 && a.hp < a.mhp * .5) : ['nova', 'taunt', 'whirl', 'drain', 'dome'].includes(s.k) ? d < s.r - .5 : s.k === 'dash' ? d < s.dist && h.hp > h.mhp * .35 : big;
      if (isHero(t) && h.cdR <= 0 && R() < .01) return void this.roll(h, -ry * B.str, rx * B.str);
      const rg = s => s.range || 8, k = s => Math.min(1, (d + t.r) / rg(s));
      if (h.cdS <= 0 && R() < .04 && use(c.s)) this.cast(h, 1, ...(c.s.k === 'portal' ? [-rx, -ry] : [rx * k(c.s), ry * k(c.s)])); else if (h.sup >= 100 && R() < .03 && big && use(c.u)) this.cast(h, 2, rx * k(c.u), ry * k(c.u));
    }
  }
  plan(h, c, B) {
    const team = this.teams[h.team], save = this.stage >= 3 && this.step === P.FARM && rankOf(h.cls) < 3; // À partir de la 4e manche, chacun économise pour une classe S.
    if ((this.step === P.PREP || (this.step === P.FARM && this.atHome(h))) && this.t - (B.buy || 0) > 2) {
      const up = CLS.map((c, i) => i).filter(i => CLS[i].rk > rankOf(h.cls) && CLS[i].cost <= h.gold), top = Math.max(...up.map(rankOf));
      if (up.length) { B.buy = this.t; this.become(h, pick(up.filter(i => rankOf(i) === top))); return void (B.t = 0); }
    }
    if (this.step === P.PREP || (this.step === P.FARM && this.atHome(h))) if (!save && this.t - (B.buy || 0) > 2) { B.buy = this.t; const opts = [0, 1, 2, 3].filter(i => priceOf(i, team.up[i]) <= h.gold); const H = this.hearts[h.team]; if (opts.length) this.buy(h, H.hp < H.mhp * .5 && opts.includes(2) ? 2 : pick(opts)); }
    if (this.step === P.FIGHT) { let b = null, s = 1e9; for (const u of this.units.values()) if (this.foe(h, u) && !(this.hidden(u, h) && dist(u, h) > 9)) { const v = dist(h, u) + (isHero(u) ? u.hp / u.mhp * 4 : u.key === 'double' ? 2 : 3); if (v < s) { s = v; b = u; } } B.goal = b ? { u: b } : null; return; }
    if (!this.playing) return void (B.goal = null);
    const low = h.hp / h.mhp, b0 = base(h.team), mine = this.hearts[h.team];
    if (B.flee && low < .85) { B.goal = { k: 'go', x: b0.x, y: h.slot * 2 - 1 }; return; } B.flee = 0;
    if (low < .28) { B.flee = 1; B.goal = { k: 'go', x: b0.x, y: h.slot * 2 - 1 }; return; }
    let foeH = null, fd = 9; for (const u of this.heroes) if (this.foe(h, u) && !this.hidden(u, h) && dist(h, u) < fd && u.hp / u.mhp < low + .25 && u.lvl <= h.lvl + 3) { fd = dist(h, u); foeH = u; }
    if (foeH) return void (B.goal = { u: foeH });
    let sg = null, sd = 1e9; for (const u of this.units.values()) if (u.key && K[u.key].army && u.team !== h.team && dist(u, mine) < 40) { const d = dist(u, h) - (u.key === 'cheval' ? 6 : 0); if (d < sd) { sd = d; sg = u; } }
    if (sg && (h.slot === 0 || dist(sg, mine) < 14)) return void (B.goal = { u: sg });
    const hs = this.stage >= 5 && [...this.units.values()].find(u => u.team === h.team && u.key === 'cheval'); // en fin de partie, les bots attaquent avec leur cheval
    if (hs) { const H = this.hearts[1 - h.team]; if (dist(hs, H) > 12) return void (B.goal = { k: 'go', x: hs.x + (h.team ? -2 : 2), y: hs.y + (h.slot ? 2.5 : -2.5) }); return void (B.goal = { u: H }); }
    if (h.gold > (save ? 5000 : 1800) && this.left > 25) return void (B.goal = { k: 'go', x: b0.x, y: 0 });
    const boss = this.step === P.FARM && [...this.units.values()].find(u => u.key === 'boss'); // Les bots y vont à la fin du farm, ou dès qu'un coéquipier l'attaque.
    if (boss && low > .5 && (this.left < 70 || boss.hp < boss.mhp * .35 || this.heroes.some(a => a !== h && a.team === h.team && !a.dead && dist(a, boss) < 9))) return void (B.goal = { u: boss });
    let best = null, bs = -1e9; const power = c.atk.dmg / c.atk.cd * this.mult(h);
    // Monstres trop forts pour ce bot : il ne les attaque pas, et rentre au château s'ils le poursuivent.
    const tough = [...this.units.values()].filter(u => { const k = K[u.key]; return u.team === 2 && u.key !== 'boss' && !k.extra && k.dmg / k.cd * u.hp / power > h.mhp * .8; });
    if (tough.some(u => u.tgt === h || u.tgt?.id === h.id)) return void (B.goal = { k: 'go', x: b0.x, y: 0 });
    for (const u of this.units.values()) if (u.team === 2 && u.key !== 'boss') { const k = K[u.key], time = u.hp / power; if (time > 24 + h.lvl) continue; if (tough.includes(u)) continue; const v = (k.extra ? 15 : XP[k.rk]) * (k.rk === stageOf(this.stage).focus ? 1.6 : 1) / (time + dist(h, u) / 4.5 + 1.2) + (B.goal?.u === u ? 3 : 0) - (Math.sign(u.y) !== (h.slot ? 1 : -1) ? .8 : 0) - (u.x * (h.team ? -1 : 1) > 8 ? 3 : 0); if (v > bs) { bs = v; best = u; } }
    B.goal = best ? { u: best } : { k: 'go', x: b0.x * .3, y: h.slot ? 16 : -16 };
  }

  // ---------- état envoyé aux téléphones ----------
  packHero(h) { return [h.cls, h.lvl, h.lvl >= LV_MAX ? 100 : h.xp / xpNeed(h.lvl) * 100 | 0, Math.ceil(h.hp), h.mhp, Math.round(h.x * 50), Math.round(h.y * 50), Math.round((this.t - (h.lastFire || -9) < .35 ? h.fireAng ?? h.ang : h.ang) * 50), h.an, Math.ceil(h.cdS * 10), h.sup | 0, flags(h) | (h.human ? 256 : 0), Math.ceil(h.dead * 10), h.tp, h.k, h.d, h.dmgOut | 0, h.goldOut, h.has, h.gold, h.souls || 0]; }
  packUnit(u) { return [u.id, K[u.key].i, u.team, Math.round(u.x * 20), Math.round(u.y * 20), Math.ceil(u.hp), u.mhp, Math.round(u.ang * 20), u.an, flags(u), u.own]; }
  // sent : ce qui est déjà parti sur cette liaison, pour n'envoyer ensuite que ce qui change.
  snap(full, evs = [], sent = null) {
    const u = []; for (const x of this.units.values()) if (!isHero(x)) { const p = this.packUnit(x); if (sent) { const s = p.join(); if (!full && sent.get(x.id) === s) continue; sent.set(x.id, s); } u.push(p); }
    if (sent) for (const g of this.gone) sent.delete(g[0]);
    return { t: +this.t.toFixed(3), F: full ? 1 : 0, p: [this.stage, this.step, +this.left.toFixed(1), this.winner], g: this.teams.map(t => [t.wins, ...t.up, Math.ceil(t.boss)]), h: this.heroes.map(h => this.packHero(h)), u, x: this.gone.map(g => g[0]), z: this.zones.map(z => [z.id, z.look, +z.x.toFixed(1), +z.y.toFixed(1), z.r, z.src.team, ...(z.wall ? [+z.a.toFixed(2)] : [])]), v: evs };
  }
  // Un autre téléphone reprend la partie à partir du dernier état reçu.
  static restore(seats, V) {
    const s = new Sim(seats); for (const id of [...s.units.keys()]) if (id > 5) s.units.delete(id);
    s.t = V.t; s.evId = V.lastEv + 50; [s.stage, s.step, s.left, s.winner] = V.p; 
    V.g.forEach((g, i) => { s.teams[i] = { wins: g[0], up: g.slice(1, 5), boss: g[5] }; });
    V.heroes.forEach((v, i) => { const h = s.heroes[i]; Object.assign(h, { cls: v.cls, has: v.has, lvl: v.lvl, x: v.x, y: v.y, tp: v.tp, k: v.k, d: v.d, dmgOut: v.dmgOut, gold: v.purse, goldOut: v.gold, souls: v.souls || 0, sup: v.sup, cdS: v.cdS, dead: v.dead, out: v.fl & 128 ? 1 : 0, r: CLS[v.cls].r }); h.mhp = s.hpMax(h); h.hp = h.dead || h.out ? 0 : Math.min(h.mhp, Math.max(1, v.hp)); h.xp = v.xp / 100 * xpNeed(v.lvl); });
    for (const v of V.units.values()) { const k = KN[v.kind]; if (k === 'coeur') { const H = s.hearts[v.team]; H.hp = v.hp; H.mhp = v.mhp; continue; } const u = s.mk(k, v.team, v.x, v.y, { id: v.id, own: v.own, mh: v.mhp / K[k].hp, md: v.own >= 0 || K[k].army ? Math.min(v.mhp / K[k].hp, k === 'cheval' ? stageOf(V.p[0]).horse : 99) : 1 }); u.hp = v.hp; if (K[k].keep && v.own >= 0) { s.heroes[v.own].big = u; u.t0 = s.t; } s.next = Math.max(s.next, v.id + 1000); }
    s.bossCame = s.stage > BOSS.stage || s.teams.some(t => t.boss > 0) || [...s.units.values()].some(u => u.key === 'boss') || (s.stage === BOSS.stage && (s.step !== P.FARM || s.left < TIME.FARM - BOSS.after)); return s;
  }
}
const KEYS = ['COUNT', 'FARM', 'PREP', 'INTRO', 'FIGHT', 'RESULT', '', 'END'];
const flags = u => (u.stun > 0 ? 1 : 0) | (u.slow > 0 || u.pois > 0 ? 2 : 0) | (u.frog > 0 ? 4 : 0) | (u.guard > 0 ? 8 : 0) | (u.titan > 0 ? 16 : 0) | (u.invul > 0 ? 32 : 0) | (u.hid > 0 ? 64 : 0) | (u.out ? 128 : 0) | (u.mv ? 512 : 0) | (u.act ? 1024 : 0) | (u.whirl > 0 ? 2048 : 0) | (u.rage > 0 ? 4096 : 0) | (u.phx > 0 ? 8192 : 0) | (u.parry > 0 ? 16384 : 0) | (u.blade > 0 ? 32768 : 0) | (u.stone > 0 ? 65536 : 0) | (u.shield > 0 ? 131072 : 0);
