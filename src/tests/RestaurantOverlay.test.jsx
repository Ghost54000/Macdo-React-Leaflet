import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import RestaurantOverlay from '../components/RestaurantOverlay.jsx';

describe('RestaurantOverlay', () => {
  it("indique qu'aucun restaurant n'est selectionne au chargement", () => {
    render(<RestaurantOverlay restaurant={null} />);

    expect(screen.getByText(/aucun restaurant s.lectionn./i)).toBeInTheDocument();
  });

  it('affiche les details et le bouton continuer apres selection', () => {
    render(
      <RestaurantOverlay
        restaurant={{
          name: "McDonald's",
          address: '10 rue Exemple, Paris',
        }}
      />,
    );

    expect(screen.getByText('10 rue Exemple, Paris')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /continuer/i })).toBeInTheDocument();
  });

  it('permet de deselectionner le restaurant', async () => {
    const user = userEvent.setup();
    const onClearRestaurant = vi.fn();

    render(
      <RestaurantOverlay
        restaurant={{
          name: "McDonald's",
          address: '10 rue Exemple, Paris',
        }}
        onClearRestaurant={onClearRestaurant}
      />,
    );

    await user.click(screen.getByRole('button', { name: /deselectionner le restaurant/i }));

    expect(onClearRestaurant).toHaveBeenCalledTimes(1);
  });
});
