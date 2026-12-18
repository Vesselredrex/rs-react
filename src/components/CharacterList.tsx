import { Link, useSearchParams } from 'react-router';
import type { Character } from '../api/characters';

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  const [searchParams] = useSearchParams();

  // Keep page and search, add the selected character
  function linkTo(id: number) {
    const params = new URLSearchParams(searchParams);
    params.set('details', String(id));
    return `?${params.toString()}`;
  }

  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li key={character.id}>
          <Link to={linkTo(character.id)}>{character.name}</Link> ({character.species},{' '}
          {character.status})
        </li>
      ))}
    </ul>
  );
}
