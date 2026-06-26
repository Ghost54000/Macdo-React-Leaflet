import { useState } from 'react';
import { searchCities as searchCitiesApi } from '../services/nominatimService.js';

export function useCitySearch() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchCities = async (query) => {
    const cleanQuery = query.trim();
    if (!cleanQuery) {
      setCities([]);
      setError('Saisissez une ville avant de lancer la recherche.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const results = await searchCitiesApi(cleanQuery);
      setCities(results);
      if (results.length === 0) {
        setError('Aucune ville trouvee.');
      }
    } catch (err) {
      setCities([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearCities = () => {
    setCities([]);
    setError('');
  };

  return { cities, loading, error, searchCities, clearCities };
}
