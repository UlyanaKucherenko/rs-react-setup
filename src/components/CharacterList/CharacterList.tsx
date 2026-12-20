import { NavLink, Outlet, useLoaderData, useSearchParams } from 'react-router';
import styles from './CharacterList.module.css';
import type { characterListLoader } from './characterListLoader';

export default function CharacterList() {
  const { results } = useLoaderData<typeof characterListLoader>();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  const query = searchParams.toString();

  return (
    <section className={styles.catalog}>
      <div>
        <h2 className={styles.title}>Characters</h2>
        {results.length > 0 ? (
          <ul className={styles.list}>
            {results.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={{ pathname: `/character/${item.id}`, search: query }}
                  className={styles.characterLink}
                >
                  <img src={item.image} alt="" width={64} height={64} />
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        ) : (
          <p>{search ? `Nothing found for "${search}"` : 'Nothing found'}</p>
        )}
      </div>
      <div className={styles.details}>
        <Outlet />
      </div>
    </section>
  );
}
