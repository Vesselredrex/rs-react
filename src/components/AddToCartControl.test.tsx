import { Profiler } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCartStore } from '../store/useCartStore';
import { resetState } from '../test/resetState';
import { AddToCartControl } from './AddToCartControl';

describe('AddToCartControl', () => {
  beforeEach(resetState);

  it('adds a product and switches to the quantity stepper', async () => {
    const user = userEvent.setup();
    render(<AddToCartControl productId={1} title="Mug" />);

    await user.click(screen.getByRole('button', { name: 'Add Mug to cart' }));

    expect(screen.getByText('1 in cart')).toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([{ id: 1, quantity: 1 }]);
  });

  it('increases and decreases the quantity, then removes the product', async () => {
    const user = userEvent.setup();
    render(<AddToCartControl productId={1} title="Mug" />);
    await user.click(screen.getByRole('button', { name: 'Add Mug to cart' }));

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Mug' }));
    expect(screen.getByText('2 in cart')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Mug' }));
    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Mug' }));
    expect(screen.getByRole('button', { name: 'Add Mug to cart' })).toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('re-renders only the control whose quantity changed', async () => {
    const user = userEvent.setup();
    const renders = { mug: 0, plant: 0 };
    render(
      <>
        <Profiler id="mug" onRender={() => (renders.mug += 1)}>
          <AddToCartControl productId={1} title="Mug" />
        </Profiler>
        <Profiler id="plant" onRender={() => (renders.plant += 1)}>
          <AddToCartControl productId={3} title="Plant" />
        </Profiler>
      </>,
    );
    const before = { ...renders };

    await user.click(screen.getByRole('button', { name: 'Add Mug to cart' }));

    expect(renders.mug).toBeGreaterThan(before.mug);
    expect(renders.plant).toBe(before.plant);
  });
});
