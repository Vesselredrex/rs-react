import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../router';
import { makeCharacter, mockCharactersResponse, mockErrorResponse } from '../test/mockFetch';

function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('CatalogPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('adds page=1 to the URL when the page is missing', async () => {
    mockCharactersResponse([makeCharacter(1, 'Rick Sanchez')]);
    const router = renderAt('/');

    expect(await screen.findByText(/rick sanchez/iu)).toBeInTheDocument();
    expect(router.state.location.search).toBe('?page=1');
  });

  it('replaces an invalid page with page=1', async () => {
    mockCharactersResponse([makeCharacter(1, 'Rick Sanchez')]);
    const router = renderAt('/?page=abc');

    expect(await screen.findByText(/rick sanchez/iu)).toBeInTheDocument();
    expect(router.state.location.search).toBe('?page=1');
  });

  it('goes to the next page and keeps it in the URL', async () => {
    mockCharactersResponse([makeCharacter(1, 'Rick Sanchez')]);
    const router = renderAt('/?page=1&search=rick');
    const user = userEvent.setup();

    await user.click(await screen.findByRole('link', { name: /next/iu }));

    expect(await screen.findByText(/page 2 of 3/iu)).toBeInTheDocument();
    expect(router.state.location.search).toBe('?page=2&search=rick');
  });

  it('shows a message when nothing is found', async () => {
    mockErrorResponse(404);
    renderAt('/?page=1&search=zzz');

    expect(await screen.findByText(/no characters found/iu)).toBeInTheDocument();
  });

  it('shows an error when the API fails', async () => {
    mockErrorResponse(500);
    renderAt('/?page=1');

    expect(await screen.findByRole('alert')).toHaveTextContent(/could not load characters/iu);
  });
});
