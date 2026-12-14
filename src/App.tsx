import { useEffect, useReducer, useState } from 'react';
import { WeatherDashboardView } from './components/WeatherDashboardView';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeather } from './hooks/useWeather';
import type { WeatherResult } from './hooks/useWeather';
import { locationsReducer } from './state/locationsReducer';
import type { WeatherQuery } from './hooks/useWeather';
import type { SavedLocation, Units } from './types';

function createSavedLocation(current: WeatherResult, id: string, fetchedAt: number): SavedLocation {
  return {
    id,
    name: current.name,
    latitude: current.latitude,
    longitude: current.longitude,
    units: current.units,
    weather: {
      tempC: current.temperature,
      code: current.code,
      fetchedAt,
    },
    status: 'success',
  };
}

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

    dispatch({
      type: 'added',
      location: createSavedLocation(current, crypto.randomUUID(), Date.now()),
    });
  }

  return (
    <WeatherDashboardView
      onSearch={handleSearch}
      status={weatherState.status}
      weather={current}
      error={weatherState.error}
      onSave={handleSave}
      isSaved={isCurrentSaved}
      locations={locations}
      dispatch={dispatch}
    />
  );
}
