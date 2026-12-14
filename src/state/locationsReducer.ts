import type { SavedLocation } from '../types';

type CachedWeather = { tempC: number; code: number; fetchedAt: number };

// Усі можливі дії зі списком
export type LocationsAction =
  | { type: 'added'; location: SavedLocation }
  | { type: 'removed'; id: string }
  | { type: 'refetch_started'; id: string }
  | { type: 'refetch_succeeded'; id: string; weather: CachedWeather }
  | { type: 'refetch_failed'; id: string; error: string };

export function locationsReducer(state: SavedLocation[], action: LocationsAction): SavedLocation[] {
  switch (action.type) {
    case 'added': {
      return [...state, action.location];
    }

    case 'removed': {
      return state.filter((location) => location.id !== action.id);
    }

    case 'refetch_started': {
      return state.map((location) =>
        location.id === action.id ? { ...location, status: 'loading', error: undefined } : location,
      );
    }

    case 'refetch_succeeded': {
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              status: 'success',
              weather: action.weather,
              error: undefined,
            }
          : location,
      );
    }

    case 'refetch_failed': {
      return state.map((location) =>
        location.id === action.id
          ? { ...location, status: 'error', error: action.error }
          : location,
      );
    }

    default: {
      return state;
    }
  }
}
