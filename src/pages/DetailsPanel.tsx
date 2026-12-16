import { Link, useLoaderData, useNavigation, useSearchParams } from 'react-router';
import type { detailsLoader } from './detailsLoader';

export function DetailsPanel() {
  const { character, isSelected } = useLoaderData<typeof detailsLoader>();
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();

  // Loading is shown only when the next URL opens another character
  const nextDetails = navigation.location
    ? new URLSearchParams(navigation.location.search).get('details')
    : null;
  const isLoading = navigation.state === 'loading' && nextDetails !== null;

  // Close link: the same URL without `details`
  const closeParams = new URLSearchParams(searchParams);
  closeParams.delete('details');
  const closeLink = `?${closeParams.toString()}`;

  if (isLoading) {
    return (
      <aside className="details" aria-label="Character details">
        <output>Loading details...</output>
      </aside>
    );
  }

  if (!isSelected) {
    return null;
  }

  return (
    <aside className="details" aria-label="Character details">
      <Link to={closeLink}>Close</Link>

      {character ? (
        <>
          <img src={character.image} alt={character.name} width={200} height={200} />
          <h2>{character.name}</h2>
          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
        </>
      ) : (
        <p>Character not found.</p>
      )}
    </aside>
  );
}
