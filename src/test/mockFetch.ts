import type { Character } from '../api/characters';

export function makeCharacter(id: number, name: string): Character {
  return {
    id,
    name,
    status: 'Alive',
    species: 'Human',
    image: `https://example.com/${id}.png`,
  };
}

// Each call gets a new Response, because a response body can be read only once
export function mockCharactersResponse(results: Character[], pages = 3) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(() =>
      Promise.resolve(Response.json({ info: { count: results.length, pages }, results })),
    );
}

export function mockErrorResponse(status: number) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(() => Promise.resolve(new Response(null, { status })));
}
