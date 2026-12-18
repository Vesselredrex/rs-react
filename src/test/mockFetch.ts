import type { Character, CharacterDetails } from '../api/characters';

export function makeCharacter(id: number, name: string): Character {
  return {
    id,
    name,
    status: 'Alive',
    species: 'Human',
    image: `https://example.com/${id}.png`,
  };
}

export function makeDetails(id: number, name: string): CharacterDetails {
  return {
    ...makeCharacter(id, name),
    gender: 'Male',
    origin: { name: 'Earth (C-137)' },
    location: { name: 'Citadel of Ricks' },
  };
}

function getUrl(input: RequestInfo | URL) {
  if (typeof input === 'string') {
    return input;
  }
  return input instanceof URL ? input.href : input.url;
}

// Each call gets a new Response, because a response body can be read only once.
// List requests get the list, detail requests (/character/5) get one character.
export function mockCharactersResponse(
  results: Character[],
  pages = 3,
  details: CharacterDetails | null = null,
) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
    const isDetailsRequest = /\/character\/\d+$/u.test(getUrl(input));

    if (isDetailsRequest) {
      return Promise.resolve(
        details ? Response.json(details) : new Response(null, { status: 404 }),
      );
    }
    return Promise.resolve(Response.json({ info: { count: results.length, pages }, results }));
  });
}

export function mockErrorResponse(status: number) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(() => Promise.resolve(new Response(null, { status })));
}
