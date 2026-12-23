import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the products page with the shop navigation', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /mini-shop/iu })).toBeInTheDocument();
  });
});
