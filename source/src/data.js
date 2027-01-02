// Toutes les valeurs du jeu. Rangs : 0 = C, 1 = B, 2 = A, 3 = S.
export const RANKS = ['C', 'B', 'A', 'S'], RANK_COL = ['#58d66d', '#3fa9ff', '#c86bff', '#ffc928'];
export const TEAM = ['#2f8dff', '#ff4b4b'], TEAM_NAME = ['Bleus', 'Rouges'];
export const LV_MAX = 15, LV_UP = .05, UP_BONUS = .08;
export const xpNeed = l => 130 + l * 85;
export const XP = [30, 120, 270, 750], GOLD = [80, 160, 320, 800], XP_HERO = 120;

// Vingt et un héros. rk : rang, cost : prix en or, le même pour tout un rang, car les classes d'un rang se valent. Équilibre mesuré par `node tests/equilibre.mjs` : 45 à 55 % de victoires en équipes mélangées. Tout le monde commence avec le premier.
export const CLS = [
  { n: 'Chevalier', rk: 0, cost: 0, role: 'Solide, au contact', hp: 6650, spd: 5.7, r: .62, col: '#c9d3e0', atk: { n: 'Épée', d: 'Tranche les ennemis devant toi', k: 'melee', dmg: 410, cd: .62, range: 2.7, arc: 1.15 },
    s: { n: 'Charge', d: 'Fonce et assomme', cd: 7, k: 'dash', dist: 6.5, dmg: 670, stun: .8 }, u: { n: 'Rempart', d: 'Dégâts reçus divisés par 2, et soin', k: 'guard', t: 3, heal: .3 } },
  { n: 'Magicien', rk: 1, cost: 800, role: 'Explosions à distance', hp: 5900, spd: 5.9, r: .55, col: '#ff7a2f', atk: { n: 'Étincelle', d: 'Lance un projectile de feu', k: 'shot', dmg: 510, cd: .68, range: 8.5, v: 17, look: 0 },
    s: { n: 'Boule de feu', d: 'Explose en touchant', cd: 6, k: 'shot', dmg: 1370, range: 10, v: 14, look: 1, splash: 2.6, r: .5 }, u: { n: 'Givre', d: 'Gèle tout autour de toi', k: 'nova', r: 5, dmg: 1080, stun: 2 } },
  { n: 'Archer', rk: 0, cost: 350, role: 'Tire très loin', hp: 4200, spd: 6.1, r: .55, col: '#4fbf4a', atk: { n: 'Flèche', d: 'Tire très loin et très vite', k: 'shot', dmg: 350, cd: .55, range: 10.5, v: 24, look: 5 },
    s: { n: 'Rafale', d: '6 flèches en éventail', cd: 6, k: 'shot', dmg: 360, range: 9.5, v: 23, look: 5, count: 6, fan: .13 }, u: { n: 'Pluie de flèches', d: 'Une zone reste sous les flèches', k: 'zone', range: 10, r: 3.6, t: 4, dps: 780, look: 1 } },
  { n: 'Nécromancien', rk: 3, cost: 5000, role: 'Commande un squelette géant', hp: 8300, spd: 5.9, r: .55, col: '#7dff6b', atk: { n: 'Crâne maudit', d: 'Lance un projectile à distance', k: 'shot', dmg: 710, cd: .7, range: 8, v: 15, look: 6 },
    s: { n: 'Squelettes', d: 'Appelle 3 squelettes pendant 5 s', cd: 9, k: 'sum', pet: 'squel', count: 3 }, u: { n: 'Squelette géant', d: 'Il combat jusqu\'à sa mort ou la tienne, sans jamais se soigner. Ton super ne se recharge pas tant qu\'il vit : réappuie pour le sacrifier', k: 'giant', pet: 'geant' } },
  { n: 'Ninja', rk: 1, cost: 800, role: 'Rapide et sournois', hp: 6750, spd: 6.7, r: .55, col: '#5b4bff', atk: { n: 'Lames jumelles', d: 'Frappe très vite, de tout près', k: 'melee', dmg: 350, cd: .36, range: 2.4, arc: 1 },
    s: { n: 'Lame éclair', d: 'Traverse les ennemis', cd: 5, k: 'dash', dist: 7.5, dmg: 1140, stun: 0 }, u: { n: 'Ombre', d: 'Invisible 5 s, prochain coup ×4', k: 'stealth', t: 5, mul: 4 } },
  { n: 'Tank', rk: 1, cost: 800, role: 'Gros chevalier, encaisse tout', hp: 8750, spd: 5.5, r: .78, col: '#7f93b5', atk: { n: 'Marteau', d: 'Frappe large les ennemis devant toi', k: 'melee', dmg: 410, cd: .8, range: 2.9, arc: 1.3 },
    s: { n: 'Provocation', d: 'Étourdit et attire les monstres sur toi', cd: 8, k: 'taunt', r: 4.5, dmg: 440, stun: .8, t: 1.2 }, u: { n: 'Mur d\'acier', d: 'Soigne et protège toute l\'équipe 5 s', k: 'wall', r: 9, t: 5, heal: .2 } },
  { n: 'Géant', rk: 2, cost: 2800, role: 'Énorme, écrase tout', hp: 8550, spd: 5.6, r: .85, col: '#d98c4a', atk: { n: 'Massue', d: 'Gros coup large autour de lui', k: 'melee', dmg: 470, cd: .78, range: 3.3, arc: 1.3 },
    s: { n: 'Séisme', d: 'Saute et écrase la zone', cd: 7, k: 'jump', range: 7.5, r: 3.3, dmg: 860, stun: .7 }, u: { n: 'Colère du titan', d: 'Grandit 8 s, dégâts +50 %', k: 'titan', t: 8, heal: .25 } },
  { n: 'Archimage', rk: 2, cost: 2800, role: 'Foudre et météore', hp: 5050, spd: 6, r: .58, col: '#5fd8ff', atk: { n: 'Orbe de foudre', d: 'Explose en touchant', k: 'shot', dmg: 610, cd: .7, range: 9, v: 18, look: 4, splash: 1.5 },
    s: { n: 'Éclair', d: 'Saute sur 4 ennemis', cd: 6, k: 'chain', range: 9, dmg: 1010, hops: 4 }, u: { n: 'Météore', d: 'Énorme explosion', k: 'meteor', range: 9, r: 4, dmg: 2160, wait: .9, stun: .5 } },
  { n: 'Dragonnier', rk: 2, cost: 2800, role: 'Crache le feu', hp: 7000, spd: 5.9, r: .65, col: '#ff4d3d', atk: { n: 'Souffle de feu', d: 'Brûle les ennemis devant toi', k: 'melee', dmg: 320, cd: .4, range: 5, arc: .5, fire: 1 },
    s: { n: 'Lance ardente', d: 'Traverse et brûle en ligne', cd: 6, k: 'shot', dmg: 1140, range: 11, v: 20, look: 1, r: .7, pierce: 1 }, u: { n: 'Dragon', d: 'Ton dragon combat avec toi', k: 'sum', pet: 'dragon', count: 1 } },
  { n: 'Barbare', rk: 0, cost: 350, role: 'Fonce et tourbillonne', hp: 6550, spd: 6.1, r: .62, col: '#e8a565', atk: { n: 'Hache', d: 'Gros coups de hache devant toi', k: 'melee', dmg: 490, cd: .68, range: 2.8, arc: 1.2 },
    s: { n: 'Tourbillon', d: 'Tourne et frappe tout autour en marchant', cd: 8, k: 'whirl', r: 3.2, t: 2, dps: 1020 }, u: { n: 'Rage', d: 'Plus rapide et dégâts +30 %', k: 'rage', t: 6, heal: .25 } },
  { n: 'Artificier', rk: 1, cost: 800, role: 'Bombes et tourelle', hp: 6350, spd: 5.8, r: .58, col: '#8b8f99', atk: { n: 'Bombe', d: 'Explose en touchant', k: 'shot', dmg: 410, cd: .85, range: 8, v: 13, look: 12, splash: 1.7 },
    s: { n: 'Tourelle', d: 'Pose une tourelle qui tire toute seule 14 s', cd: 12, k: 'sum', pet: 'tourelle', count: 1 }, u: { n: 'Tapis de bombes', d: '7 bombes tombent sur la zone', k: 'barrage', range: 8, r: 3.6, rad: 2, bombs: 7, dmg: 540, wait: .5 } },
  { n: 'Vampire', rk: 2, cost: 2800, role: 'Vole la vie de ses cibles', hp: 6400, spd: 6.3, r: .6, col: '#a3123a', atk: { n: 'Griffes', d: 'Frappe vite et vole de la vie', k: 'melee', dmg: 440, cd: .5, range: 2.8, arc: 1.1, steal: .22 },
    s: { n: 'Morsure', d: 'Bondit et mord les ennemis traversés', cd: 6, k: 'dash', dist: 6.5, dmg: 910, stun: .3, steal: .4 }, u: { n: 'Nuit de sang', d: 'Aspire la vie de tous les ennemis proches', k: 'drain', r: 5.5, dmg: 1370, heal: .15 } },
  { n: 'Roi des Dômes', rk: 3, cost: 5000, role: 'La légende du royaume', hp: 7600, spd: 6, r: .68, col: '#ffd84f', atk: { n: 'Lames de lumière', d: 'Traversent tous les ennemis', k: 'shot', dmg: 450, cd: .55, range: 9.5, v: 22, look: 13, pierce: 1 },
    s: { n: 'Dôme royal', d: 'Un dôme divise par 2 les dégâts reçus par l\'équipe et brûle les ennemis', cd: 10, k: 'dome', r: 4.2, t: 4, dps: 370 }, u: { n: 'Jugement', d: 'Une épée tombe sur 8 ennemis proches', k: 'judge', r: 10, dmg: 1910, max: 8, wait: .7 } },
  { n: 'Phénix', rk: 3, cost: 5000, role: 'Brûle tout et renaît de ses cendres', hp: 4850, spd: 6.2, r: .62, col: '#ff8a2a', atk: { n: 'Plumes de feu', d: '3 plumes brûlantes en éventail', k: 'shot', dmg: 180, cd: .6, range: 8.5, v: 19, look: 14, count: 3, fan: .17, unit: 'plume' },
    s: { n: 'Plongeon ardent', d: 'S\'envole, s\'écrase et laisse le sol en feu', cd: 8, k: 'jump', range: 8.5, r: 3.4, dmg: 870, stun: .4, burn: 3, dps: 300, t: 3 }, u: { n: 'Renaissance', d: 'Pendant 10 s, si tu meurs, tu renais dans une explosion', k: 'rebirth', r: 5, t: 10, dmg: 920, back: .35, heal: .25 } },
  { n: 'Maître du Temps', rk: 3, cost: 5000, role: 'Ralentit, revient en arrière, fige tout', hp: 6400, spd: 6, r: .6, col: '#5fe0c8', atk: { n: 'Sphère du temps', d: 'Explose et ralentit les ennemis', k: 'shot', dmg: 420, cd: .62, range: 9.5, v: 18, look: 15, splash: 1.7, slow: 1 },
    s: { n: 'Retour en arrière', d: 'Te ramène où tu étais il y a 3 s, avec ta vie d\'alors, et frappe aux deux endroits', cd: 9, k: 'rewind', r: 3.2, dmg: 750 }, u: { n: 'Arrêt du temps', d: 'Fige tous les ennemis autour de toi', k: 'nova', r: 7.5, dmg: 830, stun: 2, look: 8 } },
  { n: 'Samouraï Céleste', rk: 3, cost: 5000, role: 'Rapide, pare et foudroie', hp: 7300, spd: 6.6, r: .6, col: '#d6fbff', atk: { n: 'Danse du sabre', d: 'Le 3e coup d\'affilée lance une lame de vent', k: 'melee', dmg: 460, cd: .42, range: 2.9, arc: 1.15, combo: { dmg: 620, range: 8, v: 21, look: 16, pierce: 1, r: .7 } },
    s: { n: 'Parade', d: 'Aucun dégât pendant 1 s, et 60 % de chaque coup reçu est renvoyé', cd: 8, k: 'parry', t: 1, refl: .6 }, u: { n: 'Trois éclairs', d: 'Frappe 3 fois d\'un ennemi à l\'autre, intouchable', k: 'blink', r: 9, dmg: 810, hits: 3, gap: .22 } },
  { n: 'Faucheur d\'Âmes', rk: 3, cost: 5000, role: 'Plus il tue, plus il est fort', hp: 8650, spd: 6, r: .64, col: '#3dffc0', atk: { n: 'Grande faux', d: 'Chaque ennemi tué donne +4 % de dégâts, jusqu\'à +40 %. Perdu si tu meurs', k: 'melee', dmg: 700, cd: .66, range: 3.4, arc: 1.5, soul: .04 },
    s: { n: 'Chaînes', d: 'Attire vers toi les ennemis pris dans la ligne', cd: 8, k: 'hook', range: 8.5, w: 1.7, max: 3, dmg: 830, stun: .5 }, u: { n: 'Moisson', d: 'Frappe autour de toi et achève ceux qui passent sous 10 % de vie', k: 'reap', r: 6, dmg: 1490, exec: .1 } },
  { n: 'Seigneur du Vide', rk: 3, cost: 5000, role: 'Portails et trou noir', hp: 6100, spd: 6, r: .6, col: '#9b5cff', atk: { n: 'Orbe du vide', d: 'Traverse tous les ennemis', k: 'shot', dmg: 520, cd: .62, range: 9.5, v: 17, look: 17, pierce: 1, r: .5 },
    s: { n: 'Portails', d: 'Ouvre 2 portails pour ton équipe pendant 6 s. Les deux explosent et étourdissent en s\'ouvrant', cd: 9, k: 'portal', range: 9.5, r: 3.2, stun: .8, dmg: 870, t: 6 }, u: { n: 'Trou noir', d: 'Aspire les ennemis, puis explose', k: 'hole', range: 9, r: 5.5, t: 2.2, dps: 340, dmg: 2060, stun: .5, pull: 3.2 } },
  { n: 'Gardien de Pierre', rk: 3, cost: 5000, role: 'Dresse des murs, devient un golem', hp: 10900, spd: 5.7, r: .7, col: '#b7a58a', atk: { n: 'Poings de roche', d: 'Coups lents et larges', k: 'melee', dmg: 630, cd: .82, range: 3.1, arc: 1.4 },
    s: { n: 'Mur de roche', d: 'Un mur sort du sol et blesse. Il arrête les ennemis et leurs tirs, ton équipe passe au travers', cd: 9, k: 'rampart', range: 3, w: 2.8, t: 4, dmg: 700 }, u: { n: 'Golem géant', d: 'Plus grand, dégâts +50 %, dégâts reçus -30 %. Rien ne peut l\'étourdir ni le déplacer', k: 'golem', t: 7, heal: .2 } },
  { n: 'Ange Gardien', rk: 3, cost: 5000, role: 'Protège et ressuscite', hp: 5800, spd: 6.1, r: .6, col: '#fff0b0', atk: { n: 'Rayon céleste', d: 'Traverse tous les ennemis', k: 'shot', dmg: 400, cd: .6, range: 9, v: 20, look: 19, pierce: 1 },
    s: { n: 'Envol protecteur', d: 'Vole vers ton coéquipier et vous donne un bouclier à tous les deux', cd: 9, k: 'guardfly', range: 11, shield: 2200, t: 4 }, u: { n: 'Résurrection', d: 'Ramène ton coéquipier mort à tes côtés avec la moitié de sa vie. S\'il est vivant, soigne ta propre vie', k: 'revive', back: .5, heal: .5 } },
  { n: 'Maître des Illusions', rk: 3, cost: 5000, role: 'Se cache parmi ses doubles', hp: 6800, spd: 6.3, r: .58, col: '#ff8fd8', atk: { n: 'Cartes tranchantes', d: 'Traversent les ennemis, puis reviennent vers toi', k: 'shot', dmg: 380, cd: .62, range: 7.5, v: 19, look: 18, pierce: 1, boom: .7 },
    s: { n: 'Leurre', d: 'Un double (30 % de ta vie) continue sans toi, invisible 2 s', cd: 9, k: 'decoy', pet: 'double', t: 2, life: 4 }, u: { n: 'Galerie des miroirs', d: '3 doubles (30 % de ta vie) attaquent avec toi 8 s. Tes ennemis ne savent pas lequel est le vrai', k: 'mirage', pet: 'double', count: 3, life: 8 } },
];
// Roulade, la même pour tous : courte, et intouchable pendant qu'elle dure.
export const ROLL = { cd: 3, v: 15, t: .3 };
export const rankOf = c => CLS[c].rk;
export const BY_RANK = [0, 1, 2, 3].map(r => CLS.map((c, i) => i).filter(i => CLS[i].rk === r));

