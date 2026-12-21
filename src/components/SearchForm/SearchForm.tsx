import { Form, useSearchParams } from 'react-router';
import styles from './SearchForm.module.css';

export default function SearchForm() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  return (
    <Form method="get" action="/" className={styles.form}>
      <label htmlFor="search" className={styles.label}>
        Search by name
      </label>
      <input
        key={search}
        id="search"
        type="search"
        name="search"
        defaultValue={search}
        className={styles.input}
      />
      <input type="hidden" name="page" value="1" />
      <button type="submit" className={styles.button}>
        Search
      </button>
    </Form>
  );
}
