import { Link, useSearchParams } from 'react-router';

interface PaginationProps {
  page: number;
  totalPages: number;
}

export function Pagination({ page, totalPages }: PaginationProps) {
  const [searchParams] = useSearchParams();

  // Keep search and other params, change only the page
  function linkTo(targetPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(targetPage));
    return `?${params.toString()}`;
  }

  return (
    <nav aria-label="Pagination">
      {page > 1 && <Link to={linkTo(page - 1)}>Previous</Link>}{' '}
      <span>
        Page {page} of {totalPages}
      </span>{' '}
      {page < totalPages && <Link to={linkTo(page + 1)}>Next</Link>}
    </nav>
  );
}
