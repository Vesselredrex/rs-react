import { Link } from '@tanstack/react-router';
import { useCartLines } from '../hooks/useCartLines';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { CartLines } from './CartLines';
import { CartTotal } from './CartTotal';

type CartFlyoutProps = {
  onClose: () => void;
};

export function CartFlyout({ onClose }: CartFlyoutProps) {
  const { lines, total, count } = useCartLines();
  useEscapeKey(onClose);

  return (
    <div className="fixed inset-0 z-20 flex justify-end">
      <button
        type="button"
        aria-label="Close cart overlay"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <aside
        aria-labelledby="cart-flyout-title"
        className="relative flex h-full w-full max-w-md flex-col gap-4 bg-slate-50 p-6 shadow-2xl dark:bg-slate-900"
      >
        <div className="flex items-center justify-between">
          <h2 id="cart-flyout-title" className="text-xl font-bold">
            Your cart ({count})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex size-9 items-center justify-center rounded-full text-xl transition hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            ✕
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="flex-1 text-slate-500">Your cart is empty.</p>
        ) : (
          <CartLines lines={lines} className="flex-1 overflow-y-auto" />
        )}
        <CartTotal total={total} />
        <Link
          to="/cart"
          onClick={onClose}
          className="rounded-full bg-indigo-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-indigo-500"
        >
          View cart
        </Link>
      </aside>
    </div>
  );
}
