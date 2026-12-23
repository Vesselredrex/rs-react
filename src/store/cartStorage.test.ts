import { readPersistedItems } from './cartStorage';

describe('readPersistedItems', () => {
  it('keeps valid items for known products', () => {
    expect(readPersistedItems({ items: [{ id: 1, quantity: 2 }] })).toEqual([
      { id: 1, quantity: 2 },
    ]);
  });

  it('drops unknown ids, bad quantities and wrong shapes', () => {
    const persisted = {
      items: [
        { id: 999, quantity: 1 },
        { id: 2, quantity: 0 },
        { id: 3, quantity: 1.5 },
        { id: '4', quantity: 1 },
        'junk',
        null,
        { id: 5, quantity: 3 },
      ],
    };
    expect(readPersistedItems(persisted)).toEqual([{ id: 5, quantity: 3 }]);
  });

  it('returns an empty cart for missing or broken data', () => {
    expect(readPersistedItems(null)).toEqual([]);
    expect(readPersistedItems('text')).toEqual([]);
    expect(readPersistedItems({ items: 'banana' })).toEqual([]);
  });
});
