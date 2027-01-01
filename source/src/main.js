import { autoAim } from './aim.js';
import { Render } from './render.js'; import { View } from './view.js'; import { Sim } from './sim.js'; import { Room, Direct } from './net.js'; import qrcode from './qrcode.mjs';
import { CLS, K, KN, stageOf, priceOf, P, SHOP, TEAM, TEAM_NAME, RANKS, RANK_COL, LV_MAX, LV_UP, UP_BONUS, ROLL, BOSS, BY_RANK, rankOf } from './data.js';
import { wallPush, collide, solid, cellAt, clearShot, grid, COLS, MAP_ROWS, HEART_X, inBush } from './map.js'; import { ICON, ICONS } from './icons.js';

const $ = id => document.getElementById(id), now = () => performance.now() / 1000, rid = n => Array.from({ length: n }, () => 'abcdefghijkmnpqrstuvwxyz23456789'[Math.random() * 32 | 0]).join('');
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } }, sess = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
const clean = s => String(s ?? '').replace(/[<>&"]/g, '').trim().slice(0, 12) || 'Joueur';
const BOTS = ['Chatounette', 'Baby Jo', 'Testo', 'JawLine', 'Giga Chad', 'Poire'];
const me = { id: sess.get('rddId') || rid(8), name: clean(store.get('rddName') || 'Joueur ' + (Math.random() * 90 + 10 | 0)), j: null, want: null }; sess.set('rddId', me.id);
let R, pics = [], room = null, code = '', peers = new Map(), G = null, epoch0 = 0, lastResults = null;

// ---------- sons, faits à la volée ----------
let ac, sndT = 0; const wakeAudio = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); sndT = now(); } catch {} }, hushAudio = () => { if (ac?.state === 'running') ac.suspend().catch(() => {}); }; let lastS = {};
function snd(f, t, type = 'square', v = .05, to = f, key = type + f) { if (!ac || ac.state !== 'running') return; const n = ac.currentTime; if (n - (lastS[key] || 0) < .06) return; lastS[key] = n; sndT = now(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(Math.max(30, to), n + t); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0008, n + t); o.connect(g).connect(ac.destination); o.start(); o.stop(n + t); }
const tune = (l, d = .11) => l.forEach((f, i) => setTimeout(() => snd(f, .22, 'triangle', .12, f, 't' + i), i * d * 1000));
addEventListener('pointerdown', wakeAudio, true);

