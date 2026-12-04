# DZ CONQUEST — Rebuild initial

Prototype de stratégie 3D navigateur, reconstruit sur une base minimale et cohérente.

## Lancer
Publier le contenu du dossier sur GitHub Pages (racine du dépôt), puis ouvrir `index.html`. Le modèle est chargé depuis `assets/Characters/worker/khadam.glb`.

## Fonctionnalités
- Terrain 3D, ressources visuelles (bois, nourriture, pierre).
- Deux Khadam au départ, chargés depuis le GLB fourni.
- Animations `walk` et `run` si elles existent dans le GLB ; animation d'attente neutre par défaut (aucune animation idle n'est inventée).
- Sélection, déplacement au clic droit, récolte, construction d'une maison, ressources et sauvegarde locale.
- Three.js chargé uniquement en ES modules (pas de `three.min.js` déprécié, pas de Pyodide).

## Limites de cette première base
Il s'agit d'un nouveau socle jouable, pas d'une reprise de toutes les fonctionnalités historiques. Combat, diplomatie, IA, commerce avancé, carte algérienne détaillée et pathfinding autour des obstacles restent à développer.
