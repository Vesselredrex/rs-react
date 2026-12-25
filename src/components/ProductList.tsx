import { useProductsStore } from '../store/useProductsStore';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const products = useProductsStore((state) => state.products);

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
