# Documentation de l'application

Cette application React permet de chercher une ville, d'afficher une carte Leaflet en plein ecran, puis de localiser des restaurants McDonald's autour de la ville selectionnee.

## Parcours utilisateur

1. L'utilisateur saisit une ville dans la barre de recherche.
2. La recherche est lancee uniquement a la validation du formulaire.
3. L'application interroge Nominatim pour recuperer des suggestions de villes.
4. L'utilisateur selectionne une ville.
5. La carte se centre sur cette ville.
6. L'application recherche les McDonald's dans la zone de la ville.
7. Les restaurants sont affiches sous forme de marqueurs sur la carte.
8. L'utilisateur ouvre une popup de marqueur, puis selectionne un restaurant.
9. Le panneau en bas a droite remonte et affiche les informations du restaurant.
10. La croix du panneau permet de deselectionner le restaurant et de revenir a l'etat vide.

## Architecture

```text
src/
  App.jsx
  main.jsx
  index.css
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
```

## Composant racine

`src/App.jsx` centralise l'etat principal :

- `query` : texte saisi dans la recherche.
- `selectedCity` : ville choisie dans les suggestions.
- `selectedRestaurant` : restaurant choisi sur la carte.
- `cities` : suggestions de villes renvoyees par Nominatim.
- `restaurants` : restaurants trouves autour de la ville.
- `loading` et `error` : etats geres par les hooks.

`App.jsx` connecte les composants entre eux :

- `SearchBar` modifie `query` et declenche la recherche.
- `CitySuggestions` permet de choisir une ville.
- `MapView` affiche la carte et les marqueurs.
- `RestaurantOverlay` affiche l'etat vide ou le detail du restaurant.

## Recherche de ville

`SearchBar.jsx` est un formulaire controle.

La frappe dans le champ appelle seulement `onChange`, donc elle ne lance pas d'appel API. La recherche part uniquement quand l'utilisateur valide le formulaire avec le bouton `Rechercher`.

Le hook `useCitySearch.js` :

- nettoie la recherche avec `trim()`;
- refuse une recherche vide;
- expose `cities`, `loading`, `error` et `searchCities(query)`;
- appelle `searchCities` dans `nominatimService.js`.

## Suggestions

`CitySuggestions.jsx` affiche les villes retournees par Nominatim.

Chaque suggestion est un bouton. Quand une ville est choisie :

- `selectedCity` est mis a jour;
- `selectedRestaurant` est remis a `null`;
- `loadRestaurants(city)` recherche les restaurants autour de cette ville.

## Carte

`MapView.jsx` utilise React Leaflet :

- `MapContainer` initialise la carte.
- `TileLayer` affiche le fond OpenStreetMap.
- `MapCenter` recentre la carte quand `selectedCity` change.
- `RestaurantMarker` affiche un marqueur pour chaque restaurant.

Le recentrage est fait dans un `useEffect`, car Leaflet doit recevoir l'ordre apres le rendu React.

## Marqueurs

`RestaurantMarker.jsx` affiche une popup Leaflet avec :

- le nom du restaurant;
- son adresse;
- un bouton de selection.

Quand l'utilisateur clique sur `Selectionner`, le restaurant est transmis a `App.jsx` via `onSelectRestaurant`.

## Panneau restaurant

`RestaurantOverlay.jsx` gere deux etats :

- sans restaurant : affiche uniquement `Aucun restaurant selectionne`;
- avec restaurant : affiche le libelle, le nom, l'adresse, le bouton `Continuer` et une croix de fermeture.

La croix appelle `onClearRestaurant`, qui remet `selectedRestaurant` a `null` dans `App.jsx`.

## Services API

`nominatimService.js` construit les URLs Nominatim avec `buildUrl(params)`.

`searchCities(query)` appelle Nominatim avec :

- `format=jsonv2`;
- `addressdetails=1`;
- `limit=6`;
- `featuretype=city`.

`restaurantService.js` reutilise `buildUrl`.

`searchMcDonaldsAroundCity(city)` recherche `"McDonald's"` dans une `viewbox` :

- la bounding box fournie par Nominatim si elle existe;
- sinon une zone approximative autour des coordonnees de la ville.

## Mise en page

Le style est centralise dans `src/index.css`.

La carte occupe tout l'ecran. La barre de recherche est superposee a gauche avec un fond blanc translucide et un flou leger, ce qui laisse deviner la carte dessous.

Le panneau restaurant est positionne au-dessus de la carte :

- etat vide : colle tout en bas a droite;
- etat selectionne : remonte legerement pour laisser apparaitre les informations.

Sous `860px`, l'interface passe en mode mobile :

- la recherche flotte en haut;
- les controles Leaflet restent accessibles;
- le panneau restaurant devient une bottom sheet.

## Tests

Les tests utilisent Vitest et Testing Library.

Commandes :

```bash
npm.cmd test -- --run
npm.cmd run build
```

Tests couverts :

- `SearchBar` : la frappe ne lance pas la recherche, la validation la lance.
- `CitySuggestions` : une suggestion peut etre selectionnee.
- `RestaurantOverlay` : etat vide, etat selectionne, deselection avec la croix.

## Lancement local

Installation :

```bash
npm.cmd install
```

Developpement :

```bash
npm.cmd run dev
```

Build :

```bash
npm.cmd run build
```

## Limites connues

Nominatim est une API publique basee sur OpenStreetMap. Les resultats peuvent varier selon les donnees disponibles et ne garantissent pas une liste exhaustive des restaurants.

Pour une version production, il faudrait prevoir :

- un fournisseur de donnees metier plus fiable;
- une gestion plus stricte des limites de requetes;
- des tests de hooks et services avec `fetch` mocke;
- un filtrage plus precis des resultats non pertinents.
