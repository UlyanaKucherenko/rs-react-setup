import { Link, useSearchParams } from 'react-router';
import type { CharactersInfo } from '../../types/character';
import styles from './Pagination.module.css';

interface PaginationProps {
  info: CharactersInfo;
}

export default function Pagination({ info }: PaginationProps) {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page'));

  function pageQuery(page: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    return params.toString();
  }

  return (
    <nav className={styles.pagination}>
      {info.prev ? (
        <Link className={styles.button} to={{ pathname: '/', search: pageQuery(currentPage - 1) }}>
          Prev
        </Link>
      ) : (
        <button className={styles.button} type="button" disabled>
          Prev
        </button>
      )}

      <span className={styles.info}>
        Page {currentPage} of {info.pages}
      </span>

      {info.next ? (
        <Link className={styles.button} to={{ pathname: '/', search: pageQuery(currentPage + 1) }}>
          Next
        </Link>
      ) : (
        <button className={styles.button} type="button" disabled>
          Next
        </button>
      )}
    </nav>
  );
}