const HOLE = CLS.find(c => c.u.k === 'hole').u.pull;
// ---------- une partie ----------
class Game {
  constructor(seats, o) {
    Object.assign(this, { id: o.id, seats, host: o.host, ep: o.ep || 1, hostId: o.hostId, solo: !!o.solo, view: new View(), sim: null, acc: 0, ch: [{ per: .05, keep: .18 }, { per: .1, keep: .36 }], log: [], links: new Map(), casts: [], castId: Date.now() % 1e6 * 100, inT: 0, heard: now(), over: false });
    this.me = seats.findIndex(s => s.pid === me.id); this.my = { x: 0, y: 0, tp: -1, dash: null, ang: 0 }; if (this.host) { this.sim = new Sim(seats); this.view.auto = false; }
    this.connect();
  }
  connect() { if (this.solo) return; for (const l of this.links.values()) l.end(); this.links.clear(); if (this.host) for (const s of this.seats) if (s.human && s.pid !== me.id) this.link(s.pid); if (!this.host) this.link(this.hostId); }
  link(pid) { if (this.links.has(pid)) return; this.links.set(pid, new Direct(pid, this.host, m => room?.send({ t: 'rtc', to: pid, g: this.id, ...m }), m => this.got(m, pid))); }
  got(m, f) {
    if (m.g !== this.id) return;
    if (m.t === 's' && !this.host && f === this.hostId && m.ep === this.ep) { this.heard = now(); this.view.apply(m.s, now()); }
    if (m.t === 'i' && this.host) { const i = this.seats.findIndex(s => s.pid === f), h = this.sim.heroes[i]; if (h && m.n > (h.inN || 0)) { h.inN = m.n; this.input(h, m.i, m.c); h.loc = 0; } }
  }
  input(h, a, casts) {
    if (!Array.isArray(a) || a.some(v => typeof v !== 'number' || !isFinite(v))) return; h.seen = this.sim.t; h.at = this.sim.t + this.acc + Math.min(.1, now() - (this.tickT || now())); const [x, y, tp, mx, my, fire, ax, ay, vt] = a; h.lag = vt ? Math.max(0, Math.min(.25, this.sim.t - vt)) : 0; h.inp = { x: x / 50, y: y / 50, tp, mx, my, fire, ax, ay };
    if (Array.isArray(casts)) for (const c of casts.slice(0, 8)) if (Array.isArray(c) && !h.casts.has(c[0])) { h.casts.add(c[0]); if (h.casts.size > 60) h.casts = new Set([...h.casts].slice(-30)); if (c[1] === 1 || c[1] === 2) this.soon(h, () => this.sim.playing && this.sim.cast(h, c[1], +c[2] || 0, +c[3] || 0)); else if (c[1] === 3) this.sim.buy(h, c[2] | 0); else if (c[1] === 4) this.sim.become(h, c[2] | 0); else if (c[1] === 5) this.soon(h, () => this.sim.roll(h, +c[2] || 0, +c[3] || 0)); }
  }
  // Un ordre arrivé un instant trop tôt (fin de roulade, recharge presque finie) est retenté au lieu d'être perdu.
  soon(h, f) { if (!f()) h.pend = { f, t: this.sim.t + .3 }; }
  order(...a) { const c = [this.castId++, ...a]; this.casts.push({ c, t: now() }); this.inT = 0; if (this.host) this.input(this.sim.heroes[this.me], this.packIn(), [c]); }
  packIn() { const m = this.my, i = pad, V = this.view, h = V.heroes[this.me]; let ax = i.ax, ay = i.ay; if (!ax && !ay && h && firing()) { const s = CLS[h.cls].atk, a = this.auto(s.range).a; ax = Math.cos(a); ay = Math.sin(a); } // l'hôte frappe là où je vise sur mon écran
    return [Math.round(m.x * 50), Math.round(m.y * 50), m.tp, +i.mx.toFixed(2), +i.my.toFixed(2), firing() ? 1 : 0, +ax.toFixed(3), +ay.toFixed(3), this.host || V.off === null ? 0 : +(now() + V.off - V.delay).toFixed(3)]; }
  tick(dt) {
    const t = now(); this.tickT = t;
    if (this.host) {
      const S = this.sim, h = S.heroes[this.me]; this.acc = Math.min(this.acc + dt, .2);
      while (this.acc >= 1 / 30) { this.acc -= 1 / 30; if (this.my.tp >= 0) { this.input(h, this.packIn(), null); h.loc = 1; } S.tick(1 / 30); const e = S.evs; S.evs = []; if (!this.solo) for (const x of e) this.log.push([t, x]); this.view.apply(S.snap(true, e), t); }
      this.view.off = S.t + this.acc - t; this.view.delay = 1 / 30; // chez l'hôte, l'affichage suit exactement le calcul
      if (!this.solo) this.broadcast(t);
    } else {
      this.casts = this.casts.filter(c => t - c.t < .8); const L = this.links.get(this.hostId), direct = L?.open;
      if (t - this.inT > (direct ? .05 : .085)) { this.inT = t; const m = { t: 'i', g: this.id, n: this.inN = Math.max((this.inN || 0) + 1, Date.now() % 1e9), i: this.packIn(), c: this.casts.map(c => c.c) }; if (!L?.send(JSON.stringify(m))) room?.send(m); }
      const H = peers.get(this.hostId), quiet = t - this.heard; if (this.view.t > 0 && (quiet > 12 || (quiet > 3.5 && !(H && t - H.seen < 2.5)))) this.takeOver(t); // l'hôte est encore là : c'est seulement ma connexion qui hoquette
    }
    this.view.update(t); this.move(dt); if (!this.host) this.strike(dt);
  }
  // Envoi de l'état : 20 fois par seconde en direct, 10 par les relais. Un joueur en relais ne ralentit donc plus les autres.
  broadcast(t) {
    const S = this.sim; while (this.log.length && t - this.log[0][0] > .4) this.log.shift(); const to = [[], []]; for (const s of this.seats) if (s.human && s.pid !== me.id && peers.has(s.pid)) { const l = this.links.get(s.pid); l?.check(); to[l?.open ? 0 : 1].push(l); }
    this.ch.forEach((c, i) => {
      if (!to[i].length) return void (c.fullT = 0); if (t - (c.t || 0) < c.per) return; c.t = t - (c.t || 0) < c.per * 2 ? c.t + c.per : t; const full = t - (c.fullT || 0) > 1; if (full) c.fullT = t;
      const m = { t: 's', g: this.id, ep: this.ep, s: S.snap(full, this.log.filter(e => t - e[0] < c.keep).map(e => e[1]), c.sent ||= new Map()) }; if (i) room?.send(m); const text = JSON.stringify(m); for (const l of to[i]) l?.send(text);
    });
  }
  // Mon attaque part à l'écran dès l'appui ; l'hôte décide ensuite des dégâts.
  strike(dt) {
    const m = this.my, h = this.view.heroes[this.me]; if (!h) return; m.cdA = Math.max(0, (m.cdA || 0) - dt); const st = this.view.step; if (!firing() || m.stop || m.dash || m.cdA > 0 || h.fl & 2048 || !(st === P.FARM || st === P.FIGHT)) return;
    const c = CLS[h.cls], s = c.atk, A = pad.ax || pad.ay ? { a: Math.atan2(pad.ay, pad.ax) } : this.auto(s.range), a = A.a; this.lunge(s, A); m.cdA = Math.ceil(s.cd * (h.fl & 4096 ? .75 : 1) * 30) / 30 + .01; this.pose(h, a); h.r0 = c.r;
    if (s.k === 'melee') { R.mineHit(h, s, a, h.fl & 16); snd(220, .1, 'triangle', .1, 90); } else { R.mineShot(h, s, a); snd(520 + s.look * 30, .09, 'square', .022, 260, 'shot'); }
  }
  // Coup au contact un peu court : un petit pas vers la cible, sauf si je suis en train de m'éloigner.
  lunge(s, A) { const far = A.u && s.k === 'melee' ? A.gap - s.range * .8 : 0; if (far > 0 && pad.mx * Math.cos(A.a) + pad.my * Math.sin(A.a) > -.2) this.my.step = { a: A.a, v: Math.min(1, far) / .12, t: .12 }; }
  pose(h, a) { const m = this.my; m.shotN = (m.shotN || 0) + 1; h.anL = m.shotN % 100; m.fireA = m.ang = a; m.fire = now() + .35; h.ang = a; }
  // L'hôte ne répond plus : le joueur suivant reprend la partie avec le dernier état reçu.
  takeOver(t) {
    const alive = [me, ...peers.values()].filter(p => p.id !== this.hostId && this.seats.some(s => s.pid === p.id) && (p === me || t - p.seen < 3.2)).sort((a, b) => a.j - b.j);
    if (alive[0] !== me || !room?.connected) return; const old = this.seats.find(s => s.pid === this.hostId); if (old) old.away = true;
    this.host = true; this.ep++; this.hostId = me.id; this.sim = Sim.restore(this.seats, this.view); this.view.auto = false; for (const h of this.view.heroes) h.anL = undefined; this.log = []; this.connect(); say(); toast('Tu héberges maintenant la partie');
  }
  adopt(m, f) { if (m.ep < this.ep || (m.ep === this.ep && f > this.hostId)) return; // deux hôtes à la fois : le même gagne sur tous les téléphones
    const ch = f !== this.hostId || m.ep !== this.ep; this.ep = m.ep; this.hostId = f; this.seats = m.s; this.me = m.s.findIndex(s => s.pid === me.id); if (ch) { this.heard = now(); this.host = false; this.sim = null; const v = new View(); v.lastEv = this.view.lastEv; this.view = v; this.my.tp = -1; this.connect(); } }
  // ---------- mon héros, déplacé tout de suite sur mon téléphone ----------
  move(dt) {
    const h = this.view.heroes[this.me], m = this.my; if (!h) return; const c = CLS[h.cls], st = this.view.step;
    if (st === P.INTRO) { m.cdR = m.cdA = 0; m.lock = {}; m.want = null; }
    if (h.tp !== m.tp) { m.tp = h.tp; m.x = h.tx; m.y = h.ty; m.dash = null; m.ang = h.ang; }
    const can = !(h.dead > 0 || h.fl & 1 || h.fl & 128 || h.fl & 32768) && st !== P.INTRO && st !== P.RESULT && st !== P.END; h.air = 0; m.stop = !can; m.cdR = Math.max(0, (m.cdR || 0) - dt);
    if (m.dash) { const d = m.dash; d.t -= dt; for (let i = 0; i < 3; i++) { m.x += Math.cos(d.a) * d.v * dt / 3; m.y += Math.sin(d.a) * d.v * dt / 3; if (!d.jump) collide(m, .5); } if (d.jump) h.air = Math.sin(Math.max(0, 1 - d.t / d.T) * Math.PI) * 2.6; if (d.t <= 0) { m.dash = null; for (let i = 0; i < 6 && (i === 0 || solid(cellAt(m.x, m.y))); i++) collide(m, .55); } }
    else if (can && (pad.mx || pad.my)) { const v = c.spd * (h.fl & 2 ? .6 : 1) * (h.fl & 4096 ? 1.25 : 1) * dt; m.x += pad.mx * v; m.y += pad.my * v; collide(m, .5); m.ang = Math.atan2(pad.my, pad.mx); }
    if (m.step) { const q = m.step, k = Math.min(dt, q.t); if (can && !m.dash) { m.x += Math.cos(q.a) * q.v * k; m.y += Math.sin(q.a) * q.v * k; collide(m, .5); } if ((q.t -= dt) <= 0 || !can) m.step = null; }
    for (const z of this.view.zones) if (z[1] === 11 && z[5] !== this.seats[this.me].team && !m.dash?.jump && !(h.fl & 32768) && wallPush({ x: z[2], y: z[3], w: z[4], a: z[6] }, m, .55)) collide(m, .5); // mur de roche ennemi
    for (const z of this.view.zones) if (!(h.fl & 65536) && z[1] === 10 && z[5] !== this.seats[this.me].team && can && !m.dash && !(h.fl & 32)) { const dx = z[2] - m.x, dy = z[3] - m.y, d = Math.hypot(dx, dy); if (d < z[4] && d > .4) { m.x += dx / d * HOLE * dt; m.y += dy / d * HOLE * dt; collide(m, .5); } } // trou noir ennemi
    if (st === P.PREP || st === P.COUNT) { const b = this.seats[this.me].team ? HEART_X - 5 : 5 - HEART_X; m.x = Math.max(b - 7, Math.min(b + 7, m.x)); m.y = Math.max(-7, Math.min(7, m.y)); }
    h.moving = can && !!(pad.mx || pad.my || m.dash); h.x = m.x; h.y = m.y; if (!this.host) { if (m.fire > now()) h.ang = m.fireA; else h.ang = m.ang; } else { if (h.pan !== h.an) { h.pan = h.an; m.fire = now() + .35; if (firing() && !pad.ax && !pad.ay) this.lunge(c.atk, this.auto(c.atk.range)); m.ang = this.sim.heroes[this.me].ang; } if (!(m.fire > now())) h.ang = m.ang; }
    // Le temps que l'hôte confirme, un sort lancé reste affiché comme utilisé.
    if (m.lock?.[1] > now()) h.cdS = Math.max(h.cdS, c.s.cd - .8); if (m.lock?.[2] > now()) h.sup = Math.min(h.sup, 20);
    const w = m.want; if (w) { m.want = null; if (now() < w.t) w.f(w.t); }
  }
  // Mon squelette géant, s'il est en vie (Nécromancien).
  giant() { for (const u of this.view.units.values()) if (u.own === this.me && u.hp > 0 && K[u.key].keep) return u; }
  cast(slot, ax, ay, until = now() + .3) {
    const h = this.view.heroes[this.me]; if (!h) return;
    if (slot === 2 && CLS[h.cls].u.k === 'giant' && this.giant()) { const lk = this.my.lock ||= {}; if (this.my.stop || this.my.dash || lk[2] > now() || !(this.view.step === P.FARM || this.view.step === P.FIGHT)) return; lk[2] = now() + .8; this.order(2, 0, 0); return snd(180, .4, 'sawtooth', .07, 60); }
    const s = slot === 1 ? CLS[h.cls].s : CLS[h.cls].u, lk = this.my.lock ||= {};
    if (now() < until && !this.my.stop && !(lk[slot] > now()) && (slot === 1 ? h.cdS < .3 : h.sup >= 100) && (this.my.dash || (slot === 1 && h.cdS > 0))) return void (this.my.want = { t: until, f: t => this.cast(slot, ax, ay, t) }); // appui un peu en avance : gardé
    if (this.my.stop || lk[slot] > now() || this.my.dash || (slot === 1 ? h.cdS > 0 : h.sup < 100) || !(this.view.step === P.FARM || this.view.step === P.FIGHT)) return snd(140, .1, 'sine', .06);
    if (s.k === 'guardfly') { // vers mon coéquipier, où que je vise
      const al = this.view.heroes.find((a, i) => i !== this.me && this.seats[i].team === this.seats[this.me].team && !(a.dead > 0) && !(a.fl & 128)), dx = al ? al.x - this.my.x : 0, dy = al ? al.y - this.my.y : 0, l = Math.hypot(dx, dy), k = al && l > .1 && l < s.range ? Math.max(.3, l - 1) / l / s.range : 0; ax = dx * k; ay = dy * k;
    } else if (!ax && !ay) { const r = (s.range || s.dist || 8), a = this.auto(r); ax = Math.cos(a.a) * a.d / r; ay = Math.sin(a.a) * a.d / r; }
    const a = ax || ay ? Math.atan2(ay, ax) : this.my.ang, m = this.my; m.ang = a; if (s.k === 'dash') m.dash = { a, v: 22, t: s.dist / 22 }; if (s.k === 'jump' || (s.k === 'guardfly' && (ax || ay))) { const d = Math.min(1, Math.hypot(ax, ay)) * s.range; m.dash = { a, v: d / .5, t: .5, T: .5, jump: 1 }; }
    if (slot === 1) h.cdS = s.cd; else h.sup = 0; lk[slot] = now() + .8; if (!this.host) { this.pose(h, a); if (s.k === 'shot') { h.r0 = CLS[h.cls].r; R.mineShot(h, s, a); } } this.order(slot, +ax.toFixed(3), +ay.toFixed(3)); snd(slot === 1 ? 420 : 260, .3, 'sawtooth', .06, slot === 1 ? 900 : 1200);
  }
  roll(until = now() + .3) {
    const h = this.view.heroes[this.me], m = this.my, st = this.view.step; if (h && !m.stop && now() < until && (m.dash || m.cdR > 0) && m.cdR < .3) return void (m.want = { t: until, f: t => this.roll(t) }); if (!h || m.stop || m.dash || m.cdR > 0 || st === P.INTRO || st === P.RESULT || st === P.END) return;
    const a = pad.mx || pad.my ? Math.atan2(pad.my, pad.mx) : m.ang; m.ang = a; m.fire = 0; m.cdR = ROLL.cd; m.dash = { a, v: ROLL.v, t: ROLL.t }; R.roll(h); this.order(5, +Math.cos(a).toFixed(3), +Math.sin(a).toFixed(3)); snd(300, .18, 'triangle', .07, 620);
  }
  auto(r) {
    const m = this.my, t = this.seats[this.me].team, V = this.view, L = [], add = (u, rr, hero) => L.push({ x: u.x, y: u.y, r: rr, hero });
    V.heroes.forEach((h, i) => { if (this.seats[i].team !== t && h.vis) add(h, CLS[h.cls].r, true); }); for (const u of V.units.values()) if (u.team !== t && u.hp > 0 && !(V.step === P.FIGHT && u.own < 0)) add(u, K[u.key].r, u.key === 'double');
    return autoAim(m.x, m.y, L, r) || { a: m.ang, d: r * .7 };
  }
  end() { for (const l of this.links.values()) l.end(); }
}

