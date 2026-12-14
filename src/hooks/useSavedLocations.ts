import { useReducer } from 'react';
import { locationsReducer } from '../state/locationsReducer';
import type { SavedLocation } from '../types';
import type { WeatherResult } from './useWeather';

export function useSavedLocations(current: WeatherResult | undefined) {
  const [locations, dispatch] = useReducer(locationsReducer, []);

  const isCurrentSaved =
    current !== undefined &&
    locations.some(
      (location) => location.name === current.name && location.units === current.units,
    );

  function saveCurrent() {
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

  function removeLocation(id: string) {
    dispatch({ type: 'removed', id });
  }

  return { locations, isCurrentSaved, saveCurrent, removeLocation };
}
