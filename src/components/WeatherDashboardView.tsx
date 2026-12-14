import type { Dispatch } from 'react';
import { ErrorBoundaryDemo } from './ErrorBoundaryDemo';
import { SavedLocations } from './SavedLocations';
import { SearchBar } from './SearchBar';
import { WeatherResultSection } from './WeatherResultSection';
import type { WeatherQuery, WeatherResult } from '../hooks/useWeather';
import type { LocationsAction } from '../state/locationsReducer';
import type { SavedLocation, Status } from '../types';

interface WeatherDashboardViewProps {
  onSearch: (city: string, units: WeatherQuery['units']) => void;
  status: Status;
  weather?: WeatherResult;
  error?: string;
  onSave: () => void;
  isSaved: boolean;
  locations: SavedLocation[];
  dispatch: Dispatch<LocationsAction>;
}

export function WeatherDashboardView({
  onSearch,
  status,
  weather,
  error,
  onSave,
  isSaved,
  locations,
  dispatch,
}: WeatherDashboardViewProps) {
  return (
    <main className="app">
      <h1>Weather Dashboard</h1>

      <section aria-label="Search">
        <SearchBar onSearch={onSearch} />
      </section>

      <section aria-label="Result">
        <WeatherResultSection
          status={status}
          weather={weather}
          error={error}
          onSave={onSave}
          isSaved={isSaved}
        />
      </section>

      <section aria-label="Saved locations">
        <h2>Saved locations</h2>
        <SavedLocations locations={locations} dispatch={dispatch} />
      </section>

      <ErrorBoundaryDemo />
    </main>
  );
}
