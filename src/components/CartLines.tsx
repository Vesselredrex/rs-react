import type { CartLine } from '../hooks/useCartLines';
import { CartLineItem } from './CartLineItem';

type CartLinesProps = {
  lines: CartLine[];
  className?: string;
};

export function CartLines({ lines, className = '' }: CartLinesProps) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {lines.map((line) => (
        <CartLineItem key={line.product.id} line={line} />
      ))}
    </ul>
  );
}
