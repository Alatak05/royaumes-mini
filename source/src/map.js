// Carte en cases de 2 m, comme une grille : la moitié gauche est dessinée, la droite est son miroir.
// '.' libre, '#' mur, 'o' buisson, '~' lave ou eau (bloque les pas, pas les tirs).
export const T = 2, COLS = 50, ROWS = 54, X0 = -50, Y0 = -34, MAP_ROWS = 34;
export const ARENA = { x: 0, y: 60, hw: 15, hh: 11 };
export const HEART_X = 43;
const HALF = [
  '#########################', //  0 forêt
  '##.......#.......#...oo..',
  '#...oo......oo......#oo..',
  '#...oo...#..oo...#.......',
  '#........##......##...#..',
  '#..##.......##........##.',
  '#......oo....#..oo.......',
  '#......oo........o..oo...',
  '#...#..........#....oo..#',
  '#...##....oo...##.......#',
  '#.........oo.......#...~~',
  '#......#........oo.##..~~',
  '#####..##..###..oo.....##', // 12 lisière
  '#....#...............#...', // 13 route
  '#....#......oo...........',
  '#.....................oo.',
  '#........................',
  '#........................',
  '#.....................oo.',
  '#....#......oo...........',
  '#....#...............#...',
  '#####..##..###..oo.....##', // 21 lisière
  '#......#........oo.##....',
  '#.....~~..oo.......#.....', // volcan
  '#.....~~..oo...##......##',
  '#...#..........#..~~....#',
  '#......oo.........~~.oo..',
  '#..##..oo....#.......oo..',
  '#.......#...~~..oo.......',
  '#...oo..##..~~..oo..#..~~',
  '#...oo..............##.~~',
  '#.....~~...##..#.........',
  '##....~~........#....oo..',
  '#########################',
];
export const grid = new Uint8Array(COLS * ROWS).fill(9);
const CODE = { '.': 0, '#': 1, o: 2, '~': 3 };
HALF.forEach((line, r) => { for (let c = 0; c < 25; c++) { grid[r * COLS + c] = grid[r * COLS + 49 - c] = CODE[line[c]]; } });
{ // L'arène des combats 2 contre 2, loin sous la carte.
  const c0 = (ARENA.x - ARENA.hw - 1 - X0) / T | 0, r0 = (ARENA.y - ARENA.hh - 1 - Y0) / T | 0;
  const A = ['################', '#..............#', '#...o......o...#', '#..oo.#..#.oo..#', '#..............#', '#....#....#....#', '#....#....#....#', '#..............#', '#..oo.#..#.oo..#', '#...o......o...#', '#..............#', '################'];
  A.forEach((l, r) => [...l].forEach((ch, c) => { grid[(r0 + r) * COLS + c0 + c] = CODE[ch]; }));
}
export const cellAt = (x, y) => { const c = Math.floor((x - X0) / T), r = Math.floor((y - Y0) / T); return c < 0 || r < 0 || c >= COLS || r >= ROWS ? 9 : grid[r * COLS + c]; };
export const solid = v => v === 1 || v === 3 || v === 9;
export const inBush = (x, y) => cellAt(x, y) === 2;
export const biomeOf = y => y < -10 ? 0 : y > 10 ? 1 : -1;

