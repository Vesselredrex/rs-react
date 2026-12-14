import type { WeatherResult } from '../hooks/useWeather';
import type { Status } from '../types';
import { WeatherCard } from './WeatherCard';

interface WeatherResultSectionProps {
  status: Status;
  weather?: WeatherResult;
  error?: string;
  onSave: () => void;
  isSaved: boolean;
}

export function WeatherResultSection({
  status,
  weather,
  error,
  onSave,
  isSaved,
}: WeatherResultSectionProps) {
  switch (status) {
    case 'idle':
      return <p>Enter a city</p>;
    case 'loading':
      return <output>Loading...</output>;
    case 'error':
      return <p role="alert">{error}</p>;
    case 'success':
      return weather ? <WeatherCard weather={weather} onSave={onSave} isSaved={isSaved} /> : null;
  }
}
