import type { WeatherResult } from '../hooks/useWeather';

interface WeatherCardProps {
  weather: WeatherResult;
}

// Лише показує погоду, без запитів і без стану
export function WeatherCard({ weather }: WeatherCardProps) {
  const unitSymbol = weather.units === 'imperial' ? '°F' : '°C';

  return (
    <article>
      <h2>{weather.name}</h2>
      <p>
        {weather.temperature} {unitSymbol}
      </p>
    </article>
  );
}
