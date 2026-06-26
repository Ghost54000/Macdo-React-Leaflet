/**
 * Formulaire controle: la recherche est declenchee pendant la saisie avec debounce dans App.
 */
function SearchBar({ value, onChange, onSearch, isLoading }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(value);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="city-search">Ville</label>
      <div className="search-row">
        <input
          id="city-search"
          type="search"
          value={value}
          placeholder="Rechercher une ville, ex. Nancy"
          onChange={(event) => onChange(event.target.value)}
        />
        <button type="submit" disabled={isLoading} aria-label="Rechercher">
          <span className="search-icon" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
