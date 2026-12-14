import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import type { Units } from './types';

export function App() {
  const [query, setQuery] = useState<{ city: string; units: Units } | null>(null);

  function handleSearch(city: string, units: Units) {
    setQuery({ city, units });
  }

  return (
    <main className="app">
      <h1>Weather Dashboard</h1>

      <section aria-label="Search">
        <SearchBar onSearch={handleSearch} />
      </section>

      <section aria-label="Result">
        {query ? (
          <p>
            Searching: {query.city} ({query.units})
          </p>
        ) : (
          <p>Enter a city</p>
        )}
      </section>

      <section aria-label="Saved locations">
        <p>Saved locations will be here</p>
      </section>
    </main>
  );
}
