// Dessine l'icône de l'application à partir du Chevalier du jeu : node outils/icone.mjs
import { build } from 'esbuild'; import { chromium } from 'playwright-core'; import fs from 'fs';
const scene = `import * as THREE from 'three'; import { model } from './src/models.js';
const s = 1024, r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(s, s, false); r.setClearColor(0, 0);
const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 20); cam.position.set(0, 1.75, 5.6); cam.lookAt(0, 1.2, 0);
sc.add(new THREE.HemisphereLight('#fff', '#8a7fb0', 2.5)); const d = new THREE.DirectionalLight('#fff', 2.2); d.position.set(-2, 4, 5); sc.add(d);
const g = new THREE.Group(), m = model(0, 0), mat = new THREE.MeshLambertMaterial({ vertexColors: true }); for (const k in m.parts) { const o = new THREE.Mesh(m.parts[k].geo, mat); o.position.set(...m.parts[k].p); g.add(o); }
g.rotation.y = .42; sc.add(g); r.render(sc, cam); window.hero = r.domElement.toDataURL();`;
const js = (await build({ stdin: { contents: scene, resolveDir: '.' }, bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 512, height: 512 } }); await p.setContent('<body></body>'); await p.addScriptTag({ content: js }); const hero = await p.evaluate(() => window.hero);
const rays = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, q = t => `${256 + 520 * Math.cos(t)} ${250 + 520 * Math.sin(t)}`; return `M256 250L${q(a)}L${q(a + .262)}Z`; }).join('');
// z : taille du dessin (l'icône Android peut être rognée en rond, le héros y est donc plus petit)
const art = (z, round) => `<style>body{margin:0;background:transparent}svg{display:block}</style><svg width="512" height="512" viewBox="0 0 512 512"><defs><radialGradient id="b" cy=".45"><stop offset="0" stop-color="#9d7bff"/><stop offset="1" stop-color="#4a2bb8"/></radialGradient><linearGradient id="d" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#ffb21e"/></linearGradient><clipPath id="r"><rect width="512" height="512" rx="${round ? 112 : 0}"/></clipPath></defs>
<g clip-path="url(#r)"><rect width="512" height="512" fill="url(#b)"/><path d="${rays}" fill="#fff" opacity=".1"/><g transform="translate(256 256) scale(${z}) translate(-256 -256)">
<path d="M58 372a198 198 0 0 1 396 0V900H58Z" fill="url(#d)" stroke="#1b1330" stroke-width="16"/><path d="M256 174v300M256 174C170 215 146 300 146 400M256 174c86 41 110 126 110 226M66 316q190 60 380 0" fill="none" stroke="#e08a00" stroke-width="7" opacity=".55"/>
<image href="${hero}" x="-54" y="-8" width="620" height="620"/></g></g></svg>`;
const out = async (name, size, z, round) => { const q = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 }); await q.setContent(art(z, round)); await q.waitForTimeout(200); const big = (await q.screenshot({ omitBackground: true })).toString('base64');
  const url = await q.evaluate(async ([u, s]) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, s, s); return c.toDataURL(); }, ['data:image/png;base64,' + big, size]);
  fs.writeFileSync('src/icones/' + name, Buffer.from(url.split(',')[1], 'base64')); await q.close(); };
await out('icone-512.png', 512, 1, true); await out('icone-192.png', 192, 1, true); await out('icone-android-512.png', 512, .8); await out('icone-iphone-180.png', 180, 1); await out('onglet-48.png', 48, 1, true);
await b.close();
