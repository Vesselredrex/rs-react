import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CART_STORAGE_KEY, readPersistedItems } from './cartStorage';

export type CartItem = {
  id: number;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
  addItem: (id: number) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (id) =>
        set((state) => {
          const isInCart = state.items.some((item) => item.id === id);
          if (!isInCart) {
            return { items: [...state.items, { id, quantity: 1 }] };
          }
          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          };
        }),

      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),

      setQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.id !== id)
              : state.items.map((item) => (item.id === id ? { ...item, quantity } : item)),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => ({ ...current, items: readPersistedItems(persisted) }),
    },
  ),
);

export const selectItemCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectQuantity =
  (id: number) =>
  (state: CartState): number =>
    state.items.find((item) => item.id === id)?.quantity ?? 0;
