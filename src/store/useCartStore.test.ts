import { resetState } from '../test/resetState';
import { CART_STORAGE_KEY } from './cartStorage';
import { selectItemCount, selectQuantity, useCartStore } from './useCartStore';

const { addItem, removeItem, setQuantity, clearCart } = useCartStore.getState();
const items = () => useCartStore.getState().items;

describe('useCartStore actions', () => {
  beforeEach(resetState);

  it('adds a new product with quantity 1', () => {
    addItem(1);
    expect(items()).toEqual([{ id: 1, quantity: 1 }]);
  });

  it('increases the quantity when the product is already in the cart', () => {
    addItem(1);
    addItem(1);
    expect(items()).toEqual([{ id: 1, quantity: 2 }]);
  });

  it('never mutates the previous items array', () => {
    addItem(1);
    const before = items();
    addItem(1);
    expect(before).toEqual([{ id: 1, quantity: 1 }]);
    expect(items()).not.toBe(before);
  });

  it('sets an exact quantity and removes the product at 0', () => {
    addItem(2);
    setQuantity(2, 5);
    expect(items()).toEqual([{ id: 2, quantity: 5 }]);
    setQuantity(2, 0);
    expect(items()).toEqual([]);
  });

  it('removes one product and clears the whole cart', () => {
    addItem(1);
    addItem(2);
    removeItem(1);
    expect(items()).toEqual([{ id: 2, quantity: 1 }]);
    clearCart();
    expect(items()).toEqual([]);
  });
});

describe('useCartStore selectors and persistence', () => {
  beforeEach(resetState);

  it('counts all units and reads the quantity of one product', () => {
    addItem(1);
    addItem(1);
    addItem(3);
    const state = useCartStore.getState();
    expect(selectItemCount(state)).toBe(3);
    expect(selectQuantity(1)(state)).toBe(2);
    expect(selectQuantity(99)(state)).toBe(0);
  });

  it('saves only the items to localStorage', () => {
    addItem(4);
    const saved: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '{}');
    expect(saved).toMatchObject({ state: { items: [{ id: 4, quantity: 1 }] } });
  });
});
