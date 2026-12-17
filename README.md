# ZOMBIE MOZAMBIC™ — FPS zombie en HTML

Survie contre des vagues de zombies dans une ville, en solo ou en multijoueur jusqu'à 6 joueurs. Objectif de chaque vague : tuer tous les zombies (il n'y a plus de chrono). Tout tourne dans le navigateur (three.js), sans installation.

**Jouer :** https://snix-co.github.io/Zombie/

## Multijoueur

1. Un joueur (l'hôte) clique sur **MULTIJOUEUR → Créer une partie**. Un code de 5 lettres s'affiche.
2. Les autres cliquent sur **MULTIJOUEUR**, tapent le code, puis **Rejoindre**.
3. L'hôte clique sur **Lancer la partie**.

La connexion se fait en pair-à-pair (WebRTC avec PeerJS) : il n'y a pas de serveur à payer, et le jeu reste sur GitHub Pages. Le PC de l'hôte calcule les zombies, donc l'hôte doit garder son onglet ouvert. Chacun garde son argent, ses armes et son butin dans sa propre sauvegarde. Un joueur mort revient à la vague suivante tant qu'un coéquipier survit. Le jeu essaie d'abord une connexion directe entre les deux appareils ; si elle est bloquée (4G, box, réseau d'école…), il passe automatiquement par un relais internet gratuit (serveurs MQTT publics EMQX / HiveMQ / Mosquitto, en connexion sécurisée). Aucun compte ni serveur à installer. Les deux joueurs doivent avoir rechargé la dernière version du jeu, et l'hôte doit garder l'écran multijoueur ouvert, au premier plan.

## Sur téléphone / tablette
Ouvre le lien GitHub Pages sur ton téléphone et tiens-le **en mode paysage**. Les commandes tactiles s'activent toutes seules (réglable dans Paramètres → Graphismes → Commandes tactiles).
- **Pouce gauche** : joystick pour marcher (pousse à fond vers le haut = sprint) ; en voiture, il sert à conduire
- **Glisser à droite** : regarder autour
- **Boutons** : TIRER (on peut glisser dessus pour viser en tirant), VISER, RECHARGER, CHANGER D'ARME, SAUTER, ACCROUPIR (en sprintant = glissade), PRATISH (ouvre sa boutique où que tu sois), GRENADE, COLLANTE, TÉLÉPHONE, SOIN, LAMPE, MONTER (près d'une voiture), PAUSE, PLEIN ÉCRAN
- **En voiture** : FREIN, SORTIR, GYRO, REPLACER ; voiture de police : TIRER = minigun, ROQUETTES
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
| Gyrophares (police) | K |
| Remettre le véhicule à sa place (près de Pratish) | N |
| Tourelle de la police : minigun / RPG | clic gauche / clic droit (en conduisant) |
| Panneau admin | F2 |
| Pause | ÉCHAP |

## Contenu

- **Ville** : toute la ville est accessible, et les zombies apparaissent autour de toi où que tu sois.
- **Nuit** : les vagues se jouent de nuit, sans limite de temps.
- **Zombies** : rôdeurs, coureurs, colosses, et un boss toutes les 5 vagues. Certains sortent de terre.
  - **Démembrement** : selon l'endroit touché, un bras, une jambe ou la tête peut sauter.
  - Un zombie qui perd une jambe, ou presque toute sa vie, se met à **ramper**.
  - En fin de vague, un cri retentit et les derniers zombies deviennent **enragés**.
- **Ali le géant** : au début de la vague 3, Ali (géant) sort de terre et lance « Mais madame Mathis mange une crêpe au mazout » (bulle au-dessus de sa tête). Aussitôt, des avions traversent le ciel et s'écrasent : 2 lanceurs NASAMS tirent chacun 4 missiles (traînées de comète), et on peut aussi abattre les avions en tirant dessus. Tout se passe au milieu de la ville, chez Pratish. Dans le panneau admin, « Faire venir Ali » le déclenche (tout de suite pendant une vague, sinon dès que la vague commence) et on peut changer sa question.
- **Panneau admin** : en plus des commandes habituelles, « Tuer 99 % » élimine tous les zombies sauf un.
- **Mr. Martinetti** : le boss de la vague 5. Il sort du sol avec son propre son (`s_martinetti.mp3`) ; sa tête est `face_martinetti.png`.
- **Pratish le marchand** (« le marchand de crêpes au mazout ») : elle vend armes, munitions, explosifs, gilet et améliorations, et rachète cartes et bijoux. Elle s'ouvre entre les vagues, et à tout moment si tu vas lui parler (F).
- **Armes** : Pistolet, Desert Eagle, MP5, Fusil artisanal, M4 animé, Sniper, Minigun, RPG, SMG Plasma.
- **Véhicules** (onglet VÉHICULES chez Pratish, avec leurs stats) :
  - Lotus Elise : 30 000 $
  - Vapid Dominator GTX : 47 500 $
  - Grotti Carbonizzare : 65 000 $
  - Police Interceptor blindée : 100 000 $ (tourelle minigun + 2 RPG, gyrophares)
  
  Les véhicules s'abîment : fumée du moteur, carrosserie cabossée, puis explosion. Ils sont réparés gratuitement entre les vagues.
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
- Modèles 3D et sons fournis par le propriétaire du dépôt : la plupart des sons viennent de Pixabay, et les modèles sont à créditer selon leur licence d'origine.
