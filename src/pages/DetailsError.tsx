import { useRouteError } from 'react-router';

export function DetailsError() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message : 'Something went wrong.';

  return (
    <aside className="details" aria-label="Character details">
      <p role="alert">{message}</p>
    </aside>
  );
}