// Sort un cercle des murs ; il glisse le long des bords.
export function collide(p, r) {
  for (let it = 0; it < 2; it++) {
    const c0 = Math.floor((p.x - r - X0) / T), c1 = Math.floor((p.x + r - X0) / T), r0 = Math.floor((p.y - r - Y0) / T), r1 = Math.floor((p.y + r - Y0) / T);
    let hit = false;
    for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) {
      const v = i < 0 || j < 0 || i >= COLS || j >= ROWS ? 9 : grid[j * COLS + i];
      if (!solid(v)) continue;
      const ax = X0 + i * T, ay = Y0 + j * T, qx = Math.max(ax, Math.min(p.x, ax + T)), qy = Math.max(ay, Math.min(p.y, ay + T));
      let dx = p.x - qx, dy = p.y - qy; const d = Math.hypot(dx, dy);
      if (d >= r) continue;
      hit = true;
      if (d > 1e-4) { p.x = qx + dx / d * r; p.y = qy + dy / d * r; continue; }
      const l = p.x - ax, R = ax + T - p.x, t = p.y - ay, b = ay + T - p.y, m = Math.min(l, R, t, b);
      if (m === l) p.x = ax - r; else if (m === R) p.x = ax + T + r; else if (m === t) p.y = ay - r; else p.y = ay + T + r;
    }
    if (!hit) break;
  }
  return p;
}
export function clearPath(x, y, tx, ty, w = .55) {
  const d = Math.hypot(tx - x, ty - y); if (d < .1) return true;
  const ux = (tx - x) / d, uy = (ty - y) / d;
  for (let s = 0; s < d; s += .7) for (const o of [-w, w]) if (solid(cellAt(x + ux * s - uy * o, y + uy * s + ux * o))) return false;
  return true;
}
export const clearShot = (x, y, tx, ty) => { const d = Math.hypot(tx - x, ty - y); for (let s = .5; s < d; s += .6) { const v = cellAt(x + (tx - x) * s / d, y + (ty - y) * s / d); if (v === 1 || v === 9) return false; } return true; };

// Direction à suivre pour contourner les murs : un champ de distances par case visée, gardé en cache.
const fields = new Map(), N8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function field(cell) {
  let f = fields.get(cell); if (f) return f;
  if (fields.size > 160) fields.delete(fields.keys().next().value);
  f = new Int16Array(COLS * ROWS).fill(-1); f[cell] = 0;
  const q = [cell];
  for (let h = 0; h < q.length; h++) { const c = q[h], x = c % COLS, y = c / COLS | 0; for (let k = 0; k < 4; k++) { const nx = x + N8[k][0], ny = y + N8[k][1]; if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue; const n = ny * COLS + nx; if (f[n] < 0 && !solid(grid[n])) { f[n] = f[c] + 1; q.push(n); } } }
  fields.set(cell, f); return f;
}
export function steer(x, y, tx, ty, out) {
  if (clearPath(x, y, tx, ty)) { const d = Math.hypot(tx - x, ty - y) || 1; out.x = (tx - x) / d; out.y = (ty - y) / d; return out; }
  const tc = Math.floor((ty - Y0) / T) * COLS + Math.floor((tx - X0) / T), f = field(tc), cx = Math.floor((x - X0) / T), cy = Math.floor((y - Y0) / T);
  let best = 1e9, bx = tx, by = ty;
  for (const [dx, dy] of N8) {
    const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
    const v = f[ny * COLS + nx]; if (v < 0) continue;
    if (dx && dy && (solid(grid[cy * COLS + nx]) || solid(grid[ny * COLS + cx]))) continue;
    const s = v + (dx && dy ? .4 : 0); if (s < best) { best = s; bx = X0 + nx * T + 1; by = Y0 + ny * T + 1; }
  }
  const d = Math.hypot(bx - x, by - y) || 1; out.x = (bx - x) / d; out.y = (by - y) / d; return out;
}

// Mur de roche : un segment épais. w : { x, y, a, w } (centre, angle, demi-longueur).
const WALL = .45;
const near = (w, x, y) => { const c = Math.cos(w.a), s = Math.sin(w.a), l = Math.max(-w.w, Math.min(w.w, (x - w.x) * c + (y - w.y) * s)); return { x: w.x + c * l, y: w.y + s * l, nx: -s, ny: c }; };
export const wallAt = (w, x, y, r = 0) => { const q = near(w, x, y); return Math.hypot(x - q.x, y - q.y) < WALL + r; };
export function wallPush(w, p, r) { const q = near(w, p.x, p.y), dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy), m = WALL + r; if (d >= m) return false; const ux = d > 1e-3 ? dx / d : q.nx, uy = d > 1e-3 ? dy / d : q.ny; p.x = q.x + ux * m; p.y = q.y + uy * m; return true; }
export const wallCross = (w, x, y, tx, ty) => { const d = Math.hypot(tx - x, ty - y); for (let s = .3; s < d; s += .35) if (wallAt(w, x + (tx - x) * s / d, y + (ty - y) * s / d)) return true; return false; };
