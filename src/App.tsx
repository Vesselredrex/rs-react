import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { SavedLocations } from './components/SavedLocations';
import { WeatherResultSection } from './components/WeatherResultSection';
import { useSavedLocations } from './hooks/useSavedLocations';
import { useWeather } from './hooks/useWeather';
import type { WeatherQuery } from './hooks/useWeather';
import type { Units } from './types';

export function App() {
  const [query, setQuery] = useState<WeatherQuery | null>(null);
  const weatherState = useWeather(query);
  const current = weatherState.data;
  const { locations, isCurrentSaved, saveCurrent, removeLocation } = useSavedLocations(current);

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
        <WeatherResultSection
          status={weatherState.status}
          weather={current}
          error={weatherState.error}
          onSave={saveCurrent}
          isSaved={isCurrentSaved}
        />
      </section>

      <section aria-label="Saved locations">
        <h2>Saved locations</h2>
        <SavedLocations locations={locations} onRemove={removeLocation} />
      </section>
    </main>
  );
}
