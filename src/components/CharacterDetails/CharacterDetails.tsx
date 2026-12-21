import { Link, useLoaderData, useSearchParams } from 'react-router';
import type { characterDetailsLoader } from './characterDetailsLoader';
import styles from './CharacterDetails.module.css';

export default function CharacterDetails() {
  const character = useLoaderData<typeof characterDetailsLoader>();
  const [searchParams] = useSearchParams();

  return (
    <article className={styles.card}>
      {character ? (
        <>
          <img
            className={styles.image}
            src={character.image}
            alt={character.name}
            width={300}
            height={300}
          />
          <div className={styles.content}>
            <h3 className={styles.name}>{character.name}</h3>
            <p className={styles.status}>
              <span className={`${styles.dot} ${styles[character.status]}`} />
              {character.status} - {character.species}
            </p>
            <dl className={styles.row}>
              <dt>Episodes:</dt>
              <dd>{character.episode.length}</dd>
            </dl>
          </div>
        </>
      ) : (
        <p className={styles.notFound}>Character not found</p>
      )}
      <Link
        to={{ pathname: '/', search: searchParams.toString() }}
        aria-label="Close details"
        className={styles.close}
      >
        ×
      </Link>
    </article>
  );
}
