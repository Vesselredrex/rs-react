import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../router';
import { makeCharacter, mockCharactersResponse } from '../test/mockFetch';

function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('SearchBar', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('puts the search in the URL and resets the page to 1', async () => {
    const fetchMock = mockCharactersResponse([makeCharacter(1, 'Rick Sanchez')]);
    const router = renderAt('/?page=3');
    const user = userEvent.setup();

    await user.type(await screen.findByLabelText(/search by name/iu), 'rick');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    await vi.waitFor(() => {
      expect(router.state.location.search).toBe('?page=1&search=rick');
    });
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringContaining('page=1&name=rick'),
      expect.anything(),
    );
  });

  it('shows the search from the URL in the input', async () => {
    mockCharactersResponse([makeCharacter(1, 'Morty Smith')]);
    renderAt('/?page=1&search=morty');

    expect(await screen.findByLabelText(/search by name/iu)).toHaveValue('morty');
  });
});
