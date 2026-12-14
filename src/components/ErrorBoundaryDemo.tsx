import { useState } from 'react';

function ThrowingChild(): never {
  throw new Error('Error Boundary test error');
}

export function ErrorBoundaryDemo() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    return <ThrowingChild />;
  }

  return (
    <section aria-label="Error boundary demo">
      <h2>Error Boundary demo</h2>
      <button type="button" onClick={() => setShouldThrow(true)}>
        Trigger test error
      </button>
    </section>
  );
}
