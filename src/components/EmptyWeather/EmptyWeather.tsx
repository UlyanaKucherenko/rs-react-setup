import styles from './EmptyWeather.module.css';

export function EmptyWeather() {
  return (
    <div className={styles.emptyWrapper}>
      <div className={styles.emptyIcon}>🌤️</div>
      <h2 className={styles.emptyTitle}>Your weather</h2>
      <p className={styles.emptyDescription}>
        Search for a city to see current conditions and save the places you care about.
      </p>
    </div>
  );
}
