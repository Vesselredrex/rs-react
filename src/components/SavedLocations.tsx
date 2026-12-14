import type { SavedLocation } from '../types';
import { SavedLocationItem } from './SavedLocationItem';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
}

export function SavedLocations({ locations, onRemove }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <p>No saved locations yet</p>;
  }

  return (
    <ul>
      {locations.map((location) => (
        <SavedLocationItem key={location.id} location={location} onRemove={onRemove} />
      ))}
    </ul>
  );
}
