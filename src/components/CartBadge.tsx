import { selectItemCount, useCartStore } from '../store/useCartStore';

export function CartBadge() {
  const count = useCartStore(selectItemCount);

  return (
    <span
      aria-label={`Cart: ${count} items`}
      className="relative flex size-11 items-center justify-center rounded-full bg-slate-100 text-xl dark:bg-slate-800"
    >
      <span aria-hidden="true">🛒</span>
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 flex min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-xs font-bold text-white"
        >
          {count}
        </span>
      )}
    </span>
  );
}
