import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './router';
import { makeCharacter, mockCharactersResponse } from './test/mockFetch';

function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('routes', () => {
  beforeEach(() => {
    mockCharactersResponse([makeCharacter(1, 'Rick Sanchez')]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the catalog on the home page', async () => {
    renderAt('/?page=1');
    expect(await screen.findByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });

  it('shows the About page with a link to the course', async () => {
    renderAt('/about');
    expect(await screen.findByRole('heading', { name: /about/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rs school react course/iu })).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown route', async () => {
    renderAt('/some/unknown/page');
    expect(await screen.findByRole('heading', { name: /404/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to the catalog/iu })).toBeInTheDocument();
  });
});
