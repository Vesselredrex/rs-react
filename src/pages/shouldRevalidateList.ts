import type { ShouldRevalidateFunctionArgs } from 'react-router';

// Opening or closing details changes only `details` in the URL.
// The list stays the same, so we do not load it again.
export function shouldRevalidateList({
  currentUrl,
  nextUrl,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  const samePage = currentUrl.searchParams.get('page') === nextUrl.searchParams.get('page');
  const sameSearch = currentUrl.searchParams.get('search') === nextUrl.searchParams.get('search');

  if (samePage && sameSearch) {
    return false;
  }
  return defaultShouldRevalidate;
}
