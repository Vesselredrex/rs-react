import { useEffect } from 'react';
import type { Dispatch } from 'react';
import { fetchCurrentWeather } from '../api/weather';
import type { LocationsAction } from '../state/locationsReducer';
import type { SavedLocation } from '../types';

interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<LocationsAction>;
}

export function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  const { id, name, latitude, longitude, units, status } = location;
  const unitSymbol = units === 'imperial' ? '°F' : '°C';

  useEffect(() => {
    if (status !== 'loading') {
      return;
    }

    const controller = new AbortController();

    async function refetch() {
      try {
        const weather = await fetchCurrentWeather(latitude, longitude, units, controller.signal);
        dispatch({
          type: 'refetch_succeeded',
          id,
          weather: {
            tempC: weather.temperature,
            code: weather.code,
            fetchedAt: Date.now(),
          },
        });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        const message = error instanceof Error ? error.message : 'Something went wrong.';
        dispatch({ type: 'refetch_failed', id, error: message });
      }
    }

    refetch();

    return () => {
      controller.abort();
    };
  }, [status, id, latitude, longitude, units, dispatch]);

  return (
    <li>
      <span>{name}</span> {status === 'loading' && <output>Updating...</output>}
      {status === 'error' && <span role="alert">{location.error}</span>}
      {location.weather && status !== 'loading' && (
        <span>
          {location.weather.tempC} {unitSymbol}
        </span>
      )}{' '}
      <button
        type="button"
        aria-label={`Refetch ${name}`}
        disabled={status === 'loading'}
        onClick={() => dispatch({ type: 'refetch_started', id })}
      >
        Refetch
      </button>{' '}
      <button
        type="button"
        aria-label={`Remove ${name}`}
        onClick={() => dispatch({ type: 'removed', id })}
      >
        Remove
      </button>
    </li>
  );
}
