import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './router';

function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
}

describe('routes', () => {
  it('shows the catalog on the home page', async () => {
    renderAt('/');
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
