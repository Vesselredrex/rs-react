import { selectQuantity, useCartStore } from '../store/useCartStore';
import { QuantityStepper } from './QuantityStepper';

type AddToCartControlProps = {
  productId: number;
  title: string;
};

export function AddToCartControl({ productId, title }: AddToCartControlProps) {
  const quantity = useCartStore(selectQuantity(productId));
  const addItem = useCartStore((state) => state.addItem);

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
    <QuantityStepper
      productId={productId}
      title={title}
      quantity={quantity}
      label={`${quantity} in cart`}
    />
  );
}
