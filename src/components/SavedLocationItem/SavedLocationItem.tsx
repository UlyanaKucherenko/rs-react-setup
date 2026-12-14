import type { SavedLocation } from '../../types/savedLocation';
import type { WeatherData } from '../../types/weather';
import { convertTemperature } from '../../utils/convertTemperature';
import { useWeatherRefresh } from '../../hooks/useWeatherRefresh';
import { ItemInfo } from './ItemInfo/ItemInfo';
import styles from './SavedLocationItem.module.css';

interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
  onRefreshSuccess: (id: string, weather: WeatherData) => void;
  onRefreshError: (id: string, message: string) => void;
}

export function SavedLocationItem({
  location,
  onRemove,
  onRefresh,
  onRefreshSuccess,
  onRefreshError,
}: SavedLocationItemProps) {
  useWeatherRefresh({
    location,
    onRefreshSuccess,
    onRefreshError,
  });
  return (
    <article className={styles.item}>
      <ItemInfo location={location} />
      <div className={styles.actions}>
        {location.weather && (
          <span className={styles.temperature}>
            {convertTemperature(location.weather.tempC, location.units)}°
            {location.units === 'metric' ? 'C' : 'F'}
          </span>
        )}

        <button
          className={styles.refresh}
          onClick={() => onRefresh(location.id)}
          disabled={location.status === 'loading'}
          aria-label={`Refresh ${location.name}`}
          type="button"
        >
          ↻
        </button>

        <button
          className={styles.remove}
          onClick={() => onRemove(location.id)}
          aria-label={`Remove ${location.name}`}
          type="button"
        >
          ×
        </button>
      </div>
    </article>
  );
}
