# Zombie Mazoutbic™

FPS de survie dans le navigateur, seul ou jusqu'à 6 joueurs. Rien à installer.

**Jouer : https://snix-co.github.io/Zombie/**

Un avion a détruit la tour d'énergie de Mazoutbic, et les morts se sont relevés. Tiens vague après vague, retrouve les quatre pièces de la tour, rends la lumière à la ville et abats le Roi Mazout. Ensuite, les vagues continuent sans fin.

## Nouveautés de la v5.5

Même image, plus de fluidité :

- **Plus d'à-coups** : zombies, effets, armes, voitures et avions sont dessinés une première fois pendant le chargement ou derrière le menu. Le premier tir, une arme neuve ou une voiture ne figent plus l'image, et la boutique s'ouvre d'un coup.
- **Images plus légères** : le sang, les flaques, les barils et les ombres de la ville se dessinent d'un bloc au lieu d'un par un.
- **Mouvements réguliers** : le jeu suit la vraie cadence de l'écran, et la résolution automatique ne fait plus d'allers-retours.
- **Chargement sûr** : chaque modèle est vérifié et repris s'il arrive incomplet. Le jeu ne démarre plus jamais sur une carte vide.
- **Longues parties** : la mémoire reste stable vague après vague.

## Nouveautés de la v5.0

- **Interface refaite** : une seule couleur d'accent, des icônes dessinées pour le jeu, un écran de jeu qui ne montre que l'utile, et un réticule réglable.
- **Une histoire à finir** : quatre pièces à retrouver, la surcharge de la tour, une impulsion par vague, un boss final et un écran de victoire.
- **Mêlée** : couteau, batte cloutée, hache, crêpière en fonte et katana.
- **Cinq armes** : canon scié, arbalète explosive, lance-flammes, lance-grenades et canon Tesla.
- **Crêpes de Pratish** : après chaque vague, un atout à choisir parmi trois. Il y en a 25.
- **Raffinage** : une arme au niveau 3 peut devenir brûlante, électrique, glaciale ou explosive.
- **Ennemis** : chien infecté, Blindé et Torche, des zombies habillés et coiffés, et quatre nouveaux boss aux attaques annoncées au sol. Un toit ne protège plus : ils grimpent.
- **Défenses** : tourelle automatique, barbelés et mines, en plus des murs.
- **Bonus au sol** : mort subite, double paye, munitions max, grand nettoyage, temps mort et second souffle.
- **Carrière** : niveaux, 32 succès, records, camouflages à débloquer, quatre difficultés et un défi différent chaque jour.
- **Ambiance** : pluie et orages, lampadaires qui éclairent la brume, halos, ralenti sur le dernier zombie, et une musique de combat qui suit la tension.
- **À plusieurs** : on relève un coéquipier tombé et on signale un point.
- **Appli** : le jeu s'installe sur le téléphone ou l'ordinateur et démarre même sans réseau.

Les parties sauvegardées en v4 se reprennent telles quelles.

## Commandes

Toutes les touches se changent dans Paramètres, Commandes. Le guide du jeu affiche tes propres réglages.

| Action | Clavier et souris | Manette |
|---|---|---|
| Se déplacer, regarder | Z Q S D, souris | sticks |
| Tirer, viser | clic gauche, clic droit | R2, L2 |
| Recharger, changer d'arme | R, E ou molette | Carré, Triangle |
| Coup de mêlée | V | R3 |
| Sauter, s'accroupir | Espace, Alt | Croix, Rond |
| Sprinter (illimité), glisser | Maj, puis Alt | L3, puis Rond |
| Grenade, bombe collante | G, T | R1, L1 |
| Téléphone détonateur | flèche du haut, puis clic | flèche bas |
| Soin, lampe | H, L | flèche gauche, pavé tactile |
| Agir : Pratish, voiture, tour, coéquipier | F | flèche haut |
| Boutique, n'importe où | C | flèche droite |
| Construire | B | Create |
| Signaler un point (à plusieurs) | clic molette | |
| Pause | Échap | Options |
| En voiture : frein à main, propulseurs, gyrophares, ramener | Espace, X, K, N | Croix, Triangle, Rond, flèche gauche |

