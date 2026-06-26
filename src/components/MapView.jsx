import { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import RestaurantMarker from './RestaurantMarker.jsx';

const DEFAULT_CENTER = [48.6921, 6.1844];
const DEFAULT_ZOOM = 13;
const USER_ZOOM = 14;
const CITY_ZOOM = 13;

function MapCenter({ city, userPosition }) {
  const map = useMap();

  useEffect(() => {
    if (city) {
      map.setView([city.lat, city.lon], CITY_ZOOM);
      return;
    }

    if (userPosition) {
      map.setView([userPosition.lat, userPosition.lon], USER_ZOOM);
    }
  }, [city, userPosition, map]);

  return null;
}

/**
 * Carte principale Leaflet, centree sur l'utilisateur puis sur la ville selectionnee.
 */
function MapView({ city, userPosition, restaurants, selectedRestaurant, onSelectRestaurant }) {
  return (
    <MapContainer
      center={userPosition ? [userPosition.lat, userPosition.lon] : DEFAULT_CENTER}
      zoom={userPosition ? USER_ZOOM : DEFAULT_ZOOM}
      className="map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapCenter city={city} userPosition={userPosition} />
      {restaurants.map((restaurant) => (
        <RestaurantMarker
          key={restaurant.id}
          restaurant={restaurant}
          isSelected={selectedRestaurant?.id === restaurant.id}
          onSelect={onSelectRestaurant}
        />
      ))}
    </MapContainer>
  );
}

export default MapView;
