import { selectQuantity, useCartStore } from '../store/useCartStore';

type AddToCartControlProps = {
  productId: number;
  title: string;
};

const stepButton =
  'flex size-9 items-center justify-center rounded-full text-lg font-bold transition hover:bg-indigo-100 dark:hover:bg-indigo-900';

export function AddToCartControl({ productId, title }: AddToCartControlProps) {
  const quantity = useCartStore(selectQuantity(productId));
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => addItem(productId)}
        aria-label={`Add ${title} to cart`}
        className="h-11 w-full rounded-full bg-indigo-600 px-4 font-semibold text-white transition hover:bg-indigo-500 active:scale-95"
      >
        Add to cart
      </button>
    );
  }

  return (
    <div className="flex h-11 items-center justify-between rounded-full bg-indigo-50 px-1 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200">
      <button
        type="button"
        onClick={() => setQuantity(productId, quantity - 1)}
        aria-label={`Decrease quantity of ${title}`}
        className={stepButton}
      >
        −
      </button>
      <span aria-live="polite" className="font-semibold">
        {quantity} in cart
      </span>
      <button
        type="button"
        onClick={() => addItem(productId)}
        aria-label={`Increase quantity of ${title}`}
        className={stepButton}
      >
        +
      </button>
    </div>
  );
}
