# DZ CONQUEST V4.0 — fondation RTS inspirée d'Age of Empires II

Version web modulaire (Three.js ES modules), destinée à GitHub Pages.

## Installation
1. Décompresser l'archive.
2. Téléverser **le contenu** du dossier `DZCONQUEST_V4_AOE2` à la racine du dépôt GitHub.
3. Dans Settings → Pages, publier `main` / root.
4. Ouvrir le site et faire Ctrl+F5.

## Personnage Khadam
Le moteur tente de charger `assets/Characters/worker/khadam.glb`. Le ZIP ne contient pas ce modèle 3D, car il n'était pas disponible dans les fichiers accessibles lors de cette génération. Si tu possèdes le GLB, place-le à ce chemin exact. En attendant, un personnage provisoire est affiché.

## Contenu présent
- Terrain 3D, caméra orbitale, sélection multiple et déplacement par clic droit.
- Ressources nourriture, bois, or et pierre avec gisements et collecte.
- Khadam, milicien, archer et éclaireur (modèles provisoires hors Khadam).
- Bâtiments économiques, militaires, défensifs et spéciaux dans le catalogue.
- Placement, coût en ressources et progression de construction.
- Maisons augmentant la capacité de population.
- Passage d'âge sombre vers féodal et recherche de deux technologies.
- Entraînement basique d'unités selon bâtiment requis.
- Commerce simple, trêve, sauvegarde et chargement local.

## Limites à connaître
Cette version est une base jouable/prototype, pas une reproduction complète d'AoE II. Le catalogue contient des bâtiments et unités qui ne sont pas tous déverrouillés ou dotés de comportements complets. L'IA adverse est une présence stratégique rudimentaire, sans véritable économie autonome ni armée de combat. La pêche, chasse/élevage, transport physique vers dépôts, routes commerciales, conversion/soin des moines, sièges, garnisons, brouillard de guerre fonctionnel, conditions de victoire, multijoueur, sons et campagne restent à développer. Le passage aux âges château/impérial et l'arbre complet des technologies sont à compléter.

## Structure
- `src/main.js` : initialisation et orchestration.
- `src/data/catalog.js` : catalogue unités/bâtiments.
- `src/systems/economy.js` : coûts et récolte.
- `src/systems/ai.js` : adversaire prototype.
- `src/systems/save.js` : sauvegarde locale.

Aucune dépendance à Pyodide/Python. Three.js est chargé depuis jsDelivr, donc une connexion internet est nécessaire.
