import type { LoaderFunctionArgs } from 'react-router';
import { fetchCharacter } from '../api/characters';

export async function detailsLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const id = url.searchParams.get('details');

  // On first load (or after closing) no character is selected
  if (!id) {
    return { character: null, isSelected: false };
  }

  // A wrong id like "abc" cannot exist, so we skip the request
  if (!/^\d+$/u.test(id)) {
    return { character: null, isSelected: true };
  }

  const character = await fetchCharacter(id, request.signal);
  return { character, isSelected: true };
}
