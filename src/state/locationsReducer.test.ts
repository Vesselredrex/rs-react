import { describe, expect, it } from 'vitest';
import { locationsReducer } from './locationsReducer';
import type { LocationsAction } from './locationsReducer';
import type { SavedLocation } from '../types';

const london: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  weather: { tempC: 10, code: 3, fetchedAt: 1000 },
  status: 'success',
};

const paris: SavedLocation = {
  id: '2',
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
  units: 'metric',
  status: 'success',
};

describe('locationsReducer: list changes', () => {
  it('adds a new location to the end of the list', () => {
    const result = locationsReducer([london], { type: 'added', location: paris });

    expect(result).toEqual([london, paris]);
  });

  it('removes only the location with the given id', () => {
    const result = locationsReducer([london, paris], { type: 'removed', id: '1' });

    expect(result).toEqual([paris]);
  });

  it('does not mutate the original state', () => {
    const state = [london];

    const result = locationsReducer(state, { type: 'removed', id: '1' });

    // The reducer returns a new array and leaves the old one unchanged
    expect(result).not.toBe(state);
    expect(state).toEqual([london]);
  });

  it('returns the same state for an unknown action', () => {
    const state = [london];
    const unknownAction = { type: 'unknown' } as unknown as LocationsAction;

    expect(locationsReducer(state, unknownAction)).toBe(state);
  });
});

describe('locationsReducer: refetch', () => {
  it('sets loading status and clears the old error when refetch starts', () => {
    const withError: SavedLocation = { ...london, status: 'error', error: 'Old error' };

    const result = locationsReducer([withError, paris], { type: 'refetch_started', id: '1' });

    expect(result[0].status).toBe('loading');
    expect(result[0].error).toBeUndefined();
    // The other location stays the same object
    expect(result[1]).toBe(paris);
  });

  it('saves new weather and success status when refetch succeeds', () => {
    const loading: SavedLocation = { ...london, status: 'loading' };
    const newWeather = { tempC: 15, code: 1, fetchedAt: 2000 };

    const result = locationsReducer([loading], {
      type: 'refetch_succeeded',
      id: '1',
      weather: newWeather,
    });

    expect(result[0].status).toBe('success');
    expect(result[0].weather).toEqual(newWeather);
  });

  it('saves the error message when refetch fails', () => {
    const loading: SavedLocation = { ...london, status: 'loading' };

    const result = locationsReducer([loading], {
      type: 'refetch_failed',
      id: '1',
      error: 'Could not load the weather.',
    });

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe('Could not load the weather.');
  });
});
