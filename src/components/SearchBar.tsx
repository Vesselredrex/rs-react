import { Form } from 'react-router';

interface SearchBarProps {
  search: string;
}

export function SearchBar({ search }: SearchBarProps) {
  return (
    <search>
      <Form method="get">
        {/* A new search always starts from the first page */}
        <input type="hidden" name="page" value="1" />

        <label htmlFor="search">Search by name</label>
        <input id="search" name="search" type="search" defaultValue={search} key={search} />

        <button type="submit">Search</button>
      </Form>
    </search>
  );
}
