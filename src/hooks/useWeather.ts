import { useEffect, useState } from 'react';
import { geocodeCity, fetchCurrentWeather } from '../api/weather';
import type { Status, Units } from '../types';

export interface WeatherQuery {
  city: string;
  units: Units;
}

export interface WeatherResult {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  temperature: number;
  code: number;
}

interface WeatherState {
  status: Status;
  data?: WeatherResult;
  error?: string;
}

async function getWeatherResult(query: WeatherQuery, signal: AbortSignal): Promise<WeatherResult> {
  const place = await geocodeCity(query.city, signal);
  const weather = await fetchCurrentWeather(place.latitude, place.longitude, query.units, signal);

  return {
    name: place.name,
    latitude: place.latitude,
    longitude: place.longitude,
    units: query.units,
    temperature: weather.temperature,
    code: weather.code,
  };
}

export function useWeather(query: WeatherQuery | null): WeatherState {
  const [state, setState] = useState<WeatherState>({ status: 'idle' });

  useEffect(() => {
    if (query === null) {
      return;
    }

    const currentQuery = query;
    const controller = new AbortController();

    async function load(): Promise<void> {
      setState({ status: 'loading' });

      try {
        const data = await getWeatherResult(currentQuery, controller.signal);
        setState({ status: 'success', data });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Something went wrong.';
        setState({ status: 'error', error: message });
      }
    }

    void load();

    return () => {
      controller.abort();
    };
  }, [query]);

  return state;
}
