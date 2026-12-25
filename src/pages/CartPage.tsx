import { Link } from '@tanstack/react-router';
import { CartLines } from '../components/CartLines';
import { CartTotal } from '../components/CartTotal';
import { useCartLines } from '../hooks/useCartLines';
import { useCartStore } from '../store/useCartStore';

export function CartPage() {
  const { lines, total, count } = useCartLines();
  const clearCart = useCartStore((state) => state.clearCart);

  if (lines.length === 0) {
    return (
      <section className="flex flex-col items-center gap-4 py-16 text-center">
        <span aria-hidden="true" className="text-6xl">
          🛒
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight">Your cart is empty</h1>
        <Link to="/" className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Cart ({count})</h1>
      <CartLines lines={lines} />
      <CartTotal total={total} />
      <button
        type="button"
        onClick={clearCart}
        className="self-end rounded-full px-4 py-2 text-sm text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
      >
        Clear cart
      </button>
    </section>
  );
}
