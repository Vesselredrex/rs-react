import type { Product } from '../types/product';
import { AddToCartControl } from './AddToCartControl';

type ProductCardProps = {
  product: Product;
};

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-800 dark:ring-slate-700">
      <div
        aria-hidden="true"
        className="flex h-40 items-center justify-center bg-linear-to-br from-indigo-100 to-pink-100 text-6xl transition group-hover:scale-105 dark:from-indigo-900/60 dark:to-pink-900/40"
      >
        {product.emoji}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-300">
          {product.category}
        </span>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {product.title}
        </h2>
        <p className="flex-1 text-sm text-slate-600 dark:text-slate-400">{product.description}</p>
        <p className="text-xl font-bold text-slate-900 dark:text-white">
          {priceFormatter.format(product.price)}
        </p>
        <AddToCartControl productId={product.id} title={product.title} />
      </div>
    </article>
  );
}
