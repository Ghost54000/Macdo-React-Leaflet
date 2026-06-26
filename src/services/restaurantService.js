import { buildUrl } from './nominatimService.js';

async function requestJson(url) {
  const response = await fetch(url, {
    headers: {
      'Accept-Language': 'fr',
    },
  });

  if (!response.ok) {
    throw new Error('Impossible de recuperer les restaurants.');
  }

  return response.json();
}

function getViewbox(city, radiusDegrees = 0.18) {
  if (city.boundingBox?.length === 4) {
    const [south, north, west, east] = city.boundingBox;
    return `${west},${north},${east},${south}`;
  }

  const west = city.lon - radiusDegrees;
  const east = city.lon + radiusDegrees;
  const north = city.lat + radiusDegrees;
  const south = city.lat - radiusDegrees;
  return `${west},${north},${east},${south}`;
}

/**
 * Recherche des restaurants McDonald's autour de la ville selectionnee.
 * Nominatim utilise ici une recherche textuelle bornee par une viewbox.
 */
export async function searchMcDonaldsAroundCity(city) {
  const url = buildUrl({
    q: "McDonald's",
    format: 'jsonv2',
    addressdetails: 1,
    limit: 20,
    bounded: 1,
    viewbox: getViewbox(city),
  });

  const results = await requestJson(url);
  return results.map((restaurant) => ({
    id: restaurant.place_id,
    name: restaurant.name || "McDonald's",
    address: restaurant.display_name,
    lat: Number(restaurant.lat),
    lon: Number(restaurant.lon),
  }));
}
