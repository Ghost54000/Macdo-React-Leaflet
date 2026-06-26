import { useEffect, useRef, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import CitySuggestions from './components/CitySuggestions.jsx';
import MapView from './components/MapView.jsx';
import RestaurantOverlay from './components/RestaurantOverlay.jsx';
import { useCitySearch } from './hooks/useCitySearch.js';
import { useRestaurants } from './hooks/useRestaurants.js';

function App() {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [userPosition, setUserPosition] = useState(null);
  const skipNextSearchRef = useRef(false);
  const {
    cities,
    loading: citiesLoading,
    error: citiesError,
    searchCities,
    clearCities,
  } = useCitySearch();
  const {
    restaurants,
    loading: restaurantsLoading,
    error: restaurantsError,
    loadRestaurants,
  } = useRestaurants();

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserPosition({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      () => {
        setUserPosition(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 60000,
      },
    );
  }, []);

  const handleSearch = (nextQuery = query) => {
    setSelectedCity(null);
    setSelectedRestaurant(null);
    searchCities(nextQuery);
  };

  const handleQueryChange = (nextQuery) => {
    setQuery(nextQuery);
  };

  useEffect(() => {
    const cleanQuery = query.trim();

    if (skipNextSearchRef.current) {
      skipNextSearchRef.current = false;
      return;
    }

    if (cleanQuery.length < 2) {
      clearCities();
      return;
    }

    const searchTimer = window.setTimeout(() => {
      handleSearch(cleanQuery);
    }, 450);

    return () => window.clearTimeout(searchTimer);
  }, [query]);

  const handleCitySelect = async (city) => {
    skipNextSearchRef.current = true;
    setQuery(city.name);
    setSelectedCity(city);
    setSelectedRestaurant(null);
    clearCities();
    await loadRestaurants(city);
  };

  return (
    <main className="app-shell">
      <section className="control-panel" aria-label="Recherche de ville">
        <div className="brand-block">
          <p className="eyebrow">React Leaflet + Nominatim</p>
          <h1>Rechercher un restaurant</h1>
        </div>

        <SearchBar
          value={query}
          onChange={handleQueryChange}
          onSearch={handleSearch}
          isLoading={citiesLoading}
        />

        {citiesError && <p className="status status-error">{citiesError}</p>}
        {restaurantsError && <p className="status status-error">{restaurantsError}</p>}

        <CitySuggestions
          cities={cities}
          selectedCity={selectedCity}
          onSelectCity={handleCitySelect}
          isLoading={citiesLoading || restaurantsLoading}
        />
      </section>

      <section className="map-panel" aria-label="Carte des restaurants">
        <MapView
          city={selectedCity}
          userPosition={userPosition}
          restaurants={restaurants}
          selectedRestaurant={selectedRestaurant}
          onSelectRestaurant={setSelectedRestaurant}
        />
        <RestaurantOverlay
          restaurant={selectedRestaurant}
          onClearRestaurant={() => setSelectedRestaurant(null)}
        />
      </section>
    </main>
  );
}

export default App;
