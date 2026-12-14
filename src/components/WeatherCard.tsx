import type { WeatherResult } from '../hooks/useWeather';

interface WeatherCardProps {
  weather: WeatherResult;
  onSave: () => void;
  isSaved: boolean;
}

export function WeatherCard({ weather, onSave, isSaved }: WeatherCardProps) {
  const unitSymbol = weather.units === 'imperial' ? '°F' : '°C';

  return (
    <article>
      <h2>{weather.name}</h2>
      <p>
        {weather.temperature} {unitSymbol}
      </p>
      <button type="button" onClick={onSave} disabled={isSaved}>
        {isSaved ? 'Saved' : 'Save location'}
      </button>
    </article>
  );
}
