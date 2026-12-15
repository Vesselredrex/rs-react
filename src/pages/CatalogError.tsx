import { Link, useRouteError } from 'react-router';

export function CatalogError() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message : 'Something went wrong.';

  return (
    <section>
      <h1>Character Catalog</h1>
      <p role="alert">{message}</p>
      <Link to="/?page=1">Try again</Link>
    </section>
  );
}
