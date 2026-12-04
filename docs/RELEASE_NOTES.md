# Notes de révision — DZ CONQUEST

## Nettoyage
- Suppression du dossier `legacy_v2/`, qui contenait une copie de fichiers V2 non chargée par V3.
- Suppression des copies redondantes `styles/Engine/`, `styles/data/` et `styles/assets/`.
- Suppression de l'ancien `styles/index.html` et des feuilles CSS V2 non référencées.
- Suppression de 18 anciens modules `Engine/dz_*.js` non chargés par `index.html` et sans appel identifié dans le moteur actif.
- Conservation des modules Python chargés par le pont Pyodide.

## Correction Khadam
- Correction de la casse du chemin du GLB : `assets/Characters/worker/khadam.glb`.
- Ajout d'un import map Three.js pour permettre la résolution de `three` et `three/addons/` par GLTFLoader et SkeletonUtils.
- Chargement dynamique du module `dz_worker_model.js` au démarrage.
- Chargement du modèle avant le choix de la position initiale.
- Identifiants internes uniques pour plusieurs personnages Khadam.
- Conservation d'un personnage procédural de secours si le GLB ne peut pas être chargé.
- Correction de la variable `female` non définie dans le personnage procédural de secours.

## Contrôles effectués
- Syntaxe : 16 fichiers JavaScript vérifiés avec `node --check`, aucune erreur.
- Syntaxe : 38 fichiers Python analysés, aucune erreur.
- Références locales de `index.html` : toutes présentes.
- Fichiers Python déclarés dans le pont Pyodide : 32/32 présents.
- GLB : fichier présent, format glTF 2.0, animations `walk` et `run`.
- Test Python de base : création d'une nouvelle partie et fondation d'une capitale à des coordonnées fournies réussies.

## Limite connue
Le rendu WebGL, le chargement CDN et les clics doivent être validés sur le site GitHub Pages réel. Le test automatisé de navigateur n'a pas pu être mené à terme dans l'environnement de préparation. Cette archive est syntaxiquement vérifiée, mais ne doit pas être présentée comme une recette de test navigateur complète.
