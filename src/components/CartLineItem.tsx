import type { CartLine } from '../hooks/useCartLines';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../utils/formatPrice';
import { QuantityStepper } from './QuantityStepper';

type CartLineItemProps = {
  line: CartLine;
};

export function CartLineItem({ line }: CartLineItemProps) {
  const removeItem = useCartStore((state) => state.removeItem);
  const { product, quantity, lineTotal } = line;

  return (
    <li className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
      <span
        aria-hidden="true"
        className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-indigo-100 to-pink-100 text-3xl dark:from-indigo-900/60 dark:to-pink-900/40"
      >
        {product.emoji}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-semibold">{product.title}</h3>
          <span className="font-bold">{formatPrice(lineTotal)}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <QuantityStepper
            productId={product.id}
            title={product.title}
            quantity={quantity}
            label={String(quantity)}
          />
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            aria-label={`Remove ${product.title} from cart`}
            className="rounded-full px-3 py-1 text-sm text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
