import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SearchBar from '../components/SearchBar.jsx';

describe('SearchBar', () => {
  it('met a jour le texte pendant la frappe', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onSearch = vi.fn();

    render(<SearchBar value="" onChange={onChange} onSearch={onSearch} isLoading={false} />);

    await user.type(screen.getByLabelText(/ville/i), 'Lyon');

    expect(onChange).toHaveBeenCalled();
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('lance aussi la recherche a la validation du formulaire', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchBar value="Paris" onChange={() => {}} onSearch={onSearch} isLoading={false} />);

    await user.click(screen.getByRole('button', { name: /rechercher/i }));

    expect(onSearch).toHaveBeenCalledWith('Paris');
  });
});
