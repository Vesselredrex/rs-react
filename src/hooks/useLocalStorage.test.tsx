import { act, renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

const storageKey = 'test:saved-locations';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('persists a value and restores it after remounting', () => {
    const firstMount = renderHook(() => useLocalStorage<string[]>(storageKey, []));

    act(() => {
      firstMount.result.current[1](['Kyiv']);
    });

    expect(firstMount.result.current[0]).toEqual(['Kyiv']);
    firstMount.unmount();

    const secondMount = renderHook(() => useLocalStorage<string[]>(storageKey, []));

    expect(secondMount.result.current[0]).toEqual(['Kyiv']);
  });
});
