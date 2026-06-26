# Localisateur de restaurants McDonald's

Application React de formation permettant de rechercher une ville, de centrer une carte Leaflet dessus, puis d'afficher et selectionner des restaurants McDonald's trouves avec l'API Nominatim.

## Objectif

L'application couvre le parcours suivant :

1. Afficher une carte interactive au chargement.
2. Saisir une ville dans un champ de recherche.
3. Lancer la recherche uniquement lors de la validation du formulaire.
4. Afficher des villes suggerees par Nominatim.
5. Selectionner une ville pour centrer la carte.
6. Rechercher les McDonald's autour de cette ville.
7. Afficher les restaurants sous forme de marqueurs Leaflet.
8. Ouvrir une popup de restaurant au clic sur un marqueur.
9. Selectionner un restaurant.
10. Mettre a jour l'overlay avec les details du restaurant choisi.

## Stack technique

- React pour l'interface.
- Vite pour le serveur de developpement et le build.
- React Leaflet pour integrer Leaflet dans React.
- Leaflet pour la carte interactive.
- API Nominatim pour rechercher les villes et les restaurants.
- Vitest et Testing Library pour les tests unitaires.

## Installation

```bash
npm install
```

## Lancement

```bash
npm run dev
```

Vite affiche ensuite une URL locale, generalement :

```bash
http://localhost:5173
```

## Tests

```bash
npm test -- --run
```

## Build de production

```bash
npm run build
```

Le build est genere dans le dossier `dist/`. Ce dossier est ignore par Git car il s'agit d'un artefact genere.

## Structure du projet

```text
src/
  components/
    SearchBar.jsx
    CitySuggestions.jsx
    MapView.jsx
    RestaurantMarker.jsx
    RestaurantOverlay.jsx
  hooks/
    useCitySearch.js
    useRestaurants.js
  services/
    nominatimService.js
    restaurantService.js
  tests/
    setup.js
    SearchBar.test.jsx
    CitySuggestions.test.jsx
    RestaurantOverlay.test.jsx
  App.jsx
  main.jsx
  index.css
```

## Role des fichiers principaux

### `src/App.jsx`

Composant racine de l'application.

Il centralise les etats principaux :

- texte recherche : `query`
- ville selectionnee : `selectedCity`
- restaurant selectionne : `selectedRestaurant`
- villes suggerees : via `useCitySearch`
- restaurants trouves : via `useRestaurants`
- chargements et erreurs : via les hooks

Il connecte aussi les composants entre eux :

- `SearchBar` declenche la recherche de villes.
- `CitySuggestions` permet de choisir une ville.
- `MapView` affiche la carte et les restaurants.
- `RestaurantOverlay` affiche le restaurant selectionne.

### `src/components/SearchBar.jsx`

Formulaire controle contenant :

- un champ de saisie de ville
- un bouton `Rechercher`

Point important : l'API n'est pas appelee dans `onChange`. La frappe met seulement a jour l'etat local. La recherche est lancee dans `onSubmit`, donc uniquement quand l'utilisateur valide.

### `src/components/CitySuggestions.jsx`

Affiche la liste des villes retournees par Nominatim.

Chaque ville est un bouton. Quand l'utilisateur clique sur une ville :

- la ville devient la ville selectionnee
- la carte se centre dessus
- la recherche des restaurants est lancee

### `src/components/MapView.jsx`

Contient la carte React Leaflet :

- `MapContainer` initialise la carte.
- `TileLayer` affiche le fond OpenStreetMap.
- `MapCenter` recentre la carte quand une ville est choisie.
- `RestaurantMarker` affiche les restaurants.

Le recentrage utilise `useEffect`, ce qui evite d'appeler `map.setView` directement pendant le rendu React.

### `src/components/RestaurantMarker.jsx`

Affiche un marqueur Leaflet pour un restaurant.

La popup contient :

- le nom du restaurant
- son adresse
- un bouton `Selectionner`

Au clic sur `Selectionner`, le restaurant est transmis a `App.jsx`, qui met a jour l'overlay.

### `src/components/RestaurantOverlay.jsx`

Affiche un panneau au-dessus de la carte.

Deux etats sont prevus :

- aucun restaurant selectionne : message initial
- restaurant selectionne : nom, adresse et bouton `Continuer`

## Hooks

### `src/hooks/useCitySearch.js`

Hook responsable de la recherche de villes.

Il gere :

- `cities`
- `loading`
- `error`
- `searchCities(query)`

Il nettoie la recherche avec `trim()` et refuse de lancer une requete si le champ est vide.

### `src/hooks/useRestaurants.js`

Hook responsable de la recherche des restaurants autour d'une ville.

Il gere :

- `restaurants`
- `loading`
- `error`
- `loadRestaurants(city)`

Il est appele uniquement quand une ville est selectionnee.

## Services API

### `src/services/nominatimService.js`

Expose `searchCities(query)`.

Cette fonction appelle Nominatim avec :

- `format=jsonv2`
- `addressdetails=1`
- `limit=6`
- `featuretype=city`

Les donnees brutes sont transformees en objets simples :

```js
{
  id,
  name,
  lat,
  lon,
  boundingBox
}
```

### `src/services/restaurantService.js`

Expose `searchMcDonaldsAroundCity(city)`.

Cette fonction appelle Nominatim avec une recherche textuelle `"McDonald's"` limitee a une zone autour de la ville.

La zone de recherche utilise :

- la `boundingBox` fournie par Nominatim quand elle existe
- sinon un rayon approximatif autour des coordonnees de la ville

Les resultats sont transformes en objets simples :

```js
{
  id,
  name,
  address,
  lat,
  lon
}
```

## Gestion des appels API

Le cahier des charges demande de ne pas appeler l'API a chaque frappe.

C'est respecte ainsi :

- `SearchBar` appelle `onChange` pendant la frappe.
- `onChange` modifie seulement `query`.
- `searchCities(query)` est appelee seulement dans `handleSearch`, apres validation du formulaire.
- La recherche de restaurants est appelee seulement apres selection d'une ville.

## Styles

Le fichier `src/index.css` contient tout le style :

- mise en page en deux colonnes sur desktop
- panneau de recherche a gauche
- carte plein ecran a droite
- overlay positionne au-dessus de la carte
- adaptation responsive sous `860px`
- sur mobile, carte en plein ecran, recherche flottante en haut et overlay en bottom sheet
- panneau de recherche plus compact sous `520px`

## Tests unitaires

Les tests sont dans `src/tests/`.

Tests existants :

- `SearchBar.test.jsx` verifie que la frappe ne lance pas la recherche API et que le bouton valide la recherche.
- `CitySuggestions.test.jsx` verifie l'affichage et la selection d'une ville.
- `RestaurantOverlay.test.jsx` verifie l'etat initial et l'etat apres selection d'un restaurant.

## Limites connues

Nominatim est une API publique de geocodage, pas une API metier dediee aux restaurants. Les resultats peuvent donc varier selon les donnees OpenStreetMap disponibles.

Pour un projet en production, il faudrait aussi :

- ajouter une cle ou un proxy API si le fournisseur l'exige
- gerer plus finement les limites de requetes
- ajouter des tests sur les hooks et les services avec des mocks de `fetch`
- filtrer davantage les resultats pour eviter les lieux non pertinents

## Commandes utiles

```bash
npm install
npm run dev
npm test -- --run
npm run build
```
