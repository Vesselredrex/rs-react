/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { CartBadge } from './components/CartBadge';
import { ProductList } from './components/ProductList';

export function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-extrabold tracking-tight">
            <span aria-hidden="true">🛍️ </span>Mini-shop
          </h1>
          <CartBadge />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <ProductList />
      </main>
    </div>
  );
}
