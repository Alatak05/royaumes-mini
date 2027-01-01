# Royaumes des Dômes Mini

Jeu mobile en 2 contre 2, dans le navigateur. Chaque manche : 2 min de farm, puis un combat dans l'arène. Les manches s'enchaînent sans limite jusqu'à la destruction d'un château.

Le site publié est à la racine. Le code est dans `source/` ; les chemins ci-dessous partent de là.

- `src/data.js` : tous les chiffres (héros, prix, monstres, durées) ; `node tests/equilibre.mjs` mesure la force de chaque classe dans son rang et contre les autres rangs
- `src/map.js` : la carte, dessinée en texte, et les déplacements
- `src/sim.js` : les règles et les bots, sans affichage
- `src/models.js`, `src/render.js` : personnages et affichage 3D (three.js)
- `src/net.js` : liaison entre téléphones (WebRTC, sinon deux relais MQTT publics)
- `src/main.js` : commandes, salon, écrans
- `node build.mjs` fabrique `site/` (à mettre en ligne) et `solo/` (essai contre des bots)
- `node tests/multi.mjs` : partie à 4 téléphones simulés (`MODE=relais` pour couper WebRTC)
- `node tests/batterie.mjs` : images par seconde, pixels, envois à la puce graphique et saccades sur un écran de 120 Hz simulé (`SITE=dossier` pour comparer deux versions)
- `node tests/joystick.mjs` : joystick jamais bloqué ; `node tests/retour.mjs` : revenir dans sa partie après une déconnexion ; `node tests/visee.mjs` : maintenir pour viser, relâcher pour tirer ; `node tests/fluidite.mjs` : à-coups, délai d'attaque, taps perdus et coupures, avec latence simulée ; `node tests/solidite.mjs` : les classes à distance, rechargement, deux hôtes
- `node tests/touches.mjs` : part des coups qui touchent un ennemi en mouvement ; `node tests/necro.mjs`, `node tests/classes-s2.mjs` et `node tests/classes-s3.mjs` : effets des classes S ; `node tests/tour.mjs` : tirs et choix de cible du château
- `node tests/duels.mjs RANG NOMBRE` et `node tests/parties.mjs NOMBRE` : équilibre des classes, durée des parties

Un téléphone (l'hôte) calcule la partie ; s'il part, un autre reprend avec l'état reçu.
Police Lilita One (OFL), QR code par Kazuhiko Arase (MIT), three.js (MIT).
