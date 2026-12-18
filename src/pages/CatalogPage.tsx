import { Outlet, useLoaderData, useNavigation } from 'react-router';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import type { catalogLoader } from './catalogLoader';

export function CatalogPage() {
  const { results, info, page, search } = useLoaderData<typeof catalogLoader>();
  const navigation = useNavigation();

  // The list is loading only when the page or the search changes
  const nextParams = navigation.location ? new URLSearchParams(navigation.location.search) : null;
  const isListLoading =
    navigation.state === 'loading' &&
    nextParams !== null &&
    (nextParams.get('page') !== String(page) || (nextParams.get('search') ?? '') !== search);

  return (
    <section>
      <h1>Character Catalog</h1>

      <SearchBar search={search} />

      {isListLoading && <output>Loading...</output>}

      <div className="catalog">
        <div className="catalog__list">
          {results.length === 0 ? (
            <p>No characters found.</p>
          ) : (
            <>
              <CharacterList characters={results} />
              <Pagination page={page} totalPages={info.pages} />
            </>
          )}
        </div>

        <Outlet />
      </div>
    </section>
  );
}
