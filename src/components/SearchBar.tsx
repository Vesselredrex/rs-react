import { useState } from 'react';
import type { Units } from '../types';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');

  const [units, setUnits] = useState<Units>('metric');

  // 3. Що робити при відправці форми
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = city.trim();
    if (trimmed === '') {
      return;
    }

    onSearch(trimmed, units);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="city">City</label>
      <input
        id="city"
        type="text"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        placeholder="e.g. London"
      />

      <label htmlFor="units">Units</label>
      <select id="units" value={units} onChange={(event) => setUnits(event.target.value as Units)}>
        <option value="metric">Metric (°C)</option>
        <option value="imperial">Imperial (°F)</option>
      </select>

      <button type="submit">Search</button>
    </form>
  );
}
