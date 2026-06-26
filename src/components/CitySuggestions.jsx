/**
 * Liste de villes renvoyees par Nominatim apres validation de la recherche.
 */
function CitySuggestions({ cities, selectedCity, onSelectCity, isLoading }) {
  if (cities.length === 0) {
    return null;
  }

  return (
    <div className="suggestions">
      <h2>Villes suggerees</h2>
      <ul>
        {cities.map((city) => (
          <li key={city.id}>
            <button
              type="button"
              className={selectedCity?.id === city.id ? 'selected' : ''}
              disabled={isLoading}
              onClick={() => onSelectCity(city)}
            >
              {city.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CitySuggestions;
