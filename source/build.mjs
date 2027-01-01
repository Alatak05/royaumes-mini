import { createHash } from 'crypto';
import { build } from 'esbuild'; import fs from 'fs';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', write: false, legalComments: 'none' }); const js = r.outputFiles[0].text, css = fs.readFileSync('src/style.css', 'utf8'), html = fs.readFileSync('src/index.html', 'utf8'), font = u => `@font-face{font-family:Lilita;src:url(${u}) format("woff2");font-display:swap}\n`;
fs.mkdirSync('site', { recursive: true }); fs.writeFileSync('site/game.js', js); fs.writeFileSync('site/style.css', font('font.woff2') + css); fs.copyFileSync('src/font.woff2', 'site/font.woff2'); fs.copyFileSync('src/font-LICENSE.txt', 'site/font-LICENSE.txt');
// L'empreinte dans l'adresse évite qu'un téléphone garde l'ancienne version en mémoire.
const ver = createHash('md5').update(js + css).digest('hex').slice(0, 8);
// Icône et nom de l'application quand on ajoute le jeu à l'écran d'accueil (dessinée par outils/icone.mjs).
fs.cpSync('src/icones', 'site/icones', { recursive: true }); fs.copyFileSync('src/manifest.webmanifest', 'site/manifest.webmanifest');
const icones = '<link rel="manifest" href="manifest.webmanifest?v=2"><link rel="icon" type="image/png" sizes="48x48" href="icones/onglet-48.png?v=2"><link rel="icon" type="image/png" sizes="192x192" href="icones/icone-192.png?v=2"><link rel="apple-touch-icon" sizes="180x180" href="icones/icone-iphone-180.png?v=2">';
fs.writeFileSync('site/index.html', html.replace('<!--ICONES-->', icones).replace('<!--CSS-->', '<link rel="stylesheet" href="style.css?v=' + ver + '">').replace('<!--JS-->', '<script src="game.js?v=' + ver + '"></script>'));
const b64 = fs.readFileSync('src/font.woff2').toString('base64'); fs.mkdirSync('solo', { recursive: true });
fs.writeFileSync('solo/index.html', html.replace('<!--ICONES-->', '').replace('</title>', '</title><meta name="claude:search" content="Jeu mobile en 3D, vu de haut, en 2 contre 2 contre des bots. On chasse des monstres dans une forêt et un volcan, on gagne de l\'or, de l\'expérience et de nouvelles classes, puis on se bat dans une arène. Style coloré à gros personnages, façon MOBA ou jeu d\'arène.">').replace('Royaumes des Dômes Mini</title>', 'Royaumes des Dômes Mini, essai solo</title>').replace('<!--CSS-->', () => `<style>${font('data:font/woff2;base64,' + b64) + css}</style>`).replace('<!--JS-->', () => `<script>window.RDD_SOLO=1</script><script>${js.replaceAll('</script', '<\\/script')}</script>`));
console.log('js', (js.length / 1024 | 0) + ' Ko');
