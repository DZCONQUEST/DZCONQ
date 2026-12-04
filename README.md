# DZ CONQUEST V5.0 — base RTS modulaire

Cette version est une refonte JavaScript/Three.js destinée à remplacer le prototype V4. Elle n'utilise plus Python/Pyodide : le moteur tourne dans le navigateur, plus simplement sur GitHub Pages.

## Installation GitHub Pages
1. Téléverser le contenu du dossier `DZCONQUEST_V5` à la racine du dépôt `DZCONQ` (pas le dossier parent).
2. Vérifier que `index.html` est à la racine.
3. Activer GitHub Pages sur la branche et le dossier habituels.
4. Recharger le site avec Ctrl+F5.

Connexion internet nécessaire pour charger Three.js depuis jsDelivr.

## Systèmes présents
- Terrain 3D, caméra orbitale, zoom et éclairage avec ombres.
- Deux Khadam au départ, sélection et déplacement au clic droit.
- Ressources food/wood/gold/stone et gisements visuels.
- Récolte par Khadam, construction avec placement sur terrain et progression.
- Maisons et capacité de population.
- Catalogue de bâtiments économiques, militaires, défensifs, technologiques et spéciaux.
- Unités : Khadam, milicien, archer, éclaireur, chevalier, moine, bélier et trébuchet.
- Entraînement, file de formation simple, combat de base et adversaire scripté.
- Quatre âges, sauvegarde locale et chargement.
- Personnages procéduraux articulés avec animation de marche, travail et attaque.
- Bâtiments 3D originaux avec formes propres; moulin avec ailes animées.

## Limites honnêtes de cette livraison
Cette V5 est une base jouable et modulaire, pas encore une reproduction complète d'Age of Empires II. Le système de récolte est abstrait (pas encore de transport vers dépôt), l'IA est scénarisée, les animations de personnages sont procédurales et non des captures motion-capture. Les unités de siège, moines, navires, technologies, formations, garnisons, brouillard de guerre et campagnes demandent encore leurs systèmes dédiés. Le modèle GLB `khadam.glb` n'est pas inclus : le chargeur le cherchera dans `assets/Characters/worker/khadam.glb`, puis utilisera le personnage procédural si le fichier manque.

## Personnages et bâtiments GLB sous licence ouverte
Les modèles originaux d'AoE II ne sont pas fournis. Pour obtenir des assets réels compatibles GLB, consulter les packs CC0/à licence libre ci-dessous :
- Quaternius Medieval Village Pack (CC0) : https://poly.pizza/bundle/Medieval-Village-Pack-NsHhjhlrfY
- Medieval Villager riggé (CC0) : https://grab3d.com/models/characters/medieval-villager/
- Villager avec animations (licence Poly Molly Free) : https://polymolly.dev/characters/villager
- Pack village médiéval : https://shuriken.studio/kits/medieval-village

Après téléchargement légal, placer le modèle du travailleur dans `assets/Characters/worker/khadam.glb`. Les autres GLB seront ajoutés dans leurs dossiers et raccordés au catalogue par les prochaines étapes.

## Structure
- `src/main.js` : orchestration du jeu et boucle.
- `src/core/world.js` : terrain, lumière et ressources.
- `src/entities/characters.js` : personnages et animation.
- `src/entities/buildings.js` : modèles des constructions.
- `src/data/catalog.js` : coûts, statistiques et âges.
- `src/systems/` : économie, IA, sauvegarde et commandes.

## Compatibilité
Navigateur récent avec WebGL2 recommandé. Les performances sont volontairement limitées (pixel ratio 1.5, géométrie simplifiée). Aucune installation locale n'est requise.
