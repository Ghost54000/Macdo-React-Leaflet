import { useState } from 'react';
import { searchMcDonaldsAroundCity } from '../services/restaurantService.js';

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadRestaurants = async (city) => {
    if (!city) return;

    setLoading(true);
    setError('');

    try {
      const results = await searchMcDonaldsAroundCity(city);
      setRestaurants(results);
      if (results.length === 0) {
        setError("Aucun McDonald's trouve autour de cette ville.");
      }
    } catch (err) {
      setRestaurants([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { restaurants, loading, error, loadRestaurants };
}
