import L from 'leaflet';
import { Marker, Popup } from 'react-leaflet';

const defaultIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

/**
 * Marqueur Leaflet avec popup et action de selection du restaurant.
 */
function RestaurantMarker({ restaurant, isSelected, onSelect }) {
  return (
    <Marker position={[restaurant.lat, restaurant.lon]} icon={defaultIcon}>
      <Popup>
        <article className="popup-content">
          <strong>{restaurant.name}</strong>
          <p>{restaurant.address}</p>
          <button type="button" onClick={() => onSelect(restaurant)}>
            {isSelected ? 'Selectionne' : 'Selectionner'}
          </button>
        </article>
      </Popup>
    </Marker>
  );
}

export default RestaurantMarker;
