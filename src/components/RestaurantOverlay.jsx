/**
 * Panneau de detail affiche au-dessus de la carte.
 */
function RestaurantOverlay({ restaurant, onClearRestaurant = () => {} }) {
  if (!restaurant) {
    return (
      <aside className="restaurant-overlay restaurant-overlay-empty">
        <h2>Aucun restaurant sélectionné</h2>
      </aside>
    );
  }

  return (
    <aside className="restaurant-overlay restaurant-overlay-selected">
      <button
        type="button"
        className="overlay-close-button"
        onClick={onClearRestaurant}
        aria-label="Deselectionner le restaurant"
      >
        x
      </button>
      <p className="overlay-label">Restaurant selectionne</p>
      <h2>{restaurant.name}</h2>
      <p>{restaurant.address}</p>
      <button type="button" className="overlay-action-button">
        Continuer
      </button>
    </aside>
  );
}

export default RestaurantOverlay;
