# ZOMBIE MAZOUTBIC™ — FPS zombie en HTML

Survie contre des vagues de zombies dans une ville, en solo ou en multijoueur jusqu'à 6 joueurs. Objectif de chaque vague : tuer tous les zombies (il n'y a plus de chrono). Tout tourne dans le navigateur (three.js), sans installation.

**Jouer :** https://snix-co.github.io/Zombie/

## Multijoueur

1. Un joueur (l'hôte) clique sur **MULTIJOUEUR → Créer une partie**. Un code de 5 lettres s'affiche.
2. Les autres cliquent sur **MULTIJOUEUR**, tapent le code, puis **Rejoindre**.
3. L'hôte clique sur **Lancer la partie**.

La connexion se fait en pair-à-pair (WebRTC avec PeerJS) : il n'y a pas de serveur à payer, et le jeu reste sur GitHub Pages. Le PC de l'hôte calcule les zombies, donc l'hôte doit garder son onglet ouvert. Chacun garde son argent, ses armes et son butin dans sa propre sauvegarde. Un joueur mort revient à la vague suivante tant qu'un coéquipier survit. Le jeu essaie d'abord une connexion directe entre les deux appareils ; si elle est bloquée (4G, box, réseau d'école…), il passe automatiquement par un relais internet gratuit (serveurs MQTT publics EMQX / HiveMQ / Mosquitto, en connexion sécurisée). Aucun compte ni serveur à installer. Les deux joueurs doivent avoir rechargé la dernière version du jeu, et l'hôte doit garder l'écran multijoueur ouvert, au premier plan.

## Sur téléphone / tablette
Sur iPhone, pour jouer en plein écran : dans Safari, Partager → « Sur l'écran d'accueil », puis lance le jeu depuis l'icône (ou masque la barre d'outils de Safari). Le menu s'adapte aux petits écrans : boutons sur 2 ou 3 colonnes.
Ouvre le lien GitHub Pages sur ton téléphone et tiens-le **en mode paysage**. Les commandes tactiles s'activent toutes seules (réglable dans Paramètres → Graphismes → Commandes tactiles).
- **Pouce gauche** : joystick pour marcher (pousse à fond vers le haut = sprint) ; en voiture, il sert à conduire
- **Glisser à droite** : regarder autour
- **CONSTRUIRE** : mode barricades (TIRER devient POSER, RECHARGER devient TOURNER, CHANGER D'ARME devient MATÉRIAU)
- **Boutons** : TIRER (on peut glisser dessus pour viser en tirant), VISER, RECHARGER, CHANGER D'ARME, SAUTER, ACCROUPIR (en sprintant = glissade), PRATISH (ouvre sa boutique où que tu sois), GRENADE, COLLANTE, TÉLÉPHONE, SOIN, LAMPE, MONTER (près d'une voiture), PAUSE, PLEIN ÉCRAN
- **En voiture** : FREIN, SORTIR, GYRO, REPLACER ; Mazoutmobile : TIRER = minigun, ROQUETTES ; MazoutX : maintiens **PROPULSEURS** pour décoller
- **TÉLÉPHONE** devient **BOOM** dès qu'une bombe collante est posée
- Sur iPhone, pour jouer en plein écran : bouton Partager de Safari → « Sur l'écran d'accueil », puis lance le jeu depuis l'icône.
- Sur téléphone, la qualité graphique démarre en « moyenne » pour rester fluide.

## Commandes par défaut (modifiables dans Paramètres → Contrôles)

| Action | Touche |
|---|---|
| Se déplacer | Z Q S D sur AZERTY (W A S D sur QWERTY) |
| Tirer / Viser | Clic gauche / Clic droit |
| Recharger | R |
| Changer d'arme (pistolet ↔ principale) | E ou molette |
| Sprint (illimité) | MAJ |
| Glissade | sprinter puis ALT |
| S'accroupir / Sauter | ALT / ESPACE |
| Grenade / Bombe collante | G / T |
| Téléphone détonateur (puis clic gauche) | Flèche du haut |
| Trousse de soins | H |
| Parler à Pratish (boutique) / Voiture | F |
| Lampe torche | L |
| Gyrophares (Mazoutmobile) | K |
| Propulseurs de la MazoutX (maintenir) | X |
| Mode construction (barricades) | B |
| Remettre le véhicule à sa place (près de Pratish) | N |
| Tourelle de la Mazoutmobile : minigun / RPG | clic gauche / clic droit (en conduisant) |
| Panneau admin | F2 |
| Pause | ÉCHAP |

