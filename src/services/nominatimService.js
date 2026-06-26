const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/search';

function buildUrl(params) {
  const url = new URL(NOMINATIM_BASE_URL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });
  return url.toString();
}

async function requestJson(url) {
  const response = await fetch(url, {
    headers: {
      'Accept-Language': 'fr',
    },
  });

  if (!response.ok) {
    throw new Error('Nominatim ne repond pas correctement.');
  }

  return response.json();
}

/**
 * Recherche des villes avec Nominatim.
 * La fonction est appelee uniquement lors de la validation du formulaire.
 */
export async function searchCities(query) {
  const url = buildUrl({
    q: query,
    format: 'jsonv2',
    addressdetails: 1,
    limit: 6,
    featuretype: 'city',
  });

  const results = await requestJson(url);
  return results.map((city) => ({
    id: city.place_id,
    name: city.display_name,
    lat: Number(city.lat),
    lon: Number(city.lon),
    boundingBox: city.boundingbox?.map(Number),
  }));
}

export { buildUrl };
