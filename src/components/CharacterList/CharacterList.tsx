import { NavLink, Outlet, useLoaderData, useNavigation, useSearchParams } from 'react-router';
import styles from './CharacterList.module.css';
import type { characterListLoader } from './characterListLoader';
import Pagination from '../Pagination/Pagination';

export default function CharacterList() {
  const { results, info } = useLoaderData<typeof characterListLoader>();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  const query = searchParams.toString();
  const navigation = useNavigation();

  const isLoadingDetails =
    navigation.state === 'loading' &&
    navigation.location?.pathname.startsWith('/character/') === true;
  return (
    <section className={styles.catalog}>
      <div>
        <h2 className={styles.title}>Characters</h2>
        {results.length > 0 && <Pagination info={info} />}
        {results.length > 0 ? (
          <ul className={styles.list}>
            {results.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={{ pathname: `/character/${item.id}`, search: query }}
                  className={styles.characterLink}
                >
                  <img src={item.image} alt="" width={64} height={64} />
                  <span className={styles.name}>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>
            {search ? `Nothing found for "${search}"` : 'Nothing found'}
          </p>
        )}
      </div>
      <div className={styles.details}>
        <Outlet />
        <output className={styles.visuallyHidden}>
          {isLoadingDetails ? 'Loading character…' : ''}
        </output>
        {isLoadingDetails && (
          <div className={styles.loading} aria-hidden="true">
            <span className={styles.spinner} />
            <span>Loading character…</span>
          </div>
        )}
      </div>
    </section>
  );
}
