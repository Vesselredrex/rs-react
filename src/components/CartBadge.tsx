import { selectItemCount, useCartStore } from '../store/useCartStore';

type CartBadgeProps = {
  onClick: () => void;
};

export function CartBadge({ onClick }: CartBadgeProps) {
  const count = useCartStore(selectItemCount);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open cart: ${count} items`}
      className="relative flex size-11 items-center justify-center rounded-full bg-slate-100 text-xl transition hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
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
    </button>
  );
}
