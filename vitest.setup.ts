// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';

// jsdom has no scrolling; TanStack Router calls window.scrollTo on navigation.
window.scrollTo = () => {};
