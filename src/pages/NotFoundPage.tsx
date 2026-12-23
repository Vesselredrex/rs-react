import { Link } from '@tanstack/react-router';

export function NotFoundPage() {
  return (
    <section className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">Page not found</h1>
      <Link to="/" className="font-semibold text-indigo-600 dark:text-indigo-300">
        Back to products
      </Link>
    </section>
  );
}
