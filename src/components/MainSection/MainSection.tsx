import type { Status, SearchResult } from '../../types/weather';
import styles from './MainSection.module.css';
import { AddLocationBtn } from '../AddLocationBtn/AddLocationBtn';
import { EmptyWeather } from '../EmptyWeather/EmptyWeather';
import { WeatherCard } from '../WeatherCard/WeatherCard';

interface MainSectionProps {
  searchResult: SearchResult | null;
  status: Status;
  error: string | null;
  onAdd: () => void;
}

export function MainSection({ searchResult, status, error, onAdd }: MainSectionProps) {
  return (
    <section className={styles.mainSection}>
      {error && <p className={styles.error}>{error}</p>}

      {searchResult ? (
        <div>
          <WeatherCard searchResult={searchResult} />
          <AddLocationBtn onClick={onAdd} />
        </div>
      ) : status === 'loading' ? (
        <p className={styles.loading}>Loading...</p>
      ) : error ? null : (
        <EmptyWeather />
      )}
    </section>
  );
}