**Sur téléphone**, le jeu s'affiche toujours en paysage, même si la rotation est verrouillée. Le joystick est à gauche (à fond vers le haut pour sprinter), on regarde en glissant à droite, et une pastille orange apparaît quand il y a quelque chose à faire. L'aide à la visée, le tir automatique, la taille et l'opacité des boutons se règlent dans Paramètres.

**Pour l'installer sur iPhone** : dans Safari, Partager, puis « Sur l'écran d'accueil ».

**Manette** : branche-la, appuie sur un bouton, puis active-la dans Paramètres, Manette.

## Multijoueur

Un joueur crée une partie et donne le code de 5 caractères ; les autres l'entrent dans Multijoueur. Tout le monde doit avoir la même version. L'appareil de l'hôte fait tourner les zombies : il garde le jeu ouvert. Chacun garde son argent, ses armes et ses crêpes.

La connexion se fait directement entre les joueurs (WebRTC, avec PeerJS). Si le réseau la bloque, le jeu passe tout seul par un relais internet.

## Ce qui rapporte

- **Tête** : plus du double de dégâts, et 50 % d'argent en plus.
- **Combo** : 5, 10, 20 puis 35 zombies d'affilée multiplient l'argent par 1,2, 1,5, 2 puis 2,5.
- **Contrat** : un objectif par vague, avec une prime.
- **Cartes et bijoux** : à vendre à Pratish. Une série complète donne un bonus permanent.
- **Vagues spéciales** : brouillard (×1,3), panne de courant (×1,4), lune rouge (×2), Meute (×1,2) et Horde.

## Panneau admin

F2, ou Admin dans le menu, code 7800. Le code est lisible dans le fichier : c'est un jeu, pas une sécurité.

## Fichiers

Tout est à la racine du dépôt.

| Fichier | Contenu |
|---|---|
| `index.html` | le jeu entier : page, style et code |
| `three.bundle.js`, `peerjs.min.js` | le moteur 3D et le multijoueur, servis par le site |
| `sw.js`, `manifest.webmanifest`, `icon-*.png`, `favicon.png` | l'appli installable |
| `pack.glb` | tous les modèles de la v5 : armes, mêlée, chien, accessoires, boss, défenses, stand, pièces de la tour |
| `*.glb`, `city_colliders.json` | la ville, le zombie, Pratish, les armes et les véhicules |
| `*.mp3`, `*.woff2`, `face_*` | sons, police et visages |

À chaque nouvelle version, change `GAME_VERSION` dans `index.html` : les joueurs reçoivent la mise à jour tout seuls.

Pour jouer en local : `python -m http.server 8000` dans le dossier, puis `http://localhost:8000`. Un double-clic sur `index.html` ne charge pas les modèles 3D.

## Crédits

- three.js et PeerJS, licence MIT
- Police Chakra Petch (Cadson Demak), licence SIL Open Font License
- Modèles sous licence CC-BY 4.0, sur Sketchfab :
  - Appollo-K17 : [Low-Poly Pistollo 77](https://sketchfab.com/3d-models/low-poly-pistollo-77-4b67649d0e78482b9492e0826bfdca40) par TastyTony
  - Pistolet de détresse : [Flare Gun](https://sketchfab.com/3d-models/flare-gun-5a53a579ab7a454ebd55e30fb52bf101) par PatrykKamionka
  - Avion de la cinématique : [Plane](https://sketchfab.com/3d-models/plane-4c3598cd0ba547aeb10a4833d6a36566) par Noah
  - MazoutX : [Tesla Roadster 2.0](https://sketchfab.com/3d-models/tesla-roadster-20-will-be-enchanced-soon-8d5da3904e434fc3830edf558cb9014d) par Michael
- `pack.glb` : modélisé sur Blender pour ce jeu
- Ville, zombie, marchand, autres armes et véhicules : fournis par l'auteur du dépôt. La plupart des sons viennent de Pixabay. Ils sont à créditer selon leur licence d'origine.
