# DEAD WAVE — FPS zombie en HTML

Jeu de tir à la première personne dans une ville, avec des vagues de zombies, une marchande, des armes 3D, une voiture à conduire, une sauvegarde et un panneau admin. Tout tourne dans le navigateur (three.js), sans installation.

## Publier sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `dead-wave`).
2. Envoie **tout le dossier** : `index.html` + le dossier `assets/` (les modèles 3D). Sans `assets/`, le jeu se lance dans une arène simplifiée.
3. Va dans **Settings → Pages**, choisis la branche `main` et le dossier `/ (root)`, puis enregistre.
4. Au bout d'une minute, le jeu est en ligne sur `https://TON-PSEUDO.github.io/dead-wave/`.

## Jouer en local

Les navigateurs bloquent le chargement des modèles 3D quand on ouvre `index.html` en double-clic. Lance plutôt un petit serveur dans le dossier :

```bash
python -m http.server 8000
```

Puis ouvre `http://localhost:8000`. Avec VS Code, l'extension « Live Server » fait la même chose.

## Commandes par défaut (modifiables dans Paramètres → Contrôles)

| Action | Touche |
|---|---|
| Se déplacer | Z Q S D sur AZERTY (W A S D sur QWERTY) |
| Tirer / Viser | Clic gauche / Clic droit |
| Recharger | R |
| Changer d'arme (pistolet ↔ principale) | E ou molette |
| Sprint (barre d'endurance) | MAJ |
| S'accroupir / Sauter | ALT / ESPACE |
| Grenade / Bombe collante | G / T |
| Téléphone détonateur (puis clic gauche) | Flèche du haut |
| Trousse de soins | H |
| Monter / descendre de la voiture | F |
| Lampe torche | L |
| Panneau admin | F2 |
| Pause | ÉCHAP |

Les FPS s'affichent en petit en haut à gauche. La luminosité se règle dans Paramètres → Graphismes.

## Contenu

- **Ville** jouable avec bâtiments, routes et collisions.
- **Zombies** animés : rôdeurs, coureurs, colosses et un boss toutes les 5 vagues. Certains sortent de terre.
- **Butin** : argent (10 à 500 $), cartes à collectionner (4 raretés, bonus quand une série est complète) et bijoux à revendre.
- **Raven la marchande** entre les vagues : armes avec aperçu 3D et prix, munitions, explosifs, gilet, améliorations, revente et album de collection.
- **Armes** : Pistolet, Desert Eagle, MP5, Fusil artisanal, M4 (animations de bras fournies), Sniper, Minigun, RPG, SMG Plasma.
- **Voiture** : la Lotus jaune coûte 20 000 $. Une fois achetée, F pour conduire ; elle écrase les zombies.
- **Sauvegarde** automatique dans le navigateur, avec export et import d'un fichier `.json` (Paramètres → Sauvegarde).
- **Panneau admin** (F2, ou bouton dans les menus), code `7800` : argent, toutes les armes, munitions, explosifs, améliorations, cartes, voiture, mode Dieu, munitions infinies, tuer les zombies, boss, changer de vague.
  ⚠ Le code se trouve dans le fichier HTML : n'importe qui qui lit le code sur GitHub peut le trouver. C'est un jeu, pas une vraie protection.

## Mémoire

Les textures ont été réduites (1024 px au maximum, souvent 512) et compressées en WebP, et les modèles sont compressés (meshopt). Le dossier `assets/` fait environ 5 Mo. En jeu, le tas JavaScript tourne autour de 30 à 40 Mo et la mémoire graphique reste bien en dessous de 300 Mo. Sur un petit PC, mets la qualité sur « Basse ».

## Modèles 3D

Les modèles (ville, zombie, marchande, armes, Lotus) viennent des fichiers que tu as fournis. Ils ont été convertis de FBX en GLB, avec des textures et des maillages allégés. Si tu les as téléchargés sur Sketchfab ou ailleurs, vérifie la licence de chacun. Beaucoup sont en CC-BY : dans ce cas, ajoute ici le nom de l'auteur et le lien du modèle avant de publier.

| Fichier | Utilisé pour |
|---|---|
| `city.glb` + `city_colliders.json` | la ville et ses collisions |
| `car.glb` | la Lotus (extraite du pack de la ville) |
| `zombie.glb` | les zombies |
| `merchant.glb` | Raven la marchande |
| `w_m4.glb` | les bras animés et le M4 |
| `w_mp5.glb`, `w_deagle.glb`, `w_homemade.glb`, `w_sniper.glb`, `w_gatling.glb`, `w_rpg.glb`, `w_scifi.glb` | les autres armes |
