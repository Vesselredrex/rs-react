import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../router';
import { makeCharacter, makeDetails, mockCharactersResponse } from '../test/mockFetch';

function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}

const rick = makeCharacter(1, 'Rick Sanchez');

afterEach(() => {
  vi.restoreAllMocks();
});

describe('DetailsPanel: open and close', () => {
  it('shows no details on first load', async () => {
    mockCharactersResponse([rick]);
    renderAt('/?page=1');

    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.queryByRole('complementary', { name: /character details/iu })).toBeNull();
  });

  it('opens details beside the list and keeps page and search in the URL', async () => {
    const fetchMock = mockCharactersResponse([rick], 3, makeDetails(1, 'Rick Sanchez'));
    const router = renderAt('/?page=2&search=rick');
    const user = userEvent.setup();

    await user.click(await screen.findByRole('link', { name: 'Rick Sanchez' }));

    expect(await screen.findByText(/citadel of ricks/iu)).toBeInTheDocument();
    expect(router.state.location.search).toBe('?page=2&search=rick&details=1');
    // The list was loaded once, opening details loaded only the character
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('closes details and removes them from the URL', async () => {
    mockCharactersResponse([rick], 3, makeDetails(1, 'Rick Sanchez'));
    const router = renderAt('/?page=1&details=1');
    const user = userEvent.setup();

    await user.click(await screen.findByRole('link', { name: /close/iu }));

    expect(router.state.location.search).toBe('?page=1');
    expect(screen.queryByText(/citadel of ricks/iu)).toBeNull();
  });
});

describe('DetailsPanel: wrong id and errors', () => {
  it('shows a message for a character that does not exist', async () => {
    mockCharactersResponse([rick], 3, null);
    renderAt('/?page=1&details=99999');

    expect(await screen.findByText(/character not found/iu)).toBeInTheDocument();
  });

  it('shows a message for an invalid id', async () => {
    mockCharactersResponse([rick]);
    renderAt('/?page=1&details=abc');

    expect(await screen.findByText(/character not found/iu)).toBeInTheDocument();
  });

  it('shows an error beside the list when details fail to load', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) =>
      Promise.resolve(
        String(input).includes('/character/1')
          ? new Response(null, { status: 500 })
          : Response.json({ info: { count: 1, pages: 1 }, results: [rick] }),
      ),
    );
    renderAt('/?page=1&details=1');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /could not load character details/iu,
    );
    expect(screen.getByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });
});
