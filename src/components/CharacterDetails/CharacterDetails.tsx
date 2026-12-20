import { Link, useLoaderData, useSearchParams } from 'react-router';
import type { characterDetailsLoader } from './characterDetailsLoader';
import styles from './CharacterDetails.module.css';

export default function CharacterDetails() {
  const character = useLoaderData<typeof characterDetailsLoader>();
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();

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
          <h3 className={styles.name}>{character.name}</h3>

          <dl className={styles.info}>
            <dt>Status</dt>
            <dd>{character.status}</dd>

            <dt>Species</dt>
            <dd>{character.species}</dd>

            <dt>Episodes</dt>
            <dd>{character.episode.length}</dd>
          </dl>
        </>
      ) : (
        <p className={styles.notFound}>Character not found</p>
      )}

      <Link
        to={{ pathname: '/', search: query }}
        aria-label="Close details"
        className={styles.close}
      >
        ×
      </Link>
    </article>
  );
}
