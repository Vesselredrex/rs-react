import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';
import type { WeatherQuery } from './hooks/useWeather';
import type { Units } from './types';

export function App() {
  const [query, setQuery] = useState<WeatherQuery | null>(null);
  const weatherState = useWeather(query);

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
        {weatherState.status === 'idle' && <p>Enter a city</p>}
        {weatherState.status === 'loading' && <output>Loading...</output>}
        {weatherState.status === 'error' && <p role="alert">{weatherState.error}</p>}
        {weatherState.status === 'success' && weatherState.data && (
          <WeatherCard weather={weatherState.data} />
        )}
      </section>

      <section aria-label="Saved locations">
        <p>Saved locations will be here</p>
      </section>
    </main>
  );
}