// Monstres, alliés et armée. b : biome (0 forêt, 1 volcan). rk : rang.
export const K = {
  champi: { n: 'Champignon', b: 0, rk: 0, hp: 950, dmg: 150, cd: 1.3, reach: 1.1, spd: 2.9, r: .6, ag: 6.5, h: 1.4 },
  gobelin: { n: 'Gobelin lanceur', b: 0, rk: 0, hp: 800, dmg: 130, cd: 1.7, range: 7, v: 9, look: 8, spd: 3.3, r: .5, ag: 8, h: 1.4 },
  ours: { n: 'Ours', b: 0, rk: 1, hp: 3300, dmg: 300, cd: 1.3, reach: 1.4, spd: 4.1, r: .95, ag: 8, h: 1.9, sp: { k: 'charge', cd: 8, dmg: 480, dist: 7, w: .7 } },
  magebois: { n: 'Magicien des bois', b: 0, rk: 1, hp: 2400, dmg: 330, cd: 1.9, range: 8.5, v: 9, look: 9, spd: 3, r: .55, ag: 9.5, h: 2 },
  arbre: { n: 'Grand arbre', b: 0, rk: 2, hp: 8800, dmg: 520, cd: 1.7, reach: 2.4, spd: 2.5, r: 1.3, ag: 9, h: 4, sp: { k: 'line', cd: 7, dmg: 780, len: 9, wd: 1.3, w: .9 } },
  spectre: { n: 'Spectre', b: 0, rk: 2, hp: 5600, dmg: 440, cd: 1.1, reach: 1.4, spd: 4.8, r: .6, ag: 6, h: 2.1 },
  golem: { n: 'Golem de pierre', b: 0, rk: 3, hp: 19000, dmg: 640, cd: 2, range: 11, v: 11, look: 10, spd: 2.6, r: 1.8, ag: 12, h: 4.4, splash: 1.8, split: 'golemin', sp: { k: 'slam', cd: 7, dmg: 1000, rad: 5, w: .9 } },
  golemin: { n: 'Petit golem', b: 0, rk: 1, hp: 3600, dmg: 330, cd: 1.4, reach: 1.3, spd: 3.6, r: .9, ag: 12, h: 2, extra: 1 },
  diablotin: { n: 'Diablotin', b: 1, rk: 0, hp: 900, dmg: 140, cd: 1.1, reach: 1.1, spd: 3.8, r: .5, ag: 7, h: 1.3 },
  sqarcher: { n: 'Squelette archer', b: 1, rk: 0, hp: 780, dmg: 140, cd: 1.7, range: 7.5, v: 12, look: 5, spd: 3, r: .5, ag: 8.5, h: 1.6 },
  scorpion: { n: 'Scorpion', b: 1, rk: 1, hp: 2700, dmg: 200, cd: 1.9, range: 7.5, v: 10, look: 11, poison: 90, spd: 3.6, r: .95, ag: 8.5, h: 1.3 },
  golave: { n: 'Golem de lave', b: 1, rk: 1, hp: 3900, dmg: 340, cd: 1.6, reach: 1.7, spd: 2.6, r: 1.05, ag: 7.5, h: 2.4, sp: { k: 'slam', cd: 8, dmg: 460, rad: 3.2, w: .8 } },
  troll: { n: 'Troll rouge', b: 1, rk: 2, hp: 8400, dmg: 540, cd: 1.4, reach: 1.9, spd: 5, r: 1.1, ag: 9, h: 3, sp: { k: 'charge', cd: 9, dmg: 720, dist: 8, w: .75 } },
  necro: { n: 'Nécromancien', b: 1, rk: 2, hp: 5400, dmg: 420, cd: 1.9, range: 9, v: 10, look: 6, spd: 3, r: .6, ag: 10, h: 2.1, sp: { k: 'sum', cd: 13, pet: 'zombie', count: 4, w: .8 } },
  zombie: { n: 'Zombie', b: 1, rk: 0, hp: 600, dmg: 120, cd: 1.3, reach: 1, spd: 2.9, r: .5, ag: 10, h: 1.6, extra: 1, life: 25 },
  chevalier: { n: 'Chevalier noir', b: 1, rk: 3, hp: 17500, dmg: 620, cd: 1.1, reach: 2.2, spd: 5.4, r: 1.1, ag: 11, h: 3, sp: { k: 'charge', cd: 6, dmg: 1050, dist: 10, w: .65 } },
  // Alliés invoqués (chiffres de base, puis bonus du maître)
  squel: { n: 'Squelette', pet: 1, hp: 950, dmg: 150, cd: .9, reach: 1.1, spd: 6.3, r: .45, ag: 8, h: 1.5, life: 5 },
  geant: { n: 'Squelette géant', pet: 1, keep: 1, size: 2.3, hp: 9600, dmg: 1000, cd: 1.5, reach: 2, spd: 5.6, r: 1.1, ag: 11, h: 3.5 }, // keep : vit jusqu'à sa mort, celle de son maître ou la fin de la phase, et bloque la charge du super
  double: { n: 'Double', pet: 1, hp: 2040, part: .3, dmg: 85, cd: .62, range: 7.5, v: 19, look: 18, pierce: 1, boom: 1, quick: 1, spd: 6, r: .58, ag: 11, h: 2.4, life: 8 }, // affiché comme son maître, et tire comme lui : la carte revient (85 à l'aller, 85 au retour)
  dragon: { n: 'Dragon', pet: 1, hp: 6500, dmg: 620, cd: 1.1, range: 7.5, v: 15, look: 1, splash: 2, spd: 6.3, r: 1.2, ag: 10, h: 2.6, life: 18 },
  tourelle: { n: 'Tourelle', pet: 1, hp: 2000, dmg: 150, cd: .55, range: 8.5, v: 20, look: 12, spd: 0, r: .7, ag: 9.5, h: 1.7, life: 14 },
  // Armée du vainqueur
  soldat: { n: 'Soldat', army: 1, hp: 1600, dmg: 170, cd: 1, reach: 1.4, spd: 2.7, r: .5, ag: 7, h: 1.7 },
  cheval: { n: 'Cheval de bois', army: 1, walls: 1, hp: 12500, dmg: 1000, cd: 1.8, reach: 1.9, spd: 2.4, r: 1.4, ag: 0, h: 3.6 },
  // Le boss : un seul par partie, au centre, dès le farm qui suit la deuxième bataille. Il reste jusqu'à sa mort.
  boss: { n: 'Le Colosse', b: 2, rk: 3, extra: 1, hp: 60000, dmg: 620, cd: 1.5, reach: 2.6, spd: 3.4, r: 2.1, ag: 11, h: 5.2, sp: { k: 'slam', cd: 5, dmg: 950, rad: 5.5, w: 1 }, sp2: { k: 'charge', cd: 5, dmg: 900, dist: 12, w: .9 } },
  coeur: { n: 'Cœur', hp: 33000, dmg: 780, vsHero: 4, cd: .6, range: 9, v: 18, look: 7, spd: 0, r: 1.5, ag: 9, h: 3.2 },
};
export const KN = Object.keys(K); KN.forEach((k, i) => { K[k].i = i; K[k].key = k; });

