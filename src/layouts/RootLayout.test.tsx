import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCartStore } from '../store/useCartStore';
import { renderApp } from '../test/renderApp';
import { resetState } from '../test/resetState';

async function openFlyout() {
  const user = userEvent.setup();
  renderApp('/');
  await user.click(await screen.findByRole('button', { name: 'Open cart: 3 items' }));
  return {
    user,
    flyout: screen.getByRole('complementary', { name: /your cart/iu }),
  };
}

describe('cart flyout', () => {
  beforeEach(() => {
    resetState();
    useCartStore.setState({
      items: [
        { id: 1, quantity: 2 },
        { id: 3, quantity: 1 },
      ],
    });
  });

  it('shows the cart lines and the total', async () => {
    const { flyout } = await openFlyout();
    expect(within(flyout).getByRole('heading', { name: 'Your cart (3)' })).toBeInTheDocument();
    expect(within(flyout).getAllByRole('listitem')).toHaveLength(2);
    expect(within(flyout).getByText('$48.00')).toBeInTheDocument();
  });

  it('removes a line from the flyout', async () => {
    const { user, flyout } = await openFlyout();
    await user.click(
      within(flyout).getByRole('button', {
        name: 'Remove Desk Plant from cart',
      }),
    );
    expect(within(flyout).getAllByRole('listitem')).toHaveLength(1);
  });

  it('closes with the close button, the overlay and Escape', async () => {
    const { user } = await openFlyout();
    await user.click(screen.getByRole('button', { name: 'Close cart' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /open cart/iu }));
    await user.click(screen.getByRole('button', { name: 'Close cart overlay' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /open cart/iu }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('opens the cart page from the flyout', async () => {
    const { user, flyout } = await openFlyout();
    await user.click(within(flyout).getByRole('link', { name: 'View cart' }));
    expect(await screen.findByRole('heading', { name: 'Cart (3)' })).toBeInTheDocument();
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });
});
