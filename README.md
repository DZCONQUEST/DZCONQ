# DZ CONQUEST — RTS foundation

Prototype de stratégie temps réel jouable dans un navigateur statique (GitHub Pages).

## Mise en ligne
Publier le contenu de ce dossier à la racine du dépôt GitHub Pages. `index.html` doit être à la racine et le dossier `assets/Characters/worker/khadam.glb` doit conserver exactement cette casse.

## Commandes
- Clic gauche : sélectionner une unité.
- Maj + clic gauche : ajouter une unité à la sélection.
- Clic droit : déplacer les unités sélectionnées.
- WASD / flèches : déplacer la caméra.
- Molette : zoom.
- Onglet Ouvrier : récolte bois, nourriture, pierre, or et affectation à une ferme.
- Onglet Construire : maison, centre-ville, camp de bûcherons, moulin, caserne et tour.
- Onglet Armée : former un soldat après construction d'une caserne.
- Sauver / Charger : sauvegarde locale dans le navigateur.

## Systèmes présents dans ce prototype
- Monde 3D Three.js en ES modules, sans `three.min.js` global et sans Pyodide.
- Chargement du modèle GLB Khadam avec ses animations disponibles (walk/run selon le contenu du GLB).
- Unités ouvrières et soldats, sélection simple/multiple, déplacement et ordre d'attaque rudimentaire.
- Ressources naturelles bois, nourriture, pierre et or avec stocks et collecte.
- Construction de bâtiments avec coûts, capacité de logement et caserne.
- Formation d'un soldat, interface de ressources et sauvegarde locale.

## Limites connues
Ce n'est pas un clone complet d'Age of Empires et aucun contenu propriétaire d'Age of Empires n'est repris. Il s'agit d'une base RTS originale inspirée des mécaniques classiques. Les systèmes avancés restent à développer : véritable IA adverse, pathfinding autour des obstacles, combat équilibré et projectiles, économie de dépôt/logistique complète, technologies/âges, diplomatie, campagne, brouillard de guerre, audio, multijoueur et tests multi-navigateurs. Le rendu doit être validé après publication sur GitHub Pages.