// Dans l'arène, dégâts et soins des héros sont réduits : un combat dure assez longtemps pour esquiver et jouer ses sorts.
export const ARENA_DMG = .4;
// Chaque manche : farm, puis combat d'équipe dans l'arène. Les manches s'enchaînent sans limite jusqu'à la chute d'un château.
export const STAGES = [
  { farm: 'Baby Jo en approche', battle: 'La Bataille de Baby Jo', focus: 0, q: [8, 4, 2, 1], respawn: 5, horse: 1 },
  { farm: 'Testo en approche', battle: 'La Bataille des Hommes', focus: 1, q: [8, 4, 2, 1], respawn: 7, horse: 1.35 },
  { farm: 'JawLine en approche', battle: 'La Bataille des Giga Chad', focus: 2, q: [8, 4, 2, 1], respawn: 9, horse: 1.8 },
  { farm: 'Poire au p\'tit déj', battle: 'La Guerre des Dieux', focus: 2, q: [8, 4, 2, 1], respawn: 11, horse: 2.6 },
];
// Après la 4e manche, tout reste pareil sauf le cheval gagné, de plus en plus fort : une partie finit donc toujours.
export const stageOf = n => n < STAGES.length ? STAGES[n] : { ...STAGES[3], horse: STAGES[3].horse * 1.35 ** (n - 3) };
export const BOSS = { stage: 2, after: 5, bonus: .25, time: 120 }; // after : secondes de farm avant son arrivée ; time : durée du bonus, comptée quand on joue
export const P = { COUNT: 0, FARM: 1, PREP: 2, INTRO: 3, FIGHT: 4, RESULT: 5, END: 7 };
export const TIME = { COUNT: 4, FARM: 120, PREP: 5, INTRO: 3.5, FIGHT: 90, RESULT: 4 };
export const SHOP = [
  { n: 'Armes', d: '+8 % de dégâts pour l\'équipe', cost: [500, 1000, 1700, 2500, 3500], ic: 'sword' },
  { n: 'Armures', d: '+8 % de vie pour l\'équipe', cost: [500, 1000, 1700, 2500, 3500], ic: 'armor' },
  { n: 'Château', d: 'Cœur réparé et +15 % de vie', cost: [600, 1200, 1900, 2800, 3800], ic: 'castle' },
  { n: 'Cheval de bois', d: 'Attaque le Cœur. Plus cher, plus de vie', cost: [1200, 1600, 2100, 2700, 3400], ic: 'horse' },
];
// Prix du prochain achat ; les chevaux s'achètent sans limite, 700 or de plus à chaque fois.
export const priceOf = (i, n) => SHOP[i]?.cost[n] ?? (i === 3 ? 3400 + 700 * (n - 4) : undefined);
// Apparence des tirs : couleur, taille, allongement.
export const LOOK = [['#ffb13b', .3, 1.4], ['#ff5a1f', .55, 1.3], ['#c04bff', .26, 1.4], ['#ffe27a', .62, 1], ['#5fd8ff', .36, 1.8], ['#fff0c9', .15, 4.5], ['#7dff6b', .32, 1.4], ['#8f7bff', .34, 1.5], ['#b9b3a6', .24, 1], ['#ffd23b', .38, 1.2], ['#8b8f99', .75, 1], ['#a6e22e', .3, 1.3], ['#4a4560', .4, 1], ['#fff3a8', .3, 2.8], ['#ff8a2a', .24, 2.6], ['#5fe0c8', .4, 1.1], ['#d6fbff', .55, .7], ['#8a3dff', .5, 1.1], ['#ff8fd8', .34, 1.7], ['#fff0b0', .3, 3.2]];
