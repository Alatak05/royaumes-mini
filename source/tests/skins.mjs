// Chaque classe a sa propre apparence dans chaque équipe, quel que soit l'ordre de création.
import { model } from '../src/models.js'; import { CLS } from '../src/data.js';
const seen = new Map(); let bad = 0;
for (const t of [0, 1]) CLS.forEach((c, i) => { const m = model(i, t), o = seen.get(m); if (o) { bad++; console.log(`RATE  ${c.n} équipe ${t} affiche ${o}`); } seen.set(m, `${c.n} équipe ${t}`); });
console.log(bad ? bad + ' erreurs' : `OK    ${seen.size} apparences différentes`); process.exit(bad ? 1 : 0);
