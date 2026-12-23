import productsData from '../data/products.json';
import type { CartItem } from './useCartStore';

export const CART_STORAGE_KEY = 'mini-shop-cart';

const knownProductIds = new Set(productsData.map((product) => product.id));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isValidCartItem(value: unknown): value is CartItem {
  if (!isRecord(value)) {
    return false;
  }
  const { id, quantity } = value;
  return (
    typeof id === 'number' &&
    knownProductIds.has(id) &&
    typeof quantity === 'number' &&
    Number.isInteger(quantity) &&
    quantity > 0
  );
}

export function readPersistedItems(persisted: unknown): CartItem[] {
  if (!isRecord(persisted) || !Array.isArray(persisted.items)) {
    return [];
  }
  return persisted.items.filter((item): item is CartItem => isValidCartItem(item));
}
