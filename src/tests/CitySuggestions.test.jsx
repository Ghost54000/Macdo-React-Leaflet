import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import CitySuggestions from '../components/CitySuggestions.jsx';

const cities = [
  { id: 1, name: 'Paris, Ile-de-France, France', lat: 48.8566, lon: 2.3522 },
  { id: 2, name: 'Paris, Texas, Etats-Unis', lat: 33.6609, lon: -95.5555 },
];

describe('CitySuggestions', () => {
  it('affiche les villes et selectionne une suggestion', async () => {
    const user = userEvent.setup();
    const onSelectCity = vi.fn();

    render(
      <CitySuggestions
        cities={cities}
        selectedCity={null}
        onSelectCity={onSelectCity}
        isLoading={false}
      />,
    );

    await user.click(screen.getByRole('button', { name: /ile-de-france/i }));

    expect(onSelectCity).toHaveBeenCalledWith(cities[0]);
  });
});
