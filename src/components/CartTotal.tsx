import { formatPrice } from '../utils/formatPrice';

type CartTotalProps = {
  total: number;
};

export function CartTotal({ total }: CartTotalProps) {
  return (
    <p className="flex items-center justify-between rounded-2xl bg-white p-4 text-xl font-bold ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
      <span>Total</span>
      <span>{formatPrice(total)}</span>
    </p>
  );
}
