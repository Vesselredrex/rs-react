import { useCallback, useState } from 'react';
import { Link, Outlet } from '@tanstack/react-router';
import { CartBadge } from '../components/CartBadge';
import { CartFlyout } from '../components/CartFlyout';
import { ThemeToggle } from '../components/ThemeToggle';

const navLink =
  'rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800';
const activeNavLink = 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200';

export function RootLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            <span aria-hidden="true">🛍️ </span>Mini-shop
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1">
            <Link to="/" className={navLink} activeProps={{ className: activeNavLink }}>
              Products
            </Link>
            <Link to="/cart" className={navLink} activeProps={{ className: activeNavLink }}>
              Cart
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <CartBadge onClick={() => setIsCartOpen(true)} />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      {isCartOpen && <CartFlyout onClose={closeCart} />}
    </div>
  );
}
