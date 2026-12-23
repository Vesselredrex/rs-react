import { ProductList } from '../components/ProductList';

export function ProductsPage() {
  return (
    <section aria-labelledby="products-heading" className="flex flex-col gap-6">
      <h1 id="products-heading" className="text-3xl font-extrabold tracking-tight">
        Products
      </h1>
      <ProductList />
    </section>
  );
}