// ---------- commandes ----------
const pad = { mx: 0, my: 0, fire: false, tap: 0, ax: 0, ay: 0, aim: null, hold: null }, keys = new Set();
// Comme les sorts, l'attaque se vise doigt appuyé (pad.hold) et part quand on relâche. Elle reste demandée (pad.tap) jusqu'à ce qu'elle parte. pad.fire : tir continu, au clavier seulement.
const firing = () => pad.fire || now() < pad.tap, buzz = ms => { try { navigator.vibrate?.(ms); } catch {} };
// Le téléphone oublie parfois de dire qu'un doigt est levé (changement de manche, notification, geste du système) : un nouvel appui reprend toujours la main, et une commande que plus aucun doigt ne touche est relâchée.
const drops = []; let touched = []; const capture = (el, id) => { try { el.setPointerCapture(id); } catch {} }, dropAll = (lost = false) => { for (const [el, f] of drops) if (!lost || !touched.some(t => el.contains(t))) f(); };
for (const t of ['touchstart', 'touchend', 'touchcancel']) addEventListener(t, e => { touched = [...e.touches].map(t => t.target); setTimeout(() => dropAll(true), 60); }, { capture: true, passive: true });
function stick() {
  const z = $('stickZone'), s = $('stick'), k = s.firstElementChild; let id = null, ox, oy, r; const home = () => { s.style.left = s.style.top = ''; s.style.bottom = ''; k.style.transform = ''; };
  z.onpointerdown = e => { id = e.pointerId; capture(z, id); pad.mx = pad.my = 0; k.style.transform = ''; r = s.offsetWidth / 2; ox = Math.max(r * .9, e.clientX); oy = Math.min(innerHeight - r * .7, e.clientY); s.style.left = ox - r + 'px'; s.style.top = oy - r + 'px'; s.style.bottom = 'auto'; };
  z.onpointermove = e => { if (e.pointerId !== id) return; let x = e.clientX - ox, y = e.clientY - oy; const d = Math.hypot(x, y), m = r * .75; if (d > m) { x *= m / d; y *= m / d; if (d > m * 1.6) { ox += (e.clientX - ox) * (1 - m * 1.6 / d); oy += (e.clientY - oy) * (1 - m * 1.6 / d); s.style.left = ox - r + 'px'; s.style.top = oy - r + 'px'; } } k.style.transform = `translate(${x}px,${y}px)`; const f = Math.min(1, d / m); if (f < .18) pad.mx = pad.my = 0; else { const g = Math.min(1, f * 1.25); pad.mx = x / (d > m ? m : d) * g; pad.my = y / (d > m ? m : d) * g; } };
  const drop = () => { if (id === null) return; id = null; pad.mx = pad.my = 0; home(); }, up = e => { if (e.pointerId === id) drop(); }; drops.push([z, drop]); z.onlostpointercapture = up; addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function aimBtn(el, slot) { // slot 0 : attaque. Appui bref : vers l'ennemi le plus proche. Doigt glissé puis ramené au centre : annulé.
  const key = slot ? 'aim' : 'hold', R0 = () => innerHeight * .2; let id = null, sx, sy;
  drops.push([el, () => { if (id !== null) { id = null; pad[key] = null; } }]); el.onpointerdown = e => { id = e.pointerId; capture(el, id); sx = e.clientX; sy = e.clientY; pad[key] = { slot, x: 0, y: 0 }; e.preventDefault(); };
  el.onpointermove = e => { const a = pad[key]; if (e.pointerId !== id || !a) return; let x = (e.clientX - sx) / R0(), y = (e.clientY - sy) / R0(); const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } if (d < .22) x = y = 0; a.x = x; a.y = y; a.moved ||= d > .3; };
  addEventListener('pointerup', e => { if (e.pointerId !== id) return; id = null; const a = pad[key]; pad[key] = null; if (!a || !G || (a.moved && !a.x && !a.y)) return; if (slot) G.cast(slot, a.x, a.y); else { pad.ax = a.x; pad.ay = a.y; pad.tap = now() + .24 + Math.min(.9, (G.host ? G.sim.heroes[G.me].cdA : G.my.cdA) || 0); G.inT = 0; } });
  el.onpointercancel = el.onlostpointercapture = e => { if (e.pointerId !== id) return; id = null; pad[key] = null; };
}
stick(); aimBtn($('bA'), 0); aimBtn($('bS'), 1); aimBtn($('bU'), 2); $('bR').querySelector('svg').innerHTML = ICON.roll; $('bR').onpointerdown = e => { G?.roll(); buzz(8); e.preventDefault(); };
const keyMove = () => { const k = c => keys.has(c); let x = (k('KeyD') || k('ArrowRight') ? 1 : 0) - (k('KeyA') || k('ArrowLeft') ? 1 : 0), y = (k('KeyS') || k('ArrowDown') ? 1 : 0) - (k('KeyW') || k('ArrowUp') ? 1 : 0); const d = Math.hypot(x, y) || 1; pad.mx = x / d; pad.my = y / d; };
addEventListener('keydown', e => { if (!G || e.repeat || e.target.tagName === 'INPUT') return; keys.add(e.code); keyMove(); if (e.code === 'Space') { pad.fire = true; pad.ax = pad.ay = 0; e.preventDefault(); } if (e.code === 'KeyE') G.cast(1, 0, 0); if (e.code === 'KeyR') G.cast(2, 0, 0); if (e.code.startsWith('Shift')) G.roll(); if (e.code === 'KeyF' && !$('act').hidden) $('act').click(); });
addEventListener('keyup', e => { if (!keys.delete(e.code)) return; keyMove(); if (e.code === 'Space') pad.fire = false; }); addEventListener('blur', () => { keys.clear(); pad.mx = pad.my = 0; pad.fire = false; dropAll(); });
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());