## Retour
Une **flèche ←** reste toujours en haut à gauche sur les écrans qui ont un retour (paramètres, tutoriel, aide, multijoueur, admin, pause, boutique ouverte en pleine vague). À la manette, **ROND** (ou B sur Xbox) fait la même chose.

## Manette (DualSense PS5, DualShock 4, Xbox…)
Branche la manette en USB ou en Bluetooth (sur iPhone : Réglages → Bluetooth, maintiens PS + Create jusqu'à ce que la barre lumineuse clignote), appuie sur un bouton, puis coche **Activer la manette** dans **Paramètres → Manette**. On y règle aussi la sensibilité de visée, l'inversion de l'axe vertical, la zone morte des sticks et les vibrations (Chrome et Edge).

| À pied | Bouton | En voiture | Bouton |
|---|---|---|---|
| Se déplacer / regarder | sticks gauche / droit | Accélérer / freiner (dosage analogique) | R2 / L2 |
| Tirer / viser | R2 / L2 | Tourner / regarder autour | stick gauche / droit |
| Sauter / s'accroupir | CROIX / ROND | Frein à main | CROIX |
| Recharger / changer d'arme | CARRÉ / TRIANGLE | Sortir | CARRÉ ou FLÈCHE HAUT |
| Grenade / bombe collante | R1 / L1 | Propulseurs (MazoutX) | TRIANGLE |
| Sprinter | L3 | Minigun / roquettes (Mazoutmobile) | R1 / L1 |
| Parler / monter en voiture | FLÈCHE HAUT | Gyrophares | ROND |
| Téléphone / BOOM | FLÈCHE BAS | Replacer le véhicule | FLÈCHE GAUCHE |
| Soin / boutique de Pratish | FLÈCHE GAUCHE / DROITE | | |
| Mode construction / lampe | CREATE / R3 | | |
| Pause | OPTIONS | | |

Dans les menus et la boutique : croix directionnelle ou stick gauche pour se déplacer, CROIX pour valider, ROND pour revenir, L1 / R1 pour changer d'onglet. Sur téléphone, les boutons tactiles se cachent quand on joue à la manette.

## Tutoriel
Le bouton **TUTORIEL** du menu principal (et de la pause) explique le jeu en 11 étapes : but du jeu, déplacements, combat, zombies spéciaux, combos et contrats, Pratish, mazout et feu, barricades, véhicules, multijoueur et manette. Les commandes affichées suivent tes réglages, et on peut basculer entre clavier, téléphone et manette.

## Contenu

- **Ville** (`city.glb`, « Mazoutbic City » de Snix, réduite de 54 Mo à 7,7 Mo, sans les arrêts de bus) : tu commences au centre, au pied de la **tour d'énergie**. On est à taille humaine : on peut entrer dans les bâtiments (portes ouvertes, marches et étages). Des murs invisibles entourent la ville ; les zombies arrivent de l'extérieur et traversent la bande vide qui l'entoure.
- **Éclairage de nuit** : des dizaines de lampadaires le long de toutes les routes et du parking. La pizzeria a ses lustres allumés, son néon rose, une rampe lumineuse au-dessus de l'entrée, des lanternes sur les façades et une guirlande sur la terrasse. Les villas Martinetti et Ali ont des appliques, des bornes dans le jardin et l'allée, et leurs pièces sont éclairées. La favela a ses fenêtres allumées, des guirlandes multicolores et des ampoules nues. Pour rester fluide, seules quelques vraies lampes (2 en qualité basse, 3 en moyenne, 6 en haute) suivent la caméra ; le reste est fait de halos et de taches de lumière au sol.
- **Zombies spéciaux** : le **Cracheur de mazout** (dès la vague 3, bidon rouge dans le dos) attaque de loin, salit l'écran et laisse des flaques inflammables ; le **Gonflé** (dès la vague 4) explose en mourant et emporte ses voisins ; le **Hurleur** (dès la vague 6) accélère les zombies autour de lui.
- **Vagues spéciales** (dès la vague 4) : brouillard toxique (argent ×1,3), panne de courant (argent ×1,4), lune rouge (zombies plus forts, argent ×2) et la Horde.
- **Combos** : 5, 10, 20 puis 35 zombies d'affilée multiplient l'argent par 1,2, 1,5, 2 puis 2,5 (5 secondes entre deux zombies).
- **Contrats de Pratish** : un objectif par vague, avec une prime (tirs à la tête, zombies brûlés, explosés, écrasés, combo, peu de dégâts…).
- **Radar** : zombies en rouge, spéciaux en orange, Pratish en jaune, voiture en bleu, coéquipiers en turquoise. Les derniers zombies de la vague y sont toujours indiqués. Se désactive dans Paramètres → Graphismes.
- **Fluidité** : la ville est découpée en zones avec 3 niveaux de détail (environ 6 fois moins de triangles à dessiner qu'en v3.8), les zombies lointains sont simplifiés, seules les lampes utiles sont calculées, et la résolution s'ajuste toute seule quand ça rame.
- **Cinématique** : à chaque début de vague 1, un avion s'écrase sur la tour d'énergie. Il faut survivre avec Pratish aux monstres qui règnent sur ce monde (ESPACE ou PASSER pour la sauter).
- **Constructions** (onglet CONSTRUCTIONS chez Pratish) : 🪵 Bois (150 $, 450 PV), 🧱 Brique (350 $, 1 300 PV), 🔩 Métal (650 $, 2 800 PV, à pointes qui blessent les zombies). Tu commences avec 2 bois.
- **Mode construction** (touche B, ou bouton CONSTRUIRE sur téléphone) : pose tes constructions uniquement sur la bande autour de la ville. Clic pour poser, R pour tourner, E (ou MATÉRIAU) pour choisir bois / brique / métal. Chaque barricade a une barre de vie ; les zombies s'arrêtent pour la casser. Vise une barricade pour la réparer (en $) ou la remplacer par un matériau plus solide. 40 barricades maximum, gardées d'une vague à l'autre.
- **Livraison par avion** : à chaque vague, un avion cargo largue en parachute la cargaison de Pratish. Il ne reçoit que 150 balles de minigun et 4 roquettes par vague : après, c'est la rupture de stock jusqu'au prochain avion.
- **Nuit** : les vagues se jouent de nuit, sans limite de temps.
- **Zombies** : rôdeurs, coureurs, colosses, et un boss toutes les 5 vagues. Ils courent plus vite tant qu'ils sont loin de vous.
  - **Démembrement** : selon l'endroit touché, un bras, une jambe ou la tête peut sauter.
  - Un zombie qui perd une jambe, ou presque toute sa vie, se met à **ramper**.
  - En fin de vague, un cri retentit et les derniers zombies deviennent **enragés**.
- **Ali le géant** : au début de la vague 3, Ali (géant) sort de terre et lance « Mais madame Mathis mange une crêpe au mazout » (bulle au-dessus de sa tête). Aussitôt, des avions traversent le ciel et s'écrasent : 2 lanceurs NASAMS tirent chacun 4 missiles (traînées de comète), et on peut aussi abattre les avions en tirant dessus. Tout se passe au milieu de la ville, chez Pratish. Dans le panneau admin, « Faire venir Ali » le déclenche (tout de suite pendant une vague, sinon dès que la vague commence) et on peut changer sa question.
- **Panneau admin** : en plus des commandes habituelles, « Tuer 99 % » élimine tous les zombies sauf un.
- **Mr. Martinetti** : le boss de la vague 5. Il sort du sol avec son propre son (`s_martinetti.mp3`) ; sa tête est `face_martinetti.png`.
- **Pratish le marchand** (« le marchand de crêpes au mazout ») : elle vend armes, munitions, explosifs, gilet et améliorations, et rachète cartes et bijoux. Elle s'ouvre entre les vagues, et à tout moment si tu vas lui parler (F).
- **Armes** : Pistolet, Desert Eagle, MP5, Fusil artisanal, M4 animé, Sniper, Minigun, RPG, SMG Plasma, **Appollo-K17** (2 899 $, cadence très élevée, chargeur de 45), **Pistolet de détresse** (fusée éclairante qui rebondit, éclaire et enflamme le mazout), et la **Mazout Machine** (6 967 $, `w_mazout.glb`) : un extincteur rempli de mazout, tenu par le réservoir rouge, le flexible vers l'avant. Il crache un jet de liquide noir à courte portée (7 m) mais très puissant, sur plusieurs zombies à la fois, et les englue (ralentis). Ses munitions se comptent en litres (réservoir de 3,5 L, 4 L une fois amélioré).
- **Flaques de mazout** : la Mazout Machine et la Mazoutmobile (par son pot d'échappement) laissent des flaques. Tire dessus, lance une fusée ou fais exploser quelque chose à côté : elles prennent feu, le feu se propage aux flaques voisines et brûle les zombies (et toi, si tu marches dedans).
- **Améliorations d'armes** (onglet AMÉLIORATIONS) : chaque arme possédée peut monter de 3 niveaux (dégâts et chargeur ; pour la Mazout Machine : portée plus large et réservoir de 4 L).
- **Véhicules** (onglet VÉHICULES chez Pratish, avec leurs stats) :
  - Lotus Elise : 30 000 $
  - Vapid Dominator GTX : 47 500 $
  - Grotti Carbonizzare : 65 000 $
  - Mazoutmobile (blindée) : 100 000 $ (tourelle minigun + 2 RPG, gyrophares, traînée de mazout)
  - **MazoutX** : 150 000 $. Des propulseurs au mazout sous les roues la font décoller (X, ou PROPULSEURS sur téléphone). Réservoir de 10 L (jusqu'à 45 L amélioré), à remplir chez Pratish (onglet MUNITIONS, 25 $ le litre). Plus elle vole haut, plus elle consomme : 1 L par minute à 5 m, 1 L toutes les 30 s à 15 m, 1 L toutes les 5 s à 50 m. La consommation s'améliore aussi (onglet AMÉLIORATIONS).
  
  Toutes les voitures ont de vraies suspensions (la carrosserie s'enfonce, tangue et roule dans les virages), et la caméra ne traverse plus les murs. Les véhicules s'abîment : fumée du moteur, carrosserie cabossée, puis explosion. Ils sont réparés gratuitement entre les vagues.
- **Sauvegarde** automatique dans le navigateur, avec export et import d'un fichier `.json`.
- **Panneau admin** : appuie sur F2 et entre le code 7800 (le code est visible dans le fichier, c'est un jeu, pas une vraie sécurité).

## Fichiers

Tous les fichiers sont à la racine du dépôt :

- `index.html` : le jeu
- `*.glb` et `city_colliders.json` : les modèles 3D et les collisions de la ville
- `*.mp3` : les sons et la musique
- `face_pratish.jpg`, `face_ali.jpg` : les têtes de Pratish et d'Ali

Pour jouer en local, lance `python -m http.server 8000` dans le dossier, puis ouvre `http://localhost:8000`. Un double-clic sur `index.html` ne charge pas les modèles 3D.

## Crédits

- three.js (licence MIT) et PeerJS (licence MIT)
- Police « Tactique HUD » : Chakra Petch (Cadson Demak, licence SIL Open Font License)
- Modèles sous licence CC-BY 4.0 (Sketchfab) :
  - Appollo-K17 : « Low-Poly Pistollo 77 » par TastyTony — https://sketchfab.com/3d-models/low-poly-pistollo-77-4b67649d0e78482b9492e0826bfdca40
  - Pistolet de détresse : « Flare Gun » par PatrykKamionka — https://sketchfab.com/3d-models/flare-gun-5a53a579ab7a454ebd55e30fb52bf101
  - Avion de la cinématique : « Plane » par Noah — https://sketchfab.com/3d-models/plane-4c3598cd0ba547aeb10a4833d6a36566
  - MazoutX : « Tesla Roadster 2.0 » par Michael — https://sketchfab.com/3d-models/tesla-roadster-20-will-be-enchanced-soon-8d5da3904e434fc3830edf558cb9014d
- Modèles 3D et sons fournis par le propriétaire du dépôt : la plupart des sons viennent de Pixabay, et les modèles sont à créditer selon leur licence d'origine.
