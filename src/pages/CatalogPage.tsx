import { useLoaderData, useNavigation } from 'react-router';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import type { catalogLoader } from './catalogLoader';

export function CatalogPage() {
  const { results, info, page, search } = useLoaderData<typeof catalogLoader>();
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <section>
      <h1>Character Catalog</h1>

      <SearchBar search={search} />

      {isLoading && <output>Loading...</output>}

      {results.length === 0 ? (
        <p>No characters found.</p>
      ) : (
        <>
          <ul>
            {results.map((character) => (
              <li key={character.id}>
                {character.name} ({character.species}, {character.status})
              </li>
            ))}
          </ul>
          <Pagination page={page} totalPages={info.pages} />
        </>
      )}
    </section>
  );
}
