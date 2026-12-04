# DZ CONQUEST — Architecture technique révisée

## Exécution
Le jeu est une application web statique destinée à GitHub Pages. Le navigateur exécute le rendu 3D et les interactions en JavaScript/Three.js. Pyodide exécute la simulation Python côté navigateur, sans serveur Python local.

## Chaîne de démarrage
1. `index.html` charge les styles, Three.js global, Pyodide et les catalogues.
2. Les scripts différés chargent dans l'ordre : `dz_python_bridge.js`, `dz_world.js`, `dz_controls.js`, `dz_hud.js`, `dz_main.js`.
3. `DZ.init()` initialise la scène 3D.
4. Le module `dz_worker_model.js` est importé dynamiquement ; il charge `assets/Characters/worker/khadam.glb`.
5. Le pont charge les modules Python depuis `Python/` et importe `Python.main`.
6. Les contrôles et l'interface sont activés. La partie peut alors être initialisée et le joueur choisit librement son point de départ.

## Responsabilités
- **JavaScript / Three.js** : scène, caméra, terrain, rendu, unités visuelles, interactions, interface, animations GLB et stockage navigateur.
- **Python / Pyodide** : état de simulation, joueurs, villes, bâtiments, ressources, économie, population, unités, armées, déplacements, combat, diplomatie, sauvegarde et IA.
- **`data/`** : catalogues de référence utilisés par l'interface et les systèmes qui les consomment.
- **`assets/`** : modèles et ressources visuelles.

## Personnage universel
`Engine/dz_worker_model.js` utilise un import map pour résoudre les imports `three` et `three/addons/`. Le fichier GLB est conservé sous `assets/Characters/worker/khadam.glb`. Le chemin est sensible à la casse sur GitHub Pages. Chaque instance reçoit un identifiant interne unique, sans changer le nom visuel du modèle. En cas d'échec de chargement, le moteur retombe sur le personnage procédural de secours.

## Règles de maintenance
1. Ne pas supprimer un module simplement parce qu'il n'est pas référencé directement dans `index.html` : vérifier les appels indirects et les imports Python.
2. Conserver les chemins et la casse des fichiers strictement identiques aux références.
3. Toute modification du chargement doit être testée sur GitHub Pages, où les chemins relatifs et la casse sont appliqués.
4. Tester le démarrage, la sélection du point initial, la création des deux personnages, les constructions, les sauvegardes et la boucle de jeu après chaque évolution.
5. Garder une solution de secours si le modèle externe ne peut pas être chargé.
