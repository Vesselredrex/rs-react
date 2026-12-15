export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export interface PageInfo {
  count: number;
  pages: number;
}

export interface CharactersPage {
  info: PageInfo;
  results: Character[];
}

const API_URL = 'https://rickandmortyapi.com/api/character';

const EMPTY_PAGE: CharactersPage = {
  info: { count: 0, pages: 0 },
  results: [],
};

export async function fetchCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharactersPage> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('name', search);
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });

  if (response.status === 404) {
    return EMPTY_PAGE;
  }
  if (!response.ok) {
    throw new Error('Could not load characters. Please try again.');
  }

  const data = (await response.json()) as CharactersPage;
  return {
    info: { count: data.info.count, pages: data.info.pages },
    results: data.results,
  };
}
