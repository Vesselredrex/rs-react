import type { Units } from '../types';

export interface GeoResult {
  name: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  temperature: number;
  code: number;
}

export async function geocodeCity(city: string, signal?: AbortSignal): Promise<GeoResult> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('Could not reach the city search service. Please try again.');
  }

  const data: { results?: GeoResult[] } = await response.json();
  const first = data.results?.[0];

  if (!first) {
    throw new Error(`City "${city}" was not found.`);
  }

  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
  };
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<CurrentWeather> {
  const temperatureUnit = units === 'imperial' ? 'fahrenheit' : 'celsius';
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,weather_code&temperature_unit=${temperatureUnit}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('Could not load the weather. Please try again.');
  }

  const data: { current: { temperature_2m: number; weather_code: number } } = await response.json();

  return {
    temperature: data.current.temperature_2m,
    code: data.current.weather_code,
  };
}
