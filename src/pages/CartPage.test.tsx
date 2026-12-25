import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCartStore } from '../store/useCartStore';
import { renderApp } from '../test/renderApp';
import { resetState } from '../test/resetState';

describe('CartPage', () => {
  beforeEach(resetState);

  it('shows an empty state with a link back to products', async () => {
    const user = userEvent.setup();
    renderApp('/cart');
    expect(await screen.findByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Browse products' }));
    expect(await screen.findByRole('heading', { name: 'Products' })).toBeInTheDocument();
  });

  it('lists the cart, changes quantity and clears it', async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: [{ id: 2, quantity: 1 }] });
    renderApp('/cart');

    expect(await screen.findByRole('heading', { name: 'Cart (1)' })).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity of Wireless Headphones',
      }),
    );
    expect(screen.getByRole('heading', { name: 'Cart (2)' })).toBeInTheDocument();
    expect(screen.getAllByText('$179.98')).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
  });
});

describe('routing', () => {
  beforeEach(resetState);

  it('keeps the cart when navigating between pages', async () => {
    const user = userEvent.setup();
    renderApp('/');
    await user.click(await screen.findByRole('button', { name: 'Add Backpack to cart' }));
    await user.click(screen.getByRole('link', { name: 'Cart' }));
    expect(await screen.findByRole('heading', { name: 'Cart (1)' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Products' }));
    expect(await screen.findByText('1 in cart')).toBeInTheDocument();
  });

  it('shows the not-found page for an unknown address', async () => {
    renderApp('/missing');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
