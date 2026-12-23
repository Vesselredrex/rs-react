import { useCartStore } from '../store/useCartStore';

type QuantityStepperProps = {
  productId: number;
  title: string;
  quantity: number;
  label: string;
};

const stepButton =
  'flex size-9 items-center justify-center rounded-full text-lg font-bold transition hover:bg-indigo-100 dark:hover:bg-indigo-900';

export function QuantityStepper({ productId, title, quantity, label }: QuantityStepperProps) {
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);

  return (
    <div className="flex h-11 items-center justify-between gap-2 rounded-full bg-indigo-50 px-1 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200">
      <button
        type="button"
        onClick={() => setQuantity(productId, quantity - 1)}
        aria-label={`Decrease quantity of ${title}`}
        className={stepButton}
      >
        −
      </button>
      <span aria-live="polite" className="font-semibold">
        {label}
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
