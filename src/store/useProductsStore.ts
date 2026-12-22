import { create } from 'zustand';
import productsData from '../data/products.json';
import type { Product } from '../types/product';

type ProductsState = {
  products: Product[];
};

export const useProductsStore = create<ProductsState>()(() => ({
  products: productsData,
}));
