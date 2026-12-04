# DZ CONQUEST — V3.0 révisée

Jeu de stratégie et de gestion en monde ouvert 3D, exécuté dans le navigateur et hébergé sur GitHub Pages.

## Démarrage
1. Décompresser l'archive.
2. Publier le contenu du dossier `DZCONQ` sur GitHub Pages (le fichier `index.html` doit être à la racine publiée).
3. Ouvrir le site avec un navigateur moderne compatible WebGL.
4. Cliquer sur **Initialiser le monde**, puis choisir un emplacement sur le terrain.

Une connexion Internet est nécessaire pour charger Three.js, Pyodide et les modules Three.js depuis leurs CDN.

## Architecture active
- `index.html` : interface et ordre de chargement des ressources.
- `Engine/` : moteur 3D, contrôles, interface, pont JavaScript/Python et personnage.
- `Python/` : simulation, état du monde, économie, population, constructions, unités, combat, diplomatie et IA exécutés dans Pyodide.
- `data/` : catalogues et paramètres du jeu.
- `styles/` : feuille de style active.
- `assets/Characters/worker/khadam.glb` : modèle universel du travailleur, avec animations `walk` et `run`.
- `assets/algeria_relief.png` : ressource de relief.

## Personnage Khadam
Le module `Engine/dz_worker_model.js` est chargé dynamiquement au démarrage. Il utilise GLTFLoader et SkeletonUtils de la même version de Three.js que le moteur. Le chemin du modèle respecte exactement la casse du dossier `Characters`, nécessaire à GitHub Pages.

Si le chargement du GLB échoue (réseau, CDN ou fichier indisponible), le moteur conserve un personnage procédural de secours afin que le démarrage ne soit pas bloqué.

## Vérifications réalisées dans cette révision
- Vérification syntaxique des fichiers JavaScript.
- Compilation syntaxique des modules Python.
- Vérification du chemin et de la structure GLB (glTF 2.0, animations `walk` et `run`).
- Suppression des copies V2 redondantes et des anciens fichiers dupliqués dans `styles/`.
- Suppression des anciens modules JavaScript V2/V3 non chargés par l'application active et sans dépendance identifiée ; les modules Python du moteur Pyodide ont été conservés.

## Limites
Cette révision corrige l'intégration et le chargement du personnage Khadam et nettoie les copies redondantes. Elle ne constitue pas une validation fonctionnelle complète dans un navigateur réel : les interactions, le rendu WebGL et les appels Pyodide doivent encore être testés sur le site GitHub Pages publié.