// ---------- écrans ----------
const show = s => { $('info').hidden = true; for (const k of ['home', 'lobby', 'end']) $(k).hidden = k !== s; $('hud').hidden = s !== 'play'; $('labels').hidden = s !== 'play'; document.body.classList.toggle('play', s === 'play'); screenNow = s; }; let screenNow = 'home';
let bt; const banner = (a, b = '', t = 3) => { const e = $('banner'); e.firstElementChild.textContent = a; e.lastElementChild.textContent = b; e.classList.add('on'); clearTimeout(bt); bt = setTimeout(() => e.classList.remove('on'), t * 1000); }, toast = a => banner('', a, 3);
const mmss = t => { t = Math.max(0, Math.ceil(t)); return (t / 60 | 0) + ':' + String(t % 60).padStart(2, '0'); };
async function wide() { try { if (matchMedia('(pointer:coarse)').matches && !document.fullscreenElement) await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape'); } catch {} awake(true); }
// L'écran ne reste allumé que pendant une partie.
let wake, waking = false; async function awake(on) { if (!on) { const w = wake; wake = null; try { await w?.release(); } catch {} return; } if (waking || (wake && !wake.released)) return; waking = true; try { wake = await navigator.wakeLock?.request('screen'); } catch {} waking = false; if (!G || G.over) awake(false); }
document.addEventListener('visibilitychange', () => { R?.pace.calm(); if (document.hidden) hushAudio(); else if (G && !G.over) { awake(true); if (ac) wakeAudio(); } });

function begin(seats, o) { G?.end(); R.clear(); pad.aim = pad.hold = null; pad.tap = 0; $('banner').classList.remove('on'); $('shop').hidden = $('info').hidden = true; G = new Game(seats, o); hud = {}; $('roomCode').textContent = o.solo ? '' : 'Code ' + code; show('play'); if (ac) wakeAudio(); R.pace.renew(); R.resize(); }
const TXT = {
  farm: s => { banner(stageOf(s).farm, `Manche ${s + 1} : chasse, puis achète une classe au château`, 4); if (!s && !store.get('rddVise')) { store.set('rddVise', '1'); setTimeout(() => G && toast('Attaque : maintiens pour viser, relâche pour tirer'), 4200); } }, prep: () => { banner('Préparation', 'Dépense ton or au château', 1.5); const h = G.view.heroes[G.me]; if (h?.purse >= 500 && $('info').hidden) { $('shop').hidden = false; hud.shop = null; } }, battle: s => { $('info').hidden = $('shop').hidden = true; banner(stageOf(s).battle, 'Combat 2 contre 2, sans retour en jeu', 3.2); }, fight: () => banner('Combattez !', '', 1.2),
  won: w => { const m = G.seats[G.me].team; banner(w < 0 ? 'Égalité' : w === m ? 'Bataille gagnée !' : 'Bataille perdue', w < 0 ? '' : w === m ? 'Votre cheval de bois part à l\'attaque' : 'Un cheval de bois arrive : défendez votre Cœur', 3.6); tune(w === m ? [523, 659, 784, 1046] : [392, 330, 262]); },
  horse: t => { if (G.view.step !== P.RESULT) toast(t === G.seats[G.me].team ? 'Votre cheval de bois avance sur la route' : 'Un cheval de bois ennemi arrive !'); }, end: () => {},
  boss: () => { banner(K.boss.n + ' est là !', 'Au centre de la carte : l\'équipe qui le tue gagne +25 % de dégâts pendant 2 min', 4.5); tune([196, 185, 175, 165], .16); },
  bossDead: t => { const mine = t === G.seats[G.me].team; banner(mine ? 'Colosse vaincu !' : 'Les ' + TEAM_NAME[t] + ' ont tué le Colosse', (mine ? 'Ton équipe a' : 'Ils ont') + ' +25 % de dégâts pendant 2 min', 4); tune(mine ? [523, 659, 784, 1046] : [392, 330, 262]); },
};
let hud = {}; const set = (k, v, f) => { if (hud[k] !== v) { hud[k] = v; f(v); } };
function events() {
  const V = G.view; for (const e of V.events.splice(0)) {
    const [, k, a, b] = e; if (R.event(e, V, G.me)) continue; if (k === 'k' && a === G.me) buzz([60, 40, 90]); else if (k === 'd' && a === G.me && b > V.heroes[a]?.mhp * .1) buzz(25);
    if (k === 'm') { TXT[a]?.(b); if (a === 'farm' || a === 'battle') tune([392, 523]); } else if (k === 'v' && a === G.me) snd(220, .1, 'triangle', .1, 90); else if (k === 's') { if (Math.hypot(e[3] - R.look.x, e[4] - R.look.z) < 11) snd(520 + e[8] * 30, .09, 'square', .022, 260, 'shot'); } else if (k === 'd' && a === G.me) snd(150, .12, 'sawtooth', .07, 70); else if (k === 'd' && e[4] === G.me) snd(300, .05, 'square', .025, 180, 'hit'); else if (k === 'g' && e[5] === G.me) snd(880, .1, 'square', .03, 1320); else if (k === 'u' && a === G.me) tune([659, 880], .08); else if (k === 'c' && a === G.me) { tune([523, 659, 784], .08); banner(CLS[b].n + ' !', CLS[b].role, 2.4); $('info').hidden = $('shop').hidden = true; } else if (k === 'c' && G.seats[a].team === G.seats[G.me].team) { toast(`${G.seats[a].name} devient ${CLS[b].n}` + (e[4] ? ` : ${CLS[b].cost} or` : '')); } else if (k === 'b' && G.seats[a].team === G.seats[G.me].team) { tune([600, 900], .07); toast(`${a === G.me ? '' : G.seats[a].name + ' : '}${SHOP[b].n} niveau ${e[4]} pour l'équipe`); hud.shop = null; }
  }
}
function paint() {
  const V = G.view, h = V.heroes[G.me]; if (!h) return; const c = CLS[h.cls], s = G.seats[G.me], T = V.g[s.team], st = V.step;
  set('pic', h.cls, v => { $('mePic').src = pics[s.team][v]; $('hud').style.setProperty('--team', TEAM[s.team]); $('mePic').style.borderColor = RANK_COL[rankOf(v)]; ['bA', 'bS', 'bU'].forEach((b, i) => $(b).querySelector('svg').innerHTML = ICON[ICONS[v][i]]); });
  set('nom', c.n + (h.souls ? ` · ${h.souls} âme${h.souls > 1 ? 's' : ''}` : ''), v => $('meName').textContent = v);
  set('xp', h.lvl + '|' + h.xp, () => { $('xp').firstElementChild.style.width = h.xp + '%'; $('xp').lastElementChild.textContent = h.lvl >= LV_MAX ? 'Niveau max' : 'Niveau ' + h.lvl; }); set('gold', h.purse, v => $('purse').querySelector('b').textContent = v);
  for (const t of [0, 1]) { const H = V.units.get(4 + t), f = H ? Math.ceil(H.hp / H.mhp * 100) : 0; set('h' + t, f + '|' + V.g[t][0], () => { const e = document.querySelector('.h' + t); e.firstElementChild.style.width = f + '%'; e.lastElementChild.textContent = f + ' %' + (V.g[t][0] ? ' · ' + '★'.repeat(V.g[t][0]) : ''); }); }
  set('clk', mmss(V.left), v => { $('clock').firstElementChild.textContent = v; $('clock').classList.toggle('hurry', V.left < 10); }); set('stg', V.stage + '|' + st, () => $('clock').lastElementChild.textContent = ['Prêts ?', `Farm · manche ${V.stage + 1}`, 'Préparation', 'Combat 2v2', 'Combat 2v2', 'Combat 2v2', '', 'Fin'][st]);
  h.cdS = Math.max(0, h.cdS); set('cd', Math.ceil(h.cdS), v => { $('bS').lastElementChild.textContent = v || ''; $('bS').classList.toggle('wait', v > 0); }); set('cdf', Math.round((1 - h.cdS / c.s.cd) * 25) * 4, v => $('bS').firstElementChild.style.setProperty('--f', v >= 100 ? 0 : v)); const pet = c.u.k === 'giant' && G.giant(); set('sup', (pet ? 'g' : '') + (pet ? Math.ceil(pet.hp / pet.mhp * 100) : h.sup), v => { $('bU').firstElementChild.style.setProperty('--f', pet ? v.slice(1) : v); $('bU').classList.toggle('give', !!pet); $('bU').classList.toggle('on', !pet && v >= 100); }); // squelette géant en vie : le bouton montre sa vie
  const cr = G.my.cdR || 0; set('cr', Math.ceil(cr), v => { $('bR').lastElementChild.textContent = v || ''; $('bR').classList.toggle('wait', v > 0); }); set('crf', Math.round((1 - cr / ROLL.cd) * 25) * 4, v => $('bR').firstElementChild.style.setProperty('--f', v >= 100 ? 0 : v));
  set('buff', T[5], v => { $('buff').hidden = !v; $('buff').textContent = '+25 % dégâts ' + mmss(v); });
  set('dead', h.dead > 0 ? 'Retour dans ' + Math.ceil(h.dead) : h.fl & 128 && st === P.FIGHT ? 'Éliminé : ton équipe continue' : '', v => $('deadMsg').textContent = v);
  // Au château : bouton de la boutique
  const home = st === P.PREP || (st !== P.END && (st < P.INTRO || st > P.RESULT) && !h.dead && Math.abs(h.x - (s.team ? HEART_X : -HEART_X)) < 10 && Math.abs(h.y) < 8), open = !$('shop').hidden; if (open && !home) $('shop').hidden = true;
  atCastle = home; set('act', home && !open, v => { const a = $('act'); a.hidden = !v; a.innerHTML = 'Boutique<small>Classes et améliorations</small>'; a.onclick = () => { $('shop').hidden = false; hud.shop = null; }; });
  if (!$('info').hidden) set('sheet', [sheetI, h.purse, T[1], T[5] > 0, h.cls, h.has, h.lvl, home].join(), () => sheet(sheetI));
  if (!$('shop').hidden) set('shop', T.slice(0, 5).join() + '|' + h.purse + '|' + st + '|' + h.cls, () => { const up = CLS.map((c, i) => i).filter(i => CLS[i].rk > rankOf(h.cls) && !(h.has >> i & 1) && CLS[i].cost <= h.purse).sort((a, b) => CLS[b].cost - CLS[a].cost || (a * 7 + G.id.charCodeAt(0) + G.me) % 5 - (b * 7 + G.id.charCodeAt(0) + G.me) % 5)[0]; // à prix égal, la proposition change d'une partie à l'autre
    const S = $('shop'); S.innerHTML = `<h2><span><i class="coin"></i> ${h.purse} or pour toi</span><button class="x">Fermer</button></h2><div class="two">${up === undefined ? '' : `<button class="it up"><img src="${pics[s.team][up]}" alt=""><div>Devenir ${CLS[up].n}<small>Rang ${RANKS[CLS[up].rk]} · ${CLS[up].cost} or</small></div></button>`}<button class="it cl"><img src="${pics[s.team][h.cls]}" alt=""><div>${up === undefined ? 'Changer de classe' : 'Autres classes'}<small>${CLS.length - 1} classes, du rang C au rang S</small></div></button></div><div class="two">` + SHOP.map((it, i) => { const l = T[1 + i], p = priceOf(i, l), no = !p || h.purse < p || (i === 3 && st !== P.FARM); return `<button class="it" data-i="${i}" ${no ? 'disabled' : ''}><svg viewBox="0 0 24 24">${ICON[it.ic]}</svg><div>${it.n}${l ? ' ' + l : ''}<small>${i === 3 && st === P.PREP ? 'Pendant le farm seulement' : it.d}</small></div><b>${p ? p + ' or' : 'Max'}</b></button>`; }).join('') + '</div>'; S.querySelector('.x').onclick = () => { S.hidden = true; }; const ub = S.querySelector('.up'); if (ub) ub.onclick = () => { ub.disabled = true; G.order(4, up); }; S.querySelector('.cl').onclick = () => { S.hidden = true; sheet(h.cls); }; for (const b of S.querySelectorAll('.it[data-i]')) b.onclick = () => G.order(3, +b.dataset.i); });
  const L = G.links.get(G.hostId); set('net', G.solo ? '' : G.host ? 'Hôte' : now() - G.heard > 1.5 ? 'Connexion…' : L?.open ? 'Direct' : 'Relais', v => netT = v);
  set('fps', netT + (netT && ' · ') + Math.round(1000 / R.pace.ft / 5) * 5 + ' i/s · ×' + R.pace.pr.toFixed(1), v => $('net').textContent = v);
}
let netT = '', mapBg; function minimap() {
  const c = $('map'), off = G.view.step >= P.INTRO && G.view.step <= P.RESULT; c.style.visibility = off ? 'hidden' : ''; if (off) return; const x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.imageSmoothingEnabled = false; if (!mapBg) { mapBg = document.createElement('canvas'); mapBg.width = 200; mapBg.height = 136; const b = mapBg.getContext('2d'); for (let r = 0; r < MAP_ROWS; r++) for (let q = 0; q < COLS; q++) { const v = grid[r * COLS + q], n = r < 12, s = r > 21; b.fillStyle = v === 1 ? (n ? '#237a45' : s ? '#3b2a38' : '#8d8577') : v === 3 ? (s ? '#ff8a1f' : '#4fc8f0') : n ? '#6fcf6a' : s ? '#8f6a72' : r > 15 && r < 18 ? '#e9c98f' : '#a4e066'; b.fillRect(q * 4, r * 4, 4, 4); } }
  x.drawImage(mapBg, 0, 0); const V = G.view, dot = (u, r, col, edge = '#1b1330') => { x.fillStyle = edge; x.beginPath(); x.arc((u.x + 50) * 2, (u.y + 34) * 2, r + 1.6, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc((u.x + 50) * 2, (u.y + 34) * 2, r, 0, 7); x.fill(); }; 
  for (const u of V.units.values()) { const k = K[u.key]; if (u.key === 'boss') dot(u, 7, '#ff2f3f', '#fff'); else if (u.team === 2) { if (k.rk && !k.extra) dot(u, 1.6 + k.rk, RANK_COL[k.rk]); } else if (u.key === 'coeur') dot(u, 6, TEAM[u.team]); else if (u.key === 'double') { if (u.team !== G.seats[G.me].team) dot(u, 4.5, TEAM[u.team]); } else if (k.army) dot(u, u.key === 'cheval' ? 6 : 2, TEAM[u.team]); } V.heroes.forEach((h, i) => { const mine = G.seats[i].team === G.seats[G.me].team; if (!h.dead && (mine || h.vis)) dot(h, 4.5, TEAM[G.seats[i].team], i === G.me ? '#fff' : undefined); });
}
function finish() {
  if (!G.solo) mem.drop(); G.over = true; G.overT = now(); pad.fire = false; pad.hold = null; pad.tap = 0; $('info').hidden = $('shop').hidden = true; const V = G.view, w = V.p[3], m = G.seats[G.me].team; tune(w === m ? [523, 659, 784, 1046, 1318] : [440, 392, 330, 262]);
  $('endTitle').textContent = w < 0 ? 'Égalité' : w === m ? 'Victoire !' : 'Défaite'; const f = [0, 1].map(t => { const H = V.units.get(4 + t); return H ? Math.ceil(H.hp / H.mhp * 100) : 0; }); $('endWhy').textContent = `Cœur des Bleus : ${f[0]} %. Cœur des Rouges : ${f[1]} %.`;
  const best = (k, min = 1) => { let b = -1, v = min - 1; V.heroes.forEach((h, i) => { if (h[k] > v) { v = h[k]; b = i; } }); return b; }, ti = ['', '', '', '']; [[best('gold'), 'Roi du Butin'], [best('dmgOut'), 'Démolisseur'], [best('k'), 'Terreur de l\'arène']].forEach(([i, t]) => { if (i >= 0) ti[i] ||= t; });
  const T = $('endTable'); T.innerHTML = '<div class="hd"><span></span><span>Joueur</span><span>Niveau</span><span>K.-O.</span><span>Dégâts</span><span>Or</span></div>'; [...V.heroes].sort((a, b) => G.seats[a.id].team - G.seats[b.id].team || b.dmgOut - a.dmgOut).forEach(h => { const d = document.createElement('div'); if (G.seats[h.id].team) d.className = 'r'; d.innerHTML = `<img src="${pics[G.seats[h.id].team][h.cls]}" alt=""><span></span><span>${h.lvl}</span><span>${h.k}/${h.d}</span><span>${Math.round(h.dmgOut / 1000)}k</span><span>${h.gold}</span>`; const n = d.children[1]; n.textContent = G.seats[h.id].name; if (ti[h.id]) { const s = document.createElement('small'); s.textContent = ti[h.id]; n.append(s); } T.append(d); });
  setTimeout(() => { if (G?.over) { awake(false); show('end'); endButtons(); } }, 1800);
}
const endButtons = () => { const ok = G?.solo || (room && isHost()); $('again').hidden = !ok; };

// ---------- salon ----------
const everyone = () => [...(me.j === null ? [] : [me]), ...peers.values()].sort((a, b) => a.j - b.j || (a.id < b.id ? -1 : 1)), isHost = () => everyone()[0] === me;
function seating() { // Même calcul sur chaque téléphone : chacun va dans l'équipe voulue s'il y a de la place.
  const t = [[], []]; everyone().slice(0, 4).forEach((p, i) => { let k = p.want === 0 || p.want === 1 ? p.want : t[0].length <= t[1].length ? 0 : 1; if (t[k].length > 1) k = 1 - k; t[k].push(p); }); return t;
}
function seatsNow() { const t = seating(), b = BOTS.slice().sort(() => Math.random() - .5), out = []; for (const k of [0, 1]) for (let i = 0; i < 2; i++) { const p = t[k][i]; out.push(p ? { pid: p.id, name: p.name, team: k, human: 1 } : { pid: 'bot' + out.length, name: b.pop(), team: k, human: 0 }); } return out; }
// Dernière partie gardée dans le téléphone : { c: code, id: mon numéro, t: dernier signe de vie, live: page encore ouverte }. Le même numéro rend la même place et le même personnage.
const mem = { get() { try { const l = JSON.parse(store.get('rddLast')); return l && /^[A-Z]{4}$/.test(l.c) && typeof l.id === 'string' && Date.now() - l.t < 36e5 ? l : null; } catch { return null; } }, keep(live = 1) { if (room && me.j !== null && !G?.over) store.set('rddLast', JSON.stringify({ c: code, id: me.id, t: Date.now(), live })); }, drop() { store.set('rddLast', ''); } };
async function rejoin(c) {
  const l = mem.get(); if (l && l.c === c && l.id !== me.id) { let free = !l.live; const w = 4500 - (Date.now() - l.t); if (!free) { if (w > 0) { $('homeMsg').textContent = 'Retour dans la partie…'; await new Promise(r => setTimeout(r, w)); } free = mem.get()?.t === l.t; } // un autre onglet y joue encore : je suis un nouveau joueur
    if (screenNow !== 'home' || room) return; if (free) { me.id = l.id.slice(0, 20); sess.set('rddId', me.id); } }
  $('homeMsg').textContent = ''; enter(c, false);
}
function home() { const l = window.RDD_SOLO ? null : mem.get(), b = $('resume'); b.hidden = !l; if (l) { b.textContent = 'Revenir dans la partie ' + l.c; b.onclick = () => { saveName(); rejoin(l.c); }; if (!$('code').value) $('code').value = l.c; } show('home'); }
let joinT, beatT = 0, seatLook = '';
function enter(c, host) {
  leave(); code = c; peers = new Map(); me.want = null; me.j = host ? 0 : null; sess.set('rddRoom', c); const arrive = now();
  room = new Room(c, me.id, receive, ok => { if (ok && room) { room.send({ t: 'q' }); if (me.j !== null) say(); else if (!joinT) joinT = setTimeout(settle, 1500); } paintLobby(); });
  const settle = () => { joinT = null; if (!room || me.j !== null) return; if (!room.connected) return void (joinT = setTimeout(settle, 800)); if (!peers.size && now() - arrive < 6) { room.send({ t: 'q' }); return void (joinT = setTimeout(settle, 1000)); } me.j = Math.max(-1, ...[...peers.values()].map(p => p.j)) + 1; say(); paintLobby(); };
  try { history.replaceState(null, '', '#' + c); } catch {} $('codeBig').textContent = c; const q = qrcode(0, 'M'); q.addData(link()); q.make(); $('qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); show('lobby'); paintLobby();
}
const link = () => location.href.split('#')[0].split('?')[0] + '#' + code;
function leave() { mem.keep(0); clearTimeout(joinT); joinT = null; if (room) { room.send({ t: 'bye' }); const r = room; setTimeout(() => r.close(), 200); room = null; } G?.end(); G = null; awake(false); peers = new Map(); me.j = null; }
function say() { if (!room || me.j === null) return; beatT = now(); mem.keep(); const m = { t: 'p', n: me.name, j: me.j, w: me.want }; if (G && G.host && !G.over) m.go = { g: G.id, ep: G.ep, s: G.seats }; room.send(m); }
const okSeats = s => Array.isArray(s) && s.length === 4 && s.every(q => q && typeof q.pid === 'string' && (q.team === 0 || q.team === 1)) ? s.map(q => ({ pid: q.pid.slice(0, 20), name: clean(q.name), team: q.team, human: q.human ? 1 : 0 })) : null;
function receive(m) {
  const id = m.f; if (m.t === 'q') return say(); if (m.t === 'bye' || m.t === 'away') { if (m.t === 'bye') peers.delete(id); else if (peers.has(id)) peers.get(id).seen = now() - 4; if (G?.host) { const h = G.sim.heroes[G.seats.findIndex(s => s.pid === id)]; if (h) h.seen = -9; } // un bot prend le relais tout de suite
    if (G?.hostId === id && !G.host) G.heard = Math.min(G.heard, now() - 5); return paintLobby(); } const p = peers.get(id); if (p) p.seen = now();
  if (m.t === 'p') {
    if (!p && peers.size > 10) return; peers.set(id, { id, name: clean(m.n), j: Math.max(0, +m.j || 0), want: m.w, seen: now() }); if (!p) { say(); if (screenNow === 'lobby') snd(520, .12, 'triangle', .1, 780); if (G?.host && !G.over) newcomer(id); }
    if (m.go) onGo(m.go, id); return paintLobby();
  }
  if (m.t === 'go') return onGo(m, id); if (m.t === 'rtc') { if (m.to === me.id && G && m.g === G.id) { if (G.host && !G.links.has(id)) return; G.links.get(id)?.got(m); } return; } if (G) G.got(m, id);
}
function onGo(m, f) {
  const s = okSeats(m.s); if (!s || typeof m.g !== 'string') return; if (G && G.id === m.g) { const c = JSON.stringify(s) !== JSON.stringify(G.seats) && f === G.hostId; if (c) { G.seats = s; G.me = s.findIndex(q => q.pid === me.id); } G.adopt({ ep: +m.ep || 1, s }, f); if (G.me < 0) { G.end(); G = null; show('lobby'); paintLobby(); } return; } // ma place a été prise pendant mon absence : retour au salon
  if (G && G.host && !G.over) return; if (doneId === m.g || !s.some(q => q.pid === me.id)) return; begin(s, { id: m.g, ep: +m.ep || 1, host: false, hostId: f }); wide();
} let doneId;
function newcomer(id) { // Quelqu'un arrive ou revient pendant la partie : il reprend sa place, ou celle d'un bot.
  const p = peers.get(id); let s = G.seats.find(q => q.pid === id); if (!s) { s = G.seats.find(q => !q.human) || G.seats.find(q => q.human && q.pid !== me.id && !peers.has(q.pid)); if (!s) return; s.pid = id; s.name = p.name; s.human = 1; } const h = G.sim.heroes[G.seats.indexOf(s)]; h.inp = null; h.inN = 0; h.tp = (h.tp + 1) % 1000; G.links.get(id)?.end(); G.links.delete(id); G.link(id); say();
}
function launch() { const s = seatsNow(), id = rid(6), o = { id, ep: 1, host: true, hostId: me.id }; room.send({ t: 'go', g: id, ep: 1, s }); setTimeout(() => room?.send({ t: 'go', g: id, ep: 1, s }), 350); begin(s, o); say(); wide(); }
function soloPlay() { leave(); const b = BOTS.slice().sort(() => Math.random() - .5); begin([{ pid: me.id, name: me.name, team: 0, human: 1 }, ...[0, 1, 1].map((team, i) => ({ pid: 'b' + i, name: b[i], team }))], { id: rid(6), host: true, hostId: me.id, solo: true }); wide(); }
function goTeam(k) { if (me.j === null || seating()[k].length > 1) return; me.want = k; say(); snd(520, .1, 'triangle', .08, 780); paintLobby(); }
function paintLobby() {
  if (screenNow === 'end') endButtons(); if (screenNow !== 'lobby') return; const t = seating(), all = everyone(), full = me.j !== null && all.indexOf(me) > 3, host = isHost(), mine = me.j === null || full ? -1 : t[0].includes(me) ? 0 : 1;
  if (mine >= 0 && me.want !== mine) { me.want = mine; say(); } // ma place est retenue : elle ne bouge plus quand un autre change d'équipe
  const look = JSON.stringify([mine, t.map(l => l.map(p => [p.id, p.name]))]); // ne redessine que si ça change, pour ne pas perdre un appui
  if (look !== seatLook || !$('t0').firstChild) for (const k of [0, 1]) $('t' + k).replaceChildren(...[0, 1].map(i => { const p = t[k][i], li = document.createElement('li'), im = document.createElement('img'), s = document.createElement('span'), q = document.createElement('small'); im.alt = ''; if (p) { im.src = pics[k][0]; s.textContent = p.name; q.textContent = p === me ? 'Toi' : TEAM_NAME[k]; s.append(q); li.append(im, s); } else { li.className = 'free'; s.textContent = 'Bot'; q.textContent = 'Place libre'; if (mine === 1 - k) { li.className = 'free go'; li.setAttribute('role', 'button'); li.tabIndex = 0; s.textContent = 'Place libre'; q.textContent = 'Touche pour venir ici'; li.onclick = () => goTeam(k); li.onkeydown = e => { if (e.key === 'Enter') goTeam(k); }; } s.append(q); li.append(s); } return li; }));
  seatLook = look; $('start').hidden = !host || full || !room?.connected; $('swap').hidden = mine < 0 || t[1 - mine].length > 1; $('status').textContent = !room?.connected ? 'Connexion en cours…' : me.j === null ? 'Recherche de la partie…' : full ? 'La partie est complète.' : host ? (all.length < 2 ? (me.j ? 'Personne ici : vérifie le code ou attends.' : 'Invite tes amis avec le code ou le QR code.') : all.length + ' joueurs. Lance quand vous êtes prêts.') : all[0].name + ' lance la partie.';
}
addEventListener('pagehide', () => { mem.keep(0); room?.send({ t: 'bye' }); });
// Appel, notification, autre appli : l'hôte passe la main tout de suite au lieu de figer la partie des autres.
document.addEventListener('visibilitychange', () => { if (document.hidden) { dropAll(); pad.fire = false; pad.aim = pad.hold = null; pad.tap = pad.mx = pad.my = 0; if (G && !G.solo && !G.over) room?.send({ t: 'away' }); } else { room?.send({ t: 'q' }); fresh(); } });
// Une nouvelle version est en ligne : l'accueil se recharge tout seul, pour que tout le monde ait la même.
async function fresh() {
  if (window.RDD_SOLO || screenNow !== 'home' || room || document.activeElement?.tagName === 'INPUT') return; const V = /game\.js\?v=(\w+)/, cur = document.querySelector('script[src*="game.js"]')?.src.match(V)?.[1];
  try { const v = (await (await fetch(location.pathname + '?t=' + Date.now(), { cache: 'no-store' })).text()).match(V)?.[1]; if (v && cur && v !== cur && sess.get('rddMaj') !== v && screenNow === 'home' && !room && document.activeElement?.tagName !== 'INPUT') { sess.set('rddMaj', v); location.replace(location.pathname + '?maj=' + v + location.hash); } } catch {}
}
// ---------- menus ----------
$('upright').onclick = () => document.body.classList.add('up');
const saveName = () => { me.name = clean($('name').value); store.set('rddName', me.name); };
$('create').onclick = () => { saveName(); enter(Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPRSTUVWXYZ'[Math.random() * 23 | 0]).join(''), true); };
$('join').onclick = () => { saveName(); const c = $('code').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 4) return void ($('homeMsg').textContent = 'Le code a 4 lettres.'); $('homeMsg').textContent = ''; rejoin(c); };
$('solo').onclick = () => { saveName(); soloPlay(); }; $('back').onclick = () => { leave(); clearHash(); home(); }; $('swap').onclick = () => goTeam(seating()[0].includes(me) ? 1 : 0); $('start').onclick = launch;
$('share').onclick = async () => { try { if (navigator.share) await navigator.share({ title: 'Royaumes des Dômes Mini', url: link() }); else { await navigator.clipboard.writeText(link()); $('share').textContent = 'Lien copié'; } } catch {} };
$('again').onclick = () => { if (G?.solo) soloPlay(); else launch(); }; $('endHome').onclick = () => { leave(); clearHash(); home(); }; let q0 = 0; $('quit').onclick = () => { if (now() - q0 < 3) { leave(); clearHash(); home(); } else { q0 = now(); toast('Touche encore ✕ pour quitter la partie'); } };
const clearHash = () => { sess.set('rddRoom', ''); try { history.replaceState(null, '', location.pathname + location.search); } catch {} };
// Fiche des classes : ce que fait chaque attaque, avec les chiffres du moment pour ma classe.
const secs = v => String(v).replace('.', ',') + ' s';
function facts(s, mul, slot) {
  const o = []; if (s.dmg) o.push(Math.round(s.dmg * mul) + ' dégâts' + (s.count ? ' par ' + (s.unit || 'flèche') : s.bombs ? ' par bombe' : '')); if (s.back && s.k !== 'revive') o.push('renaît avec ' + Math.round(s.back * 100) + ' % de la vie'); if (s.dps) o.push(Math.round(s.dps * mul) + ' dégâts par seconde pendant ' + secs(s.t));
  if (s.boom) o.push('puis ' + Math.round(s.dmg * s.boom * mul) + ' au retour'); if (s.shield) o.push('bouclier de ' + Math.round(s.shield * mul) + ' pendant ' + secs(s.t)); if (s.k === 'rampart' || s.k === 'golem') o.push('dure ' + secs(s.t));
  if (s.k === 'giant') o.push(Math.round(K[s.pet].hp * mul) + ' de vie, ' + Math.round(K[s.pet].dmg * mul) + ' dégâts par coup');
  if (s.combo) o.push('lame de vent : ' + Math.round(s.combo.dmg * mul)); if (s.hits) o.push(s.hits + ' coups');
  if (s.heal) o.push('soin de ' + Math.round(s.heal * 100) + ' % de la vie' + (s.k === 'drain' ? ' par ennemi touché' : '')); if (s.steal) o.push('rend ' + Math.round(s.steal * 100) + ' % des dégâts en vie'); if (s.stun) o.push('étourdit ' + secs(s.stun)); o.push(slot === 0 ? 'toutes les ' + secs(s.cd) : slot === 1 ? 'recharge : ' + secs(s.cd) : 'se charge en touchant les ennemis'); const t = o.join(' · '); return t[0].toUpperCase() + t.slice(1);
}
let sheetI = 0, atCastle = false;
function sheet(i) {
  const g = G && screenNow === 'play' ? G : null, h = g?.view.heroes[g.me], mine = h?.cls === i, tm = h ? g.seats[g.me].team : 0, T = h && g.view.g[tm], mul = mine ? (1 + LV_UP * (h.lvl - 1)) * (1 + UP_BONUS * T[1]) * (T[5] ? 1 + BOSS.bonus : 1) : 1, c = CLS[i], I = $('info'); sheetI = i;
  const got = k => h ? h.has >> k & 1 : k === 0, price = k => got(k) ? '✓' : CLS[k].cost, buy = !h ? '' : mine ? '<button class="buy" disabled>Ta classe</button>' : !atCastle ? `<button class="buy" disabled>${got(i) ? 'Déjà à toi' : c.cost + ' or'}<small>À choisir au château</small></button>` : got(i) ? '<button class="buy">Choisir<small>Déjà payée</small></button>' : h.purse < c.cost ? `<button class="buy" disabled>${c.cost} or<small>Il manque ${c.cost - h.purse} or</small></button>` : `<button class="buy">Acheter<small>${c.cost} or</small></button>`;
  I.innerHTML = `<div class="box"><h2><span>${c.n} <small>Rang ${RANKS[c.rk]} · ${c.role} · ${c.hp} de vie au niveau 1</small></span>${h ? `<span class="gold"><i class="coin"></i> ${h.purse}</span>` : ''}<button class="x">Fermer</button></h2><div class="side"><div class="all">` + BY_RANK.map((l, r) => `<span style="color:${RANK_COL[r]}">${RANKS[r]}</span>` + l.map((k, j) => `<button data-i="${k}" ${j % 5 ? '' : 'style="grid-column:2"'} aria-label="${CLS[k].n}" class="${k === i ? 'on' : ''}${h && !got(k) && h.purse < CLS[k].cost ? ' far' : ''}"><img src="${pics[tm][k]}" alt=""><b>${price(k)}</b></button>`).join('')).join('') + `</div>${buy}</div><div>` + [['Attaque', c.atk, '#ff5340'], ['Sort', c.s, '#3f8fff'], ['Super', c.u, '#6b5a9a']].map(([t, s, col], j) => `<div class="mv"><i style="background:${col}"><svg viewBox="0 0 24 24">${ICON[ICONS[i][j]]}</svg></i><div><b>${t} : ${s.n}</b><small>${s.d}</small><em>${facts(s, mul, j)}</em></div></div>`).join('') + '</div></div>';
  I.hidden = false; I.querySelector('.x').onclick = () => { I.hidden = true; }; for (const b of I.querySelectorAll('.all button')) b.onclick = () => sheet(+b.dataset.i); const b = I.querySelector('.buy:not(:disabled)'); if (b) b.onclick = () => { b.disabled = true; G.order(4, i); };
}
$('info').onclick = e => { if (e.target === $('info')) $('info').hidden = true; }; $('infoBtn').onclick = () => sheet(0); $('mePicB').onclick = () => { const h = G?.view.heroes[G.me]; if (h) sheet(h.cls); };
function picker() { $('pick').replaceChildren(...BY_RANK.flat().map(i => { const b = document.createElement('button'); b.innerHTML = `<img src="${pics[0][i]}" alt="${CLS[i].n}">`; b.onclick = () => sheet(i); return b; })); }

// ---------- boucle ----------
// En partie, une image sur deux suffit sur un écran de 120 Hz : 60 par seconde, pour deux fois moins de batterie.
// Dans les menus, rien ne bouge : 10 passages par seconde suffisent.
let last = now(), slowT = 0, lastTs = -99, drawT = 0, mapTurn = false; const tall = matchMedia('(orientation:portrait)');
const playing = () => G && !$('hud').hidden, next = () => playing() || document.hidden ? requestAnimationFrame(loop) : setTimeout(loop, 100);
function loop(ts = performance.now()) {
  next(); if (ts - lastTs < 10) return; lastTs = ts; const t = now(), dt = Math.min(.1, t - last); last = t; slowT += dt; const tick = slowT >= .1; if (tick) { slowT = 0; if (!playing()) { R.warm(); if (t - sndT > 10) hushAudio(); } else if (G.view.step === P.COUNT || G.view.step === P.INTRO) R.warm(); }
  if (room && tick) { if (t - beatT > 1) { say(); if (G?.host && !G.over && !G.solo) for (const p of everyone()) if (p !== me && !G.seats.some(q => q.pid === p.id)) newcomer(p.id); } for (const [id, p] of peers) if (t - p.seen > 8) { peers.delete(id); paintLobby(); } }
  if (G?.host && G.over && !G.solo && t - G.overT < 6) G.broadcast(t); // un invité en retard voit quand même la fin
  if (!G || $('hud').hidden) return; G.tick(dt); if (!G) return; const V = G.view, h = V.heroes[G.me]; if (!h) return; events(); let aim = null;
  const held = pad.aim || pad.hold; if (held && !(h.dead > 0)) { const c = CLS[h.cls], s = [c.atk, c.s, c.u][held.slot], r = s.range || s.dist || s.r || 2; let x = held.x, y = held.y; const self = ['guard', 'titan', 'golem', 'guardfly', 'revive', 'decoy', 'mirage', 'giant', 'stealth', 'nova', 'taunt', 'wall', 'sum', 'rage', 'whirl', 'drain', 'dome', 'judge', 'rebirth', 'rewind', 'parry', 'blink', 'reap'].includes(s.k); if (self) aim = { x: h.x, y: h.y, r: s.r || 1.6 }; else { if (!x && !y) { const a = G.auto(r); x = Math.cos(a.a) * a.d / r; y = Math.sin(a.a) * a.d / r; } const a = Math.atan2(y, x), d = Math.min(1, Math.hypot(x, y)) * r; aim = ['zone', 'jump', 'meteor', 'barrage', 'portal', 'hole'].includes(s.k) ? { x: h.x + Math.cos(a) * d, y: h.y + Math.sin(a) * d, r: s.r, a, len: d, w: .25 } : { a, len: r, w: s.k === 'melee' ? 1.6 : (s.count || 1) > 1 ? 2.2 : s.k === 'hook' ? s.w : 1 }; } }
  // Boutique ouverte ou retour au château attendu : 30 images par seconde suffisent. Derrière « Tourne ton téléphone », aucune.
  drawT += dt; const quiet = !$('shop').hidden || !$('info').hidden || (h.dead > 0 && V.step === P.FARM), veiled = tall.matches && !document.body.classList.contains('up');
  if (veiled) drawT = 0; else if (!quiet || drawT > .03) { if (quiet) R.pace.calm(.5); R.frame(V, G.me, G.seats, Math.min(.1, drawT), aim); drawT = 0; } if (tick) { paint(); if (mapTurn = !mapTurn) minimap(); } if (V.step === P.END && !G.over) { doneId = G.id; finish(); }
}
(async () => {
  try { await document.fonts?.load('20px Lilita'); } catch {}
  try { R = new Render($('c'), $('labels')); pics = [0, 1].map(t => R.portraits(CLS.length, t)); } catch (e) { $('load').textContent = 'Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari à jour.'; console.error(e); return; }
  $('name').value = me.name; picker(); const c = location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g, ''); if (c.length === 4) { $('code').value = c; $('join').classList.add('big'); $('homeMsg').textContent = 'Écris ton pseudo, puis « Rejoindre ».'; } if (window.RDD_SOLO) { $('create').hidden = $('joinRow').hidden = true; $('solo').className = 'big'; }
  $('load').remove(); home(); loop(); if (c.length === 4 && sess.get('rddRoom') === c) enter(c, false); else fresh(); // page rechargée en pleine partie : on y revient seul
  if (['localhost', '127.0.0.1'].includes(location.hostname)) window.__g = { get G() { return G; }, R, me, pad, get peers() { return peers; } };
})();
