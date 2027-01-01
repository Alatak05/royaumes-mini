// Téléphones simulés : durée d'une image selon la netteté. On regarde la netteté obtenue et la fluidité.
import { Pace } from '../src/pace.js';
const v = (ms, hz = 60) => Math.max(1, Math.ceil(ms * hz / 1000 - .02)) / hz * 1000, phones = {
  'rapide, écran 3x': [3, p => v(p * p * 1.2 + 3), 2.2, 17], 'bridé à 30 images/s': [3, () => 33.3, 2.2, 34], 'chargement lent puis fluide': [3, (p, t) => t < 3 ? 80 : 16.7, 2.2, 17], 'à-coups isolés': [3, (p, t) => Math.random() < .02 ? 60 : 16.7, 2.2, 19],
  'puce graphique lente': [3, p => p * p * 5 + 4, 1.25, 22], 'lente, calée sur l\'écran': [3, p => v(p * p * 5 + 4), 1.25, 19], 'très lente, calée sur l\'écran': [3, p => v(p * p * 9 + 2), 1.25, 19], 'très lente': [2.6, p => p * p * 9 + 8, 1.2, 25], 'processeur lent (l\'image n\'y est pour rien)': [3, p => 26, 2.2, 27], 'écran 2x moyen': [2, p => v(p * p * 3.2 + 3), 1.9, 17],
};
let bad = 0; for (const [n, [dpr, f, want, ms]] of Object.entries(phones)) { const p = new Pace(dpr); let t = 0, ch = 0, sum = 0, k = 0; while (t < 180) { const d = f(p.pr, t) / 1000; if (p.step(Math.min(.1, d))) ch++; t += d; if (t > 120) { sum += d * 1000; k++; } } const ok = p.pr >= want && sum / k <= ms; if (!ok) bad++; console.log(ok ? 'OK   ' : 'RATE ', n.padEnd(46), 'netteté', p.pr.toFixed(2), '/', Math.min(dpr, 2.25), '| image', (sum / k).toFixed(1), 'ms | changements', ch); }
process.exit(bad ? 1 : 0);
