import { useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useProductsStore } from '../store/useProductsStore';
import type { Product } from '../types/product';

export type CartLine = {
  product: Product;
  quantity: number;
  lineTotal: number;
};

export function useCartLines() {
  const items = useCartStore((state) => state.items);
  const products = useProductsStore((state) => state.products);

  return useMemo(() => {
    const lines: CartLine[] = [];
    for (const item of items) {
      const product = products.find((candidate) => candidate.id === item.id);
      if (product) {
        lines.push({
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        });
      }
    }
    const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    return { lines, total, count };
  }, [items, products]);
}
