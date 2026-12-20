import { Outlet, useLoaderData, useSearchParams } from 'react-router';
import styles from './CharacterList.module.css';
import type { characterListLoader } from './characterListLoader';

export default function CharacterList() {
  const { results } = useLoaderData<typeof characterListLoader>();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  return (
    <section className={styles.catalog}>
      <div>
        <h2>Characters</h2>
        {results.length > 0 ? (
          <ul>
            {results.map((item) => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        ) : (
          <p>{search ? `Nothing found for "${search}"` : 'Nothing found'}</p>
        )}
      </div>
      <Outlet />
    </section>
  );
}
