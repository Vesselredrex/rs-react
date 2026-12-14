import type { SavedLocation } from '../types';

interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
}

export function SavedLocationItem({ location, onRemove }: SavedLocationItemProps) {
  const unitSymbol = location.units === 'imperial' ? '°F' : '°C';

  return (
    <li>
      <span>{location.name}</span> {location.status === 'loading' && <output>Updating...</output>}
      {location.status === 'error' && <span role="alert">{location.error}</span>}
      {location.weather && location.status !== 'loading' && (
        <span>
          {location.weather.tempC} {unitSymbol}
        </span>
      )}{' '}
      <button
        type="button"
        aria-label={`Remove ${location.name}`}
        onClick={() => onRemove(location.id)}
      >
        Remove
      </button>
    </li>
  );
}
