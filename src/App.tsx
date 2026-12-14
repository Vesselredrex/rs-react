import { useEffect, useReducer, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { SavedLocations } from './components/SavedLocations';
import { WeatherResultSection } from './components/WeatherResultSection';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeather } from './hooks/useWeather';
import { locationsReducer } from './state/locationsReducer';
import type { WeatherQuery } from './hooks/useWeather';
import type { SavedLocation, Units } from './types';

export function App() {
  const [query, setQuery] = useState<WeatherQuery | null>(null);
  const weatherState = useWeather(query);
  const current = weatherState.data;
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'weather-dashboard:saved-locations',
    [],
  );
  const [locations, dispatch] = useReducer(locationsReducer, storedLocations);

  useEffect(() => {
    setStoredLocations(locations);
  }, [locations, setStoredLocations]);

  const isCurrentSaved =
    current !== undefined &&
    locations.some(
      (location) => location.name === current.name && location.units === current.units,
    );

  function handleSearch(city: string, units: Units) {
    setQuery({ city, units });
  }

  function handleSave() {
    if (current === undefined || isCurrentSaved) {
      return;
    }

    const newLocation: SavedLocation = {
      id: crypto.randomUUID(),
      name: current.name,
      latitude: current.latitude,
      longitude: current.longitude,
      units: current.units,
      weather: {
        tempC: current.temperature,
        code: current.code,
        fetchedAt: Date.now(),
      },
      status: 'success',
    };

    dispatch({ type: 'added', location: newLocation });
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
          onSave={handleSave}
          isSaved={isCurrentSaved}
        />
      </section>

      <section aria-label="Saved locations">
        <h2>Saved locations</h2>
        <SavedLocations locations={locations} dispatch={dispatch} />
      </section>
    </main>
  );
}
