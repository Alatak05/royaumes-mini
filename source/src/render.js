import { Pace } from './pace.js';
import * as THREE from 'three';
import { grid, COLS, ROWS, X0, Y0, T, MAP_ROWS, cellAt, inBush, ARENA } from './map.js';
import { K, KN, CLS, TEAM, RANK_COL, LOOK, ROLL, rankOf } from './data.js';
import { model, build, PROPS, MONSTERS } from './models.js';

const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3(), C = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0), Q0 = new THREE.Quaternion(), Q2 = new THREE.Quaternion();
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return s - Math.floor(s); };
// Couleurs déjà converties : lire un texte « #rrggbb » à chaque image coûte cher.
const COL = new Map(), tint = c => { let v = COL.get(c); if (!v) COL.set(c, v = new THREE.Color(c)); return v; };
const lerpA = (a, b, f) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * f;

const walls = {}, wallGeo = (w, t) => walls[w + '|' + t] ||= build([-2, -1, 0, 1, 2].flatMap(i => [['i', i % 2 ? '#a3998a' : '#8d8577', i * w * .42, .75, 0, 1.5, 2 + (i * i % 3) * .3, 1.25, i, i * 2, 0]]).concat([['b', TEAM[t], 0, .25, .5, w * 1.8, .18, .2], ['b', TEAM[t], 0, .25, -.5, w * 1.8, .18, .2]]), .05);
const SIZE = { 18: 1.3, 16: 1.18, 5: 1.25, 6: 1.35, 12: 1.22 };
export class Render {
  constructor(canvas, labels) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.labels = labels;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color('#2a1f45'); this.cam = new THREE.PerspectiveCamera(34, 2, 5, 70); this.look = new THREE.Vector3(); this.shake = 0;
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#8a7fb0', 2.3)); const sun = new THREE.DirectionalLight('#fff1d0', 1.7); sun.position.set(-5, 10, 6); this.scene.add(sun);
    this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); this.matD = this.mat.clone(); /* le décor, à part : mélanger objets répétés et personnages sur une matière la fait recalculer sans cesse */ this.white = new THREE.MeshBasicMaterial({ color: '#fff' }); this.ghost = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .4 }); this.ice = new THREE.MeshLambertMaterial({ vertexColors: true, color: '#8fd4ff', emissive: '#1f5f9f' }); this.gold = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#8a6a10' });
    this.pace = new Pace(window.devicePixelRatio || 1); this.objs = new Map(); this.shots = new Map(); this.fx = []; this.zo = new Map(); this.dmg = []; this.free = []; this.time = 0; this.wait = [];
    this.ground(); this.decor(); this.pools(); this.todo = MONSTERS.slice(); this.warmUp(); this.resize(); addEventListener('resize', () => { this.pace.calm(); this.resize(); });
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h; this.r.setPixelRatio(this.pace.pr); this.r.setSize(w, h, false); const a = w / h; this.cam.aspect = a; this.dist = a > 1.9 ? 22 : a > 1.4 ? 24 : a > .9 ? 27 : 36; this.cam.updateProjectionMatrix();
  }
  // ---------- terrain ----------
  ground() {
    const pos = [], col = [], lp = [], lc = [], quad = (P, L, x, z, w, d, y, c) => { P.push(x, y, z, x, y, z + d, x + w, y, z, x + w, y, z, x, y, z + d, x + w, y, z + d); C.set(c); for (let i = 0; i < 6; i++) L.push(C.r, C.g, C.b); };
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const v = grid[r * COLS + c]; if (v === 9) continue; const x = X0 + c * T, z = Y0 + r * T, o = (r + c) & 1, cx = x + 1, cz = z + 1; let A;
      if (r >= MAP_ROWS) A = o ? '#f0cf8e' : '#e8c47f';
      else if (Math.abs(cx) > 37 && Math.abs(cz) < 9) A = o ? '#dcd3c2' : '#d2c8b5';
      else if (Math.abs(cz) < 3) A = o ? '#e9c98f' : '#e2bf82'; else if (Math.abs(cz) < 9) A = o ? '#a4e066' : '#99d75c'; else if (cz < 0) A = o ? '#6fcf6a' : '#64c561'; else A = o ? '#8f6a72' : '#856069';
      if (v === 3) { const lava = cz > 0; quad(pos, col, x, z, T, T, 0, lava ? '#5a3b45' : '#3f9a63'); const n = (dx, dz) => cellAt(cx + dx, cz + dz) === 3 ? 0 : .22; const l = n(-2, 0), R = n(2, 0), t = n(0, -2), b = n(0, 2); quad(lp, lc, x + l, z + t, T - l - R, T - t - b, .02, lava ? (o ? '#ff8a1f' : '#ff7a14') : (o ? '#4fc8f0' : '#43bdea')); if (hash(r, c) > .4) quad(lp, lc, x + .5 + hash(c, r) * .5, z + .7, .6, .16, .03, lava ? '#ffd23b' : '#d5f6ff'); }
      else { quad(pos, col, x, z, T, T, 0, A); const k = hash(c, r); if (v === 0 && k > .84 && r < MAP_ROWS && Math.abs(cz) > 3) { const bx = x + .3 + hash(r, c + 9) * 1.2, bz = z + .3 + hash(r + 5, c) * 1.2, f = cz < 0 ? (k > .93 ? '#ffe45c' : '#8be07a') : cz > 9 ? (k > .95 ? '#ff9b3b' : '#6f4d58') : '#c5ef7c'; quad(pos, col, bx, bz, .22, .22, .015, f); quad(pos, col, bx + .3, bz + .14, .16, .16, .015, f); } }
    }
    const mk = (p, c, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const o = new THREE.Mesh(g, m); o.matrixAutoUpdate = false; this.scene.add(o); return o; };
    for (const [z, d, c] of [[-52, 34, '#3f9a4d'], [-18, 36, '#7cbd4a'], [18, 22, '#5a414b']]) for (const x of [-72, 50]) quad(pos, col, x, z, 22, d, -.02, c); quad(pos, col, -72, -52, 144, 18, -.03, '#3f9a4d'); quad(pos, col, -72, 34, 144, 8, -.03, '#5a414b');
    mk(pos, col, new THREE.MeshBasicMaterial({ vertexColors: true })); this.liquid = mk(lp, lc, new THREE.MeshBasicMaterial({ vertexColors: true }));
    // La ligne du milieu et les bases
    for (const t of [0, 1]) { const m = new THREE.Mesh(new THREE.RingGeometry(9.3, 9.6, 56), new THREE.MeshBasicMaterial({ color: TEAM[t] })); m.rotation.x = -Math.PI / 2; m.position.set(t ? 43 : -43, .03, 0); this.scene.add(m); }
  }
  decor() {
    const low = p => p.map(a => a[0] === 's' ? ['q', ...a.slice(1)] : a), ch = new Map(), geo = {}; const add = (n, x, z, s, a) => { const k = n + '|' + Math.floor((x + 50) / 20) + '|' + Math.floor((z + 34) / 17); let l = ch.get(k); if (!l) ch.set(k, l = []); l.push([x, z, s, a]); };
    for (const [n, f, v] of [['tree', PROPS.tree, 2], ['mush', PROPS.mush, 1], ['rock', PROPS.rock, 2], ['basalt', PROPS.basalt, 2], ['crystal', PROPS.crystal, 2], ['wall', PROPS.wall, 1], ['brick', PROPS.brick, 1], ['bush', PROPS.bush, 1], ['dry', PROPS.dry, 1]]) for (let i = 0; i < v; i++) geo[n + i] = build(low(f(i ? .8 : .2)), n === 'wall' || n === 'brick' ? .035 : .055);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const v = grid[r * COLS + c]; if (v !== 1 && v !== 2) continue; const x = X0 + c * T + 1, z = Y0 + r * T + 1, h = hash(c, r), i = h > .5 ? 1 : 0, a = Math.floor(h * 40) * .7;
      if (v === 2) { add(z > 9 && r < MAP_ROWS ? 'dry0' : 'bush0', x, z, .96, 0); continue; }
      if (r >= MAP_ROWS) add('brick0', x, z, 1, 0); else if (Math.abs(x) > 38 && Math.abs(z) < 11) add('wall0', x, z, 1, 0);
      else if (z < -9) h > .86 ? add('mush0', x, z, .95, a) : h < .12 ? add('rock' + i, x, z, .95, a) : add('tree' + i, x, z, .95 + h * .15, a); else if (z > 9) h > .75 ? add('crystal' + i, x, z, .95, a) : add('basalt' + i, x, z, 1 + h * .1, a); else add('rock' + i, x, z, .95, a);
    }
    // Le monde continue un peu au-delà des bords.
    for (let r = -4; r < MAP_ROWS + 4; r++) for (let c = -6; c < COLS + 6; c++) { if (r >= 0 && r < MAP_ROWS && c >= 0 && c < COLS) continue; const x = X0 + c * T + 1, z = Y0 + r * T + 1, h = hash(c + 60, r + 60); if (h < .35) continue; Math.abs(z) < 10 ? add('rock' + (h > .7 ? 1 : 0), x, z, 1, h * 6) : z < 0 ? add('tree' + (h > .7 ? 1 : 0), x, z, 1.05, h * 6) : add('basalt' + (h > .7 ? 1 : 0), x, z, 1.05, h * 6); }
    for (const [k, l] of ch) { const m = new THREE.InstancedMesh(geo[k.split('|')[0]], this.matD, l.length); l.forEach(([x, z, s, a], i) => m.setMatrixAt(i, M4.compose(V3.set(x, 0, z), Q.setFromAxisAngle(UP, a), S3.setScalar(s)))); m.computeBoundingSphere(); m.matrixAutoUpdate = false; this.scene.add(m); }
  }
  pools() {
    const inst = (g, m, n, o = 0) => { const x = new THREE.InstancedMesh(g, m, n); x.frustumCulled = false; x.count = 0; x.renderOrder = o; x.instanceMatrix.setUsage(THREE.DynamicDrawUsage); x.setColorAt(0, C.set('#fff')); this.scene.add(x); return x; };
    const flat = g => g.rotateX(-Math.PI / 2), B = o => new THREE.MeshBasicMaterial(o);
    this.shadow = inst(flat(new THREE.CircleGeometry(1, 16)), B({ color: '#1b1330', transparent: true, opacity: .28, depthWrite: false }), 96, 1); this.rings = inst(flat(new THREE.RingGeometry(.86, 1.08, 24)), B({ depthWrite: false, transparent: true, opacity: .95 }), 40, 2);
    this.bar = inst(new THREE.PlaneGeometry(1, 1), B({ depthTest: false, transparent: true }), 260, 20); this.parts = inst(new THREE.IcosahedronGeometry(.5, 0), B({}), 180); this.bullet = inst(new THREE.SphereGeometry(.5, 8, 6), B({}), 80); this.bulletIn = inst(new THREE.SphereGeometry(.5, 6, 5), B({ color: '#1b1330', side: THREE.BackSide }), 80);
    this.P = []; this.domeG = new THREE.SphereGeometry(1, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2); this.disc = flat(new THREE.CircleGeometry(1, 36)); this.ringG = flat(new THREE.RingGeometry(.9, 1, 36)); this.rect = flat(new THREE.PlaneGeometry(1, 1)).translate(.5, 0, 0);
    const tri = new THREE.Shape(); tri.moveTo(0, -.5); tri.lineTo(.86, -.5); tri.lineTo(.86, -.5); tri.lineTo(1, 0); tri.lineTo(.86, .5); tri.lineTo(0, .5); this.arrow = flat(new THREE.ShapeGeometry(tri));
    this.aimM = new THREE.Mesh(this.arrow, B({ color: '#fff', transparent: true, opacity: .35, depthWrite: false })); this.aimC = new THREE.Mesh(this.disc, this.aimM.material); this.aimM.renderOrder = this.aimC.renderOrder = 3; this.aimM.visible = this.aimC.visible = false; this.scene.add(this.aimM, this.aimC);
    this.num = []; for (let i = 0; i < 26; i++) { const e = document.createElement('b'); e.className = 'dmg'; this.labels.append(e); this.num.push({ e, t: 0 }); } this.ni = 0;
    this.names = Array.from({ length: 12 }).map(() => { const e = document.createElement('div'); e.className = 'name'; this.labels.append(e); return e; });
    
  }
  put(m, x, y, z, sx, sy, sz, q, c) { if (m.count >= m.instanceMatrix.count) return; const i = m.count++; m.setMatrixAt(i, M4.compose(V3.set(x, y, z), q || Q0, S3.set(sx, sy, sz))); if (c) m.setColorAt(i, tint(c)); }
  burst(x, y, z, c, n = 8, v = 4, s = .3) { while (n-- > 0) { if (this.P.length > 175) this.P.shift(); const a = Math.random() * 6.3, k = v * (.4 + Math.random() * .7); this.P.push({ x, y, z, vx: Math.cos(a) * k, vz: Math.sin(a) * k, vy: 2 + Math.random() * v, c: Array.isArray(c) ? c[Math.random() * c.length | 0] : c, s: s * (.6 + Math.random() * .7), t: 0, l: .35 + Math.random() * .3 }); } }
  flat(geo, c, o, life, f) { if (this.fx.length > 36) this.kill(this.fx.shift()); const m = this.free.pop() || new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })); m.geometry = geo; m.material.color.copy(tint(c)); m.material.opacity = o; m.renderOrder = 3; m.position.set(0, .06, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); this.scene.add(m); const e = { m, t: 0, life, f, o }; f(e, 0); this.fx.push(e); return e; }
  kill(e) { this.scene.remove(e.m); if (!e.keep) this.free.push(e.m); } // l'effet resservira, sans rien recréer
  // Prépare tout ce qui peut apparaître, pour que rien ne se fabrique en plein combat.
  warmUp() {
    const s = this.warmS = new THREE.Scene(), d = new THREE.DirectionalLight('#fff', 1); s.add(new THREE.HemisphereLight('#fff', '#888', 1), d); this.warmC = new THREE.PerspectiveCamera(40, 1, .1, 30); this.warmC.position.set(0, 2, 12);
    this.r.compile(this.scene, this.cam); for (const m of [this.white, this.ghost, this.ice, this.gold]) s.add(new THREE.Mesh(model(0, 0).parts.body.geo, m)); this.r.render(s, this.warmC); while (s.children.length > 2) s.remove(s.children[2]);
  }
  // Un monstre de plus est prêt ; appelé dans les menus et pendant le compte à rebours.
  warm() { const q = this.todo.pop(); if (!q) return; const m = model(...q), l = Object.values(m.parts).map(p => new THREE.Mesh(p.geo, this.mat)); this.warmS.add(...l); this.r.render(this.warmS, this.warmC); this.warmS.remove(...l); }
  number(x, y, z, text, cls) { const n = this.num[this.ni = (this.ni + 1) % this.num.length]; n.t = .7; n.x = x + (Math.random() - .5) * .8; n.y = y; n.z = z; n.e.textContent = text; n.e.className = 'dmg ' + cls; }
  pos(V, id) { return id < 4 ? V.heroes[id] : V.units.get(id); }
  // ---------- effets annoncés par l'hôte ----------
  event(e, V, me) {
    const [, k, a, b, c, d, f, g, h2] = e; const mine = V.heroes[me];
    if (this.known(e, me)) return true;
    if (k === 's') { const age = Math.max(0, V.delay * .4); this.shots.set(a, { x: b, y: c, a: d, v: f, left: g, look: h2, x0: b, t: 0, to: e[10] ?? -1 }); }
    else if (k === 'x') { const s = this.shots.get(a); if (s) this.burst(b, 1, c, LOOK[s.look][0], d ? 12 : 4, d ? 5 : 3, d ? .4 : .22); if (d) { const col = s ? LOOK[s.look][0] : '#fff'; this.ringFx(b, c, d, col); } this.shots.delete(a); }
    else if (k === 'd') { const u = this.pos(V, a); if (!u) return; if (this.time - (u.flash || 0) > .16) u.flash = this.time + .07; if (c === me || a === me || (c >= 0 && Math.hypot(u.x - this.look.x, u.y - this.look.z) < 9 && b > 200)) this.number(u.x, 2.2 + (u.key ? K[u.key].h * .35 : .6), u.y, b, a === me ? 'bad' : c === me ? (b > 900 ? 'big' : '') : 'soft'); if (a === me && b > u.mhp * .12) this.shake = .3; }
    else if (k === 'e') { const u = V.heroes[a]; if (u) this.number(u.x, 2.8, u.y, 'Esquivé', 'soft'); }
    else if (k === 'h') { const u = this.pos(V, a); if (u && b > 30) { this.number(u.x, 2.6, u.y, '+' + b, 'heal'); this.burst(u.x, 1, u.y, '#7dff8a', 5, 2, .22); } }
    else if (k === 'k') { const big = b >= 200 ? 1 : K[KN[b]].rk; this.burst(c, 1, d, b >= 200 ? ['#fff', TEAM[this.teams?.[a] ?? 0]] : ['#fff', '#d9c9ff', '#b48cff'], 10 + big * 8, 4 + big, .35 + big * .12); if (KN[b] === 'cheval' || KN[b] === 'coeur' || KN[b] === 'boss') { this.shake = .8; this.burst(c, 2, d, ['#ffb13b', '#8a5228'], 40, 8, .6); } this.units?.delete(a); }
    else if (k === 'g') d === me && this.number(a, 1.6, b, '+' + c, 'gold'), this.burst(a, 1, b, '#ffcb2e', 6, 3, .2);
    else if (k === 'u') { const u = V.heroes[a]; if (u) { this.ringFx(u.x, u.y, 2, '#ffe27a'); this.burst(u.x, 1, u.y, ['#ffe27a', '#fff'], 12, 4, .25); if (a === me) this.number(u.x, 3.2, u.y, 'Niveau ' + b, 'gold'); } }
    else if (k === 'c') { const u = V.heroes[a]; if (u) { this.ringFx(u.x, u.y, 2.6, RANK_COL[rankOf(b)]); this.burst(u.x, 1, u.y, [RANK_COL[rankOf(b)], '#fff'], 22, 5, .35); } }
    else if (k === 'v') { const u = V.heroes[a]; if (u) this.slash(u, b); }
    else if (k === 'f') { for (let i = 0; i < 12; i++) { const w = c + (Math.random() - .5) * .8, s = 7 + Math.random() * 6; this.P.push({ x: a + Math.cos(c) * .8, y: 1, z: b + Math.sin(c) * .8, vx: Math.cos(w) * s, vz: Math.sin(w) * s, vy: .6, c: ['#ffd23b', '#ff8a1f', '#ff4d1f'][i % 3], s: .3 + Math.random() * .4, t: 0, l: d / 13 + .1, nog: 1 }); } if (this.P.length > 175) this.P.splice(0, this.P.length - 175); }
    else if (k === 'l') { const p = e.slice(2); for (let i = 0; i + 3 < p.length; i += 2) this.bolt(p[i], p[i + 1], p[i + 2], p[i + 3]); }
    else if (k === 'a') { const L = [['#7dff6b', 6], ['#c9b28a', 16], ['#9fe4ff', 20], ['#fff3a8', 16], ['#ff7a1f', 34], ['#b48cff', 8], ['#ff2f4f', 26], ['#ff8a1f', 14], ['#5fe0c8', 22], ['#a566ff', 26], ['#3dffc0', 26], ['#d6fbff', 10]][a]; this.ringFx(b, c, d, L[0]); this.burst(b, .5, c, [L[0], '#fff'], L[1], 3 + d, .3 + (a === 4 ? .25 : 0)); if (a === 1 || a === 4) if (Math.hypot(b - this.look.x, c - this.look.z) < 14) this.shake = Math.max(this.shake, a === 4 ? .7 : .4); }
    else if (k === 'o') { const u = V.heroes[a]; if (u && a !== me) this.roll(u); }
    else if (k === 'j') { this.sword(a, b); this.burst(a, .5, b, ['#fff3a8', '#ffcb2e'], 10, 5, .3); this.shake = Math.max(this.shake, .35); }
    else if (k === 'w') this.warn(a, b, c, d, f, g, h2, e[9]);
    else if (k === 'r') for (let i = 1; i < d; i += 1.3) this.burst(a + Math.cos(c) * i, .3, b + Math.sin(c) * i, ['#7a4f2c', '#58b04e'], 3, 3, .5);
  }
  // ---------- mes coups, montrés tout de suite sans attendre l'hôte ----------
  mineShot(h, s, a) {
    const n = s.count || 1; for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * (s.fan || 0), id = 'p' + (this.pn = (this.pn || 0) + 1); this.shots.set(id, { x: h.x + Math.cos(b) * h.r0, y: h.y + Math.sin(b) * h.r0, a: b, v: s.v, left: s.range, look: s.look, t: 0, pred: 1, pierce: s.pierce, splash: s.splash }); this.wait.push({ k: 's', look: s.look, id, t: this.time }); }
  }
  mineHit(h, s, a, big) { if (s.fire) this.event([0, 'f', h.x, h.y, a, s.range, -1], { heroes: [] }, -1); else this.slash(h, s.range * (big ? 1.25 : 1)); this.wait.push({ k: s.fire ? 'f' : 'v', t: this.time }); }
  // L'hôte confirme un coup déjà montré : on garde celui de l'écran.
  known(e, me) {
    const k = e[1], own = k === 's' ? e[9] : k === 'v' ? e[2] : k === 'f' ? e[6] : -1; if (own !== me || own < 0 || !this.wait.length) return false;
    this.wait = this.wait.filter(w => this.time - w.t < 1.2); const i = this.wait.findIndex(w => w.k === k && (k !== 's' || w.look === e[8])); if (i < 0) return false; const w = this.wait.splice(i, 1)[0];
    if (k === 's') { const s = this.shots.get(w.id); this.shots.delete(w.id); if (s) { s.a += Math.atan2(Math.sin(e[5] - s.a), Math.cos(e[5] - s.a)) * .5; this.shots.set(e[2], s); } } return true;
  }
  ringFx(x, y, r, c) { this.flat(this.ringG, c, .9, .4, (e, t) => { e.m.position.set(x, .08, y); const s = r * (.3 + .7 * Math.sqrt(t)); e.m.scale.set(s, 1, s); e.m.material.opacity = 1 - t; }); this.flat(this.disc, c, .4, .35, (e, t) => { e.m.position.set(x, .06, y); e.m.scale.set(r, 1, r); e.m.material.opacity = .4 * (1 - t); }); }
  slash(u, r) { const g = this.slashG ||= {}, k = r.toFixed(1), geo = g[k] ||= new THREE.RingGeometry(r * .45, r, 14, 1, -1.1, 2.2).rotateX(-Math.PI / 2); this.flat(geo, '#ffffff', .7, .16, (e, t) => { e.m.position.set(u.x, .8, u.y); e.m.rotation.y = -u.ang + (t - .5) * .5; e.m.material.opacity = .7 * (1 - t); }); }
  bolt(x1, y1, x2, y2) { const n = 5; let px = x1, py = y1; for (let i = 1; i <= n; i++) { const f = i / n, j = i < n ? 1 : 0, x = x1 + (x2 - x1) * f + (Math.random() - .5) * j, y = y1 + (y2 - y1) * f + (Math.random() - .5) * j, l = Math.hypot(x - px, y - py), a = Math.atan2(y - py, x - px), X = px, Y = py; this.flat(this.rect, i % 2 ? '#fff' : '#8fe9ff', 1, .25, (e, t) => { e.m.position.set(X, 1, Y); e.m.rotation.y = -a; e.m.scale.set(l, 1, .22 * (1 - t)); }); px = x; py = y; } this.burst(x2, 1, y2, ['#8fe9ff', '#fff'], 8, 4, .25); }
  warn(shape, x, y, r, time, a, team, w) {
    const c = team === 2 ? '#ff2f3f' : TEAM[team] || '#fff';
    if (shape === 0) { this.flat(this.disc, c, .2, time, e => { e.m.position.set(x, .05, y); e.m.scale.set(r, 1, r); }); this.flat(this.disc, c, .35, time, (e, t) => { e.m.position.set(x, .055, y); e.m.scale.set(r * t, 1, r * t); }); this.flat(this.ringG, c, .9, time, e => { e.m.position.set(x, .06, y); e.m.scale.set(r, 1, r); }); }
    else for (const k of [0, 1]) this.flat(this.rect, c, k ? .35 : .2, time, (e, t) => { e.m.position.set(x, .05 + k * .005, y); e.m.rotation.y = -a; e.m.scale.set(r * (k ? t : 1), 1, w * 2); });
  }
  // ---------- personnages ----------
  obj(id, key, team) {
    let o = this.objs.get(id); if (o && o.key === key && o.team === team) return o; if (o) this.scene.remove(o.g);
    const m = model(key, team), g = new THREE.Group(); o = { g, key, team, m, p: {}, an: -1, swing: 0, ph: Math.random() * 6, a: undefined, mats: this.mat };
    for (const k in m.parts) { const x = new THREE.Mesh(m.parts[k].geo, this.mat); x.position.set(...m.parts[k].p); o.p[k] = x; g.add(x); } this.scene.add(g); this.objs.set(id, o); return o;
  }
  draw(u, o, dt, moving, attackT) {
    const p = o.p, m = o.m; o.ph += dt * (moving ? 11 : 2.6); const s = Math.sin(o.ph); o.a = o.a === undefined ? u.ang : lerpA(o.a, u.ang, Math.min(1, dt * 16)); o.g.rotation.y = Math.PI / 2 - o.a;
    const an = u.anL ?? u.an; if (o.an !== an) { if (o.an >= 0) o.swing = 1; o.an = an; } o.swing = Math.max(0, o.swing - dt * 4.2); const w = o.swing > 0 ? Math.sin((1 - o.swing) * Math.PI) : 0;
    let y = 0, sy = 1; if (m.hop) { const j = moving ? Math.abs(Math.sin(o.ph * .55)) : 0; y = j * .55; sy = 1 + (moving ? (j - .5) * .22 : s * .04); } else if (m.float) y = Math.sin(o.ph * .5) * .15 + .1; else { y = moving ? Math.abs(s) * .1 : 0; sy = 1 + (moving ? 0 : s * .018); }
    o.g.position.set(u.x, y, u.y); const k = o.k = (o.k || 1) + ((u.scale || 1) - (o.k || 1)) * Math.min(1, dt * 8); o.g.scale.set(k * (2 - sy), k * sy, k * (2 - sy));
    p.body.rotation.x = moving && !m.float ? .1 : 0; p.body.rotation.x += w * .22; p.body.rotation.y = w * -.25;
    if (p.legL) { if (m.parts.legL.wheel) { if (moving) { p.legL.rotation.x += dt * 4; p.legR.rotation.x += dt * 4; } } else { p.legL.rotation.x = moving ? s * .8 : 0; p.legR.rotation.x = moving ? -s * .8 : 0; } }
    if (p.armL) { if (m.parts.armL.gem) { p.armL.rotation.y += dt * 1.2; p.armL.position.y = 2.3 + Math.sin(o.ph * .8) * .15; } else if (m.parts.armL.wing) { const f = Math.sin(this.time * 9) * .5; p.armL.rotation.z = -f; p.armR.rotation.z = f; } else { p.armL.rotation.x = moving ? -s * .6 : s * .05; p.armR.rotation.x = (moving ? s * .5 : 0) - w * 1.9; if (o.key !== 0 && w) p.armL.rotation.x -= w * .7; } }
    const mat = u.flash > this.time ? this.white : u.fl & 64 ? this.ghost : u.fl & 1 && !(u.fl & 4) ? this.ice : u.fl & 32 ? this.gold : this.mat; if (o.mats !== mat) { o.mats = mat; for (const q in p) p[q].material = mat; }
  }
  label(e, x, y, z, lvl, name, c) { const s = this.proj(x, y, z); if (e._h) { e._h = false; e.style.display = ''; } const at = `translate(${s.x | 0}px,${s.y | 0}px) translate(-50%,-100%)`; if (e._p !== at) e.style.transform = e._p = at; const tx = lvl + '|' + name; if (e._t !== tx) { e._t = tx; e.innerHTML = '<i></i><span></span>'; e.firstChild.textContent = lvl; e.lastChild.textContent = name; } if (e._c !== c) e.style.setProperty('--c', e._c = c); }
  unlabel(e) { if (!e._h) { e._h = true; e.style.display = 'none'; } }
  healthBar(x, y, z, w, f, c, rk) {
    const q = this.cam.quaternion, W = w + .14; this.put(this.bar, x, y, z, W, .34, 1, q, '#1b1330'); this.put(this.bar, x, y, z, w, .2, 1, q, '#4a3b63'); f = Math.max(0, Math.min(1, f)); if (f > 0) this.put(this.bar, x - w * (1 - f) / 2, y, z, w * f, .2, 1, q, c);
    if (rk >= 0) { this.put(this.bar, x - W / 2 - .14, y, z, .36, .36, 1, q, '#1b1330'); this.put(this.bar, x - W / 2 - .14, y, z, .24, .24, 1, q, RANK_COL[rk]); }
  }
  frame(V, me, seats, dt, aim) {
    this.time += dt; this.teams = seats.map(s => s.team); if (this.pace.step(dt)) this.resize(); const H = V.heroes[me]; if (!H) return; let f = H; if ((H.fl & 128 || H.dead > 0) && V.step === 4) f = V.heroes.find(h => h.id !== me && seats[h.id].team === seats[me].team && !(h.fl & 128)) || H;
    const jump = Math.hypot(this.look.x - f.x, this.look.z - f.y) > 12, l = jump ? 1 : Math.min(1, dt * 9); this.look.x += (f.x - this.look.x) * l; this.look.z += (f.y - this.look.z) * l;
    this.shake = Math.max(0, this.shake - dt * 1.8); const sh = this.shake * .35, D = this.dist; this.cam.position.set(this.look.x + (Math.random() - .5) * sh, D * .83, this.look.z + D * .56 + (Math.random() - .5) * sh); this.cam.lookAt(this.look.x, 0, this.look.z - .6); this.cam.updateMatrixWorld();
    for (const m of [this.shadow, this.rings, this.bar, this.parts, this.bullet, this.bulletIn]) m.count = 0;
    const vx = D * .34 * Math.max(this.cam.aspect, 1.2) + 4, vz = D * .42 + 4, near = u => Math.abs(u.x - this.look.x) < vx && Math.abs(u.y - this.look.z) < vz, seen = this.seen ||= new Set(); seen.clear();
    const my = seats[me].team, eyes = V.heroes.filter(h => seats[h.id].team === my && !h.dead && !(h.fl & 128));
    V.heroes.forEach((h, i) => {
      const t = seats[i].team, e = this.names[i], foe = t !== my, bush = inBush(h.x, h.y); h.vis = !(h.dead > 0 || h.fl & 128 || h.hp <= 0) && !(foe && (h.fl & 64 || bush) && !eyes.some(a => Math.hypot(a.x - h.x, a.y - h.y) < (h.fl & 64 ? 1.8 : 4)) && !(h.fireT > this.time));
      if (h.lan !== h.an) { h.lan = h.an; h.fireT = this.time + 1; } if (!h.vis || !near(h)) return this.unlabel(e);
      h.scale = h.fl & 16 ? 1.45 : 1; h.scale *= h.fl & 65536 ? 1.5 : SIZE[h.cls] || 1.08; const key = h.fl & 4 ? 'frog' : h.fl & 65536 ? 'colosse' : h.cls, o = this.obj(i, key, t); seen.add(i); const mv = i === me ? h.moving : Math.hypot(h.x - (h.ox ?? h.x), h.y - (h.oy ?? h.y)) > dt * 1.2; h.ox = h.x; h.oy = h.y; this.draw(h, o, dt, mv); this.tumble(h, o); if (h.fl & 2048) { o.g.rotation.y = this.time * 20; if (this.time - (h.spinT || 0) > .16) { h.spinT = this.time; this.ringFx(h.x, h.y, 3.2, '#fff'); } } if (h.fl & 4096) this.put(this.rings, h.x, .5, h.y, 1.2, 1, 1.2, null, '#ff7a1f'); if (h.fl & 8192) { this.put(this.rings, h.x, .4, h.y, 1.4, 1, 1.4, null, '#ffd23b'); if (Math.random() < dt * 25) this.P.push({ x: h.x + Math.random() - .5, y: .4, z: h.y + Math.random() - .5, vx: 0, vz: 0, vy: 4, c: ['#ffd23b', '#ff8a1f'][Math.random() * 2 | 0], s: .35, t: 0, l: .45, nog: 1 }); } if (h.fl & 16384) { const p = 1.25 + Math.sin(this.time * 24) * .08; this.put(this.rings, h.x, .6, h.y, p, 1, p, null, '#d6fbff'); this.put(this.rings, h.x, 1.3, h.y, p * .9, 1, p * .9, null, '#fff'); } if (h.souls && Math.random() < dt * h.souls * 2) this.P.push({ x: h.x + (Math.random() - .5) * 1.4, y: .4, z: h.y + (Math.random() - .5) * 1.4, vx: 0, vz: 0, vy: 2.2, c: '#3dffc0', s: .26, t: 0, l: .7, nog: 1 }); if (h.air) o.g.position.y += h.air;
      this.put(this.shadow, h.x, .02, h.y, .7 * h.scale, 1, .7 * h.scale); this.put(this.rings, h.x, .035, h.y, .85 * h.scale, 1, .85 * h.scale, null, TEAM[t]); if (V.g[t][5]) this.put(this.rings, h.x, .045, h.y, .62 * h.scale, 1, .62 * h.scale, null, '#ffb21f'); if (i === me) this.put(this.rings, h.x, .04, h.y, 1.08 * h.scale, 1, 1.08 * h.scale, null, '#fff');
      if (h.fl & 131072) { const p = 1.2 + Math.sin(this.time * 6) * .06; this.put(this.rings, h.x, .5, h.y, p, 1, p, null, '#ffe27a'); this.put(this.rings, h.x, 1.3, h.y, p, 1, p, null, '#fff6c8'); }
      if (h.fl & 8) this.put(this.rings, h.x, .9, h.y, 1.3, 1, 1.3, null, '#cfe4ff'); const top = 2.5 * h.scale + .25; this.healthBar(h.x, top, h.y, 1.9, h.hp / h.mhp, TEAM[t]);
      this.label(e, h.x, top + .45, h.y, h.lvl, seats[i].name, i === me ? '#fff' : t ? '#ff9a9a' : '#9fcaff');
    });
    let lab = 4; for (const u of V.units.values()) {
      if (!near(u)) continue; const k = K[u.key]; if (u.key === 'spectre' && !(u.hp < u.mhp) && !eyes.some(a => Math.hypot(a.x - u.x, a.y - u.y) < 5.5)) continue;
      if (u.key === 'double') { // Un double : pour les ennemis, exactement comme son maître (même nom, même barre tant qu'il n'est pas touché).
        const H = V.heroes[u.own], foe = u.team !== my; if (!H) continue; seen.add(u.id); u.scale = 1.08; this.draw(u, this.obj(u.id, u.fl & 4 ? 'frog' : H.cls, u.team), dt, !!(u.fl & 512)); this.put(this.shadow, u.x, .02, u.y, .76, 1, .76); this.put(this.rings, u.x, .035, u.y, .92, 1, .92, null, TEAM[u.team]); if (V.g[u.team][5]) this.put(this.rings, u.x, .045, u.y, .67, 1, .67, null, '#ffb21f');
        this.healthBar(u.x, 2.95, u.y, foe ? 1.9 : 1.2, (foe ? H.hp / H.mhp : 1) * u.hp / u.mhp, TEAM[u.team]); if (foe && lab < this.names.length) this.label(this.names[lab++], u.x, 3.4, u.y, H.lvl, seats[u.own].name, u.team ? '#ff9a9a' : '#9fcaff'); continue;
      }
      const o = this.obj(u.id, u.fl & 4 ? 'frog' : u.key, u.team); seen.add(u.id); u.scale = Math.min(1, (this.time - (u.t0 ??= this.time)) * 4 + .1) * (k.size || 1); this.draw(u, o, dt, !!(u.fl & 512)); this.put(this.shadow, u.x, .02, u.y, u.team === 2 || !k.pet ? k.r * 1.1 : k.r, 1, k.r * 1.1);
      if (k.pet || k.army) this.put(this.shadow, u.x, .025, u.y, 0, 0, 0); if (u.hp < u.mhp || k.rk > 0 || u.key === 'coeur' || u.key === 'cheval' || k.keep) this.healthBar(u.x, k.h + .7 + (u.key === 'coeur' ? .6 : 0), u.y, u.key === 'boss' ? 5 : u.key === 'coeur' ? 3.6 : k.rk === 3 || u.key === 'cheval' || k.keep ? 3 : k.rk === 2 ? 2.2 : 1.4, u.hp / u.mhp, u.team === 2 ? '#ffc93b' : TEAM[u.team], u.team === 2 ? k.rk : -1);
    }
    while (lab < this.names.length) this.unlabel(this.names[lab++]);
    for (const [id, o] of this.objs) if (!seen.has(id)) { this.scene.remove(o.g); this.objs.delete(id); }
    const zs = new Set(); for (const [id, look, x, y, r, t, wa] of V.zones) { zs.add(id);
      if (look === 11) { let m = this.zo.get(id); if (!m) { m = new THREE.Mesh(wallGeo(r, t), this.mat); m.position.set(x, -2, y); m.rotation.y = -wa; this.zo.set(id, m); this.scene.add(m); } m.position.y = Math.min(0, m.position.y + dt * 12); continue; }
      let m = this.zo.get(id); if (!m) { const dome = look === 3, vide = look > 8; m = new THREE.Mesh(dome ? this.domeG : this.disc, new THREE.MeshBasicMaterial({ color: look === 9 ? '#8a3dff' : look === 10 ? '#1b0b33' : TEAM[t], transparent: true, opacity: dome ? .26 : look === 9 ? .85 : look === 10 ? .6 : .3, depthWrite: false })); if (vide) { const w = new THREE.Mesh(this.ringG, new THREE.MeshBasicMaterial({ color: TEAM[t], transparent: true, opacity: .95, depthWrite: false })); w.position.y = .02; w.renderOrder = 3; m.add(w); } m.position.set(x, .05, y); m.scale.set(r, dome ? r * .8 : 1, r); if (dome) this.ringFx(x, y, r, '#fff3a8'); m.renderOrder = 2; this.zo.set(id, m); this.scene.add(m); } if (look > 8) { if (Math.random() < dt * (look === 9 ? 18 : 60)) { const a = Math.random() * 6.3, q = look === 9 ? r * .8 : r, v = look === 9 ? 0 : -r / .5; this.P.push({ x: x + Math.cos(a) * q, y: .3, z: y + Math.sin(a) * q, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: look === 9 ? 3 : .6, c: ['#c58bff', '#8a3dff', '#fff'][Math.random() * 3 | 0], s: .34, t: 0, l: .48, nog: 1 }); } } else if (look === 4) { if (Math.random() < dt * 45) { const a = Math.random() * 6.3, q = Math.sqrt(Math.random()) * r; this.P.push({ x: x + Math.cos(a) * q, y: .2, z: y + Math.sin(a) * q, vx: 0, vz: 0, vy: 3.5, c: ['#ffd23b', '#ff8a1f', '#ff4d1f'][Math.random() * 3 | 0], s: .4, t: 0, l: .45, nog: 1 }); } } else if (look !== 3 && Math.random() < dt * 40) { const a = Math.random() * 6.3, q = Math.sqrt(Math.random()) * r; this.P.push({ x: x + Math.cos(a) * q, y: 4.5, z: y + Math.sin(a) * q, vx: 0, vz: 0, vy: -14, c: '#fff0c9', s: .16, t: 0, l: .32, nog: 1, tall: 6 }); } }
    for (const [id, m] of this.zo) if (!zs.has(id)) this.unzone(id, m);
    for (const [id, s] of this.shots) { let d = s.v * dt; const to = s.to >= 0 ? this.pos(V, s.to) : null; if (to) { const D = Math.hypot(to.x - s.x, to.y - s.y); if (D > .1) s.a = Math.atan2(to.y - s.y, to.x - s.x); d = Math.min(d, Math.max(0, D - .3)); s.left -= s.v * dt - d; } s.x += Math.cos(s.a) * d; s.y += Math.sin(s.a) * d; s.left -= d; if (s.left < -1) { this.shots.delete(id); continue; } if (s.pred && !s.hide) s.hide = s.left < 0 || [1, 9].includes(cellAt(s.x, s.y)) || (!s.pierce && (V.heroes.some(h => h.vis && seats[h.id].team !== my && Math.hypot(h.x - s.x, h.y - s.y) < .9) || [...V.units.values()].some(u => u.team !== my && u.hp > 0 && Math.hypot(u.x - s.x, u.y - s.y) < K[u.key].r + .3))); if (s.hide) continue; const L = LOOK[s.look], sz = L[1] * 1.7; const q = Q2.setFromAxisAngle(UP, -s.a); this.put(this.bulletIn, s.x, 1, s.y, sz * L[2] + .12, sz + .12, sz + .12, q); this.put(this.bullet, s.x, 1, s.y, sz * L[2], sz, sz, q, L[0]); if (s.look === 1 && Math.random() < .5) this.P.push({ x: s.x, y: 1, z: s.y, vx: 0, vz: 0, vy: 1, c: '#ffd23b', s: .4, t: 0, l: .25, nog: 1 }); }
    this.P = this.P.filter(p => { p.t += dt; if (p.t > p.l) return false; if (!p.nog) p.vy -= 14 * dt; p.x += p.vx * dt; p.y = Math.max(.1, p.y + p.vy * dt); p.z += p.vz * dt; const s = p.s * (1 - p.t / p.l * .9); this.put(this.parts, p.x, p.y, p.z, s, s * (p.tall || 1), s, null, p.c); return true; });
    this.fx = this.fx.filter(e => { e.t += dt; if (e.t >= e.life) { this.kill(e); return false; } e.f(e, e.t / e.life); return true; });
    for (const n of this.num) if (n.t > 0) { n.t -= dt; const s = this.proj(n.x, n.y + (.7 - n.t) * 1.8, n.z); n.e.style.transform = `translate(${s.x | 0}px,${s.y | 0}px) translate(-50%,-50%) scale(${Math.min(1, (.7 - n.t) * 9)})`; n.e.style.opacity = n.t < .2 ? n.t * 5 : 1; if (n.t <= 0) n.e.style.opacity = 0; }
    this.aimM.visible = this.aimC.visible = false; if (aim) { if (aim.r) { this.aimC.visible = true; this.aimC.position.set(aim.x, .07, aim.y); this.aimC.scale.set(aim.r, 1, aim.r); } if (aim.len) { this.aimM.visible = true; this.aimM.position.set(H.x, .07, H.y); this.aimM.rotation.y = -aim.a; this.aimM.scale.set(aim.len, 1, aim.w); } }
    this.liquid.material.color.setScalar(.92 + Math.sin(this.time * 1.6) * .08);
    for (const m of [this.shadow, this.rings, this.bar, this.parts, this.bullet, this.bulletIn]) { const n = m.count; if (!(m.visible = n > 0)) continue; for (const [b, k] of [[m.instanceMatrix, 16], [m.instanceColor, 3]]) { b.clearUpdateRanges(); b.addUpdateRange(0, n * k); b.needsUpdate = true; } } // seulement les places utilisées
    this.r.render(this.scene, this.cam);
  }
  proj(x, y, z) { const v = this._v ||= new THREE.Vector3(); v.set(x, y, z).project(this.cam); return { x: (v.x * .5 + .5) * this.w, y: (-v.y * .5 + .5) * this.h }; }
  clear() { for (const o of this.objs.values()) this.scene.remove(o.g); this.objs.clear(); this.shots.clear(); this.wait = []; this.fx.forEach(e => this.kill(e)); this.fx = []; this.P = []; for (const [id, m] of this.zo) this.unzone(id, m); }
  unzone(id, m) { this.scene.remove(m); for (const w of m.children) w.material.dispose(); if (m.material !== this.mat) m.material.dispose(); this.zo.delete(id); }
  // Jugement : une grande épée de lumière plantée dans le sol.
  sword(x, y) { const m = new THREE.Mesh(this.swordG ||= build([['b', '#fff3a8', 0, 1.6, 0, .34, 2.6, .12], ['p', '#fff3a8', 0, .2, 0, .34, .5, .12, 3.14], ['b', '#ffcb2e', 0, 3, 0, 1.1, .2, .2], ['c', '#9a5b2c', 0, 3.4, 0, .16, .7, .16]], .06), this.mat); this.scene.add(m); const e = { m, t: 0, life: .6, keep: 1, f: (e, t) => { m.position.set(x, Math.max(0, 6 - t * 30) - (t > .75 ? (t - .75) * 12 : 0), y); } }; e.f(e, 0); this.fx.push(e); }
  // Roulade : le personnage tourne sur lui-même autour de son centre.
  roll(h) { h.rollT = this.time; this.burst(h.x, .2, h.y, ['#fff', '#d9d2ea'], 7, 3, .25); }
  tumble(h, o) {
    const f = (this.time - (h.rollT ?? -9)) / (ROLL.t + .06), r = f < 1 ? f * Math.PI * 2 : 0, c = .85 * h.scale; o.g.rotation.order = 'YXZ'; o.g.rotation.x = r; if (!r) return;
    const y = o.g.rotation.y, s = Math.sin(r) * c; o.g.position.y += c * (1 - Math.cos(r)); o.g.position.x -= Math.sin(y) * s; o.g.position.z -= Math.cos(y) * s;
  }
  // Petits portraits pour les menus : un héros dessiné une fois, puis gardé en image.
  portraits(n, team) {
    const s = 224, r = this.r, sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 20), out = [], c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = s; sc.add(new THREE.HemisphereLight('#fff', '#8a7fb0', 2.6)); const d = new THREE.DirectionalLight('#fff', 2); d.position.set(-2, 4, 5); sc.add(d); cam.position.set(0, 1.9, 4.6); cam.lookAt(0, 1.12, 0);
    r.setPixelRatio(1); r.setSize(s, s, false);
    for (let i = 0; i < n; i++) { const g = new THREE.Group(), m = model(i, team); for (const k in m.parts) { const o = new THREE.Mesh(m.parts[k].geo, this.mat); o.position.set(...m.parts[k].p); g.add(o); } g.rotation.y = .35; g.scale.setScalar(.95); sc.add(g); sc.background = new THREE.Color(RANK_COL[rankOf(i)]); r.render(sc, cam); x.drawImage(r.domElement, 0, 0, s, s); out.push(c.toDataURL('image/jpeg', .85)); sc.remove(g); }
    this.resize(); return out;
  }
}
