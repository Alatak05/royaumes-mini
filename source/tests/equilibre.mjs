// Force réelle des classes, sur tous les cœurs du processeur. node tests/equilibre.mjs [N]
//  - duos identiques : 2 A contre 2 B, pour chaque paire ; - équipes mélangées : 4 classes au hasard dans le même rang.
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads'; import os from 'os'; import { fileURLToPath } from 'url';
import { Sim } from '../src/sim.js'; import { P, CLS } from '../src/data.js';
const NUM = ['dmg', 'dps'];
export function apply(mods) { for (const i in mods) { const c = CLS[i], m = mods[i], b = c.base ||= JSON.parse(JSON.stringify(c)); c.hp = Math.round(b.hp * (m.hp || 1)); for (const k of ['atk', 's', 'u']) { for (const n of NUM) if (b[k][n]) c[k][n] = b[k][n] * (m[k] || m.dmg || 1); if (b[k].combo) c[k].combo.dmg = b[k].combo.dmg * (m[k] || m.dmg || 1); if (m[k + 'cd']) c[k].cd = b[k].cd * m[k + 'cd']; } } }
export function fight(t) { // t : [classe a1, a2, b1, b2]
  const s = new Sim([0, 0, 1, 1].map((team, i) => ({ pid: 'b' + i, team }))); s.heroes.forEach((h, i) => { h.cls = t[i]; h.lvl = 8; s.refresh(h); h.hp = h.mhp; h.souls = 3; }); s.go(P.INTRO); let n = 0; while (s.step !== P.RESULT && n++ < 3200) s.tick(1 / 30); return s.winner < 0 ? .5 : s.winner ? 0 : 1;
}
if (!isMainThread) parentPort.on('message', ({ mods, jobs }) => { apply(mods); parentPort.postMessage(jobs.map(fight)); });
let W; export async function run(jobs, mods = {}) {
  W ||= Array.from({ length: os.cpus().length }, () => new Worker(fileURLToPath(import.meta.url))); const out = Array(jobs.length);
  await Promise.all(W.map((w, k) => new Promise(r => { const ids = jobs.map((_, i) => i).filter(i => i % W.length === k); w.once('message', v => { v.forEach((x, j) => { out[ids[j]] = x; }); r(); }); w.postMessage({ mods, jobs: ids.map(i => jobs[i]) }); }))); return out;
}
export const stop = () => W?.forEach(w => w.terminate());
export const ranks = () => [0, 1, 2, 3].map(r => CLS.map((c, i) => i).filter(i => CLS[i].rk === r));
export async function measure(N, mods, all = false, R = ranks()) {
  const L = CLS.length, duo = Array.from({ length: L }, () => Array(L).fill(null)), mix = Array.from({ length: L }, () => [0, 0]), jobs = [], tag = [];
  for (let a = 0; a < L; a++) for (let b = a + 1; b < L; b++) if (all || R.some(l => l.includes(a) && l.includes(b))) for (let g = 0; g < N; g++) { jobs.push(g % 2 ? [b, b, a, a] : [a, a, b, b]); tag.push([a, b, g % 2]); }
  const D = jobs.length; for (const l of R) for (let g = 0; g < N * l.length * 3; g++) jobs.push([0, 1, 2, 3].map(() => l[Math.random() * l.length | 0]));
  const v = await run(jobs, mods); v.forEach((x, i) => { if (i < D) { const [a, b, s] = tag[i], w = (s ? 1 - x : x) / N; duo[a][b] = (duo[a][b] || 0) + w; duo[b][a] = (duo[b][a] || 0) + 1 / N - w; } else jobs[i].forEach((c, k) => { mix[c][0] += k < 2 ? x : 1 - x; mix[c][1]++; }); });
  return { duo, mix: mix.map(m => m[0] / m[1]) };
}
if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
  const R = ranks(), { duo, mix } = await measure(+process.argv[2] || 40, {}, true), pc = v => Math.round(v * 100) + ''; stop();
  R.forEach((l, r) => { console.log(`\nRang ${'CBAS'[r]}`.padEnd(24), 'équipes mélangées | contre C, B, A, S | duels dans le rang'); for (const i of [...l].sort((a, b) => mix[b] - mix[a])) console.log(CLS[i].n.padEnd(20), pc(mix[i]).padStart(4) + ' %', '|', R.map(o => { const q = o.filter(j => j !== i); return pc(q.reduce((s, j) => s + duo[i][j], 0) / q.length).padStart(3); }).join(' '), '|', l.filter(j => j !== i).map(j => CLS[j].n.slice(0, 6) + ' ' + pc(duo[i][j])).join(', ')); });
}
