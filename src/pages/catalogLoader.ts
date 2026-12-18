import { redirect } from 'react-router';
import type { LoaderFunctionArgs } from 'react-router';
import { fetchCharacters } from '../api/characters';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page'));
  const search = url.searchParams.get('search') ?? '';

  if (!Number.isInteger(page) || page < 1) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}${url.search}`);
  }

  const data = await fetchCharacters(page, search, request.signal);
  return { ...data, page, search };
}
