import { act, renderHook } from '@testing-library/react';
import { useCartStore } from '../store/useCartStore';
import { resetState } from '../test/resetState';
import { useCartLines } from './useCartLines';

describe('useCartLines', () => {
  beforeEach(resetState);

  it('joins cart items with products and computes totals', () => {
    useCartStore.setState({
      items: [
        { id: 1, quantity: 2 },
        { id: 3, quantity: 1 },
      ],
    });
    const { result } = renderHook(() => useCartLines());

    expect(result.current.lines.map((line) => line.product.title)).toEqual([
      'Ceramic Coffee Mug',
      'Desk Plant',
    ]);
    expect(result.current.lines[0]?.lineTotal).toBe(29);
    expect(result.current.count).toBe(3);
    expect(result.current.total).toBe(48);
  });

  it('skips ids that are not in the catalog', () => {
    useCartStore.setState({ items: [{ id: 999, quantity: 1 }] });
    const { result } = renderHook(() => useCartLines());
    expect(result.current.lines).toEqual([]);
    expect(result.current.total).toBe(0);
  });

  it('updates when the cart changes', () => {
    const { result } = renderHook(() => useCartLines());
    act(() => useCartStore.getState().addItem(2));
    expect(result.current.count).toBe(1);
  });
});
