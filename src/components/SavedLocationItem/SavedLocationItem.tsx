import { useEffect } from 'react';
import { weatherIcons } from '../../constants/weather';
import type { SavedLocation } from '../../types/savedLocation';
import { convertTemperature } from '../../utils/convertTemperature';
import { getWeatherIcon } from '../../utils/getWeatherIcon';
import styles from './SavedLocationItem.module.css';
import { getWeather } from '../../api';
import type { WeatherData } from '../../types/weather';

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
  const iconName = location.weather ? getWeatherIcon(location.weather.code) : null;

  useEffect(() => {
    if (location.status !== 'loading') return;

    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const weather = await getWeather(
          location.latitude,
          location.longitude,
          location.units,
          controller.signal,
        );

        onRefreshSuccess(location.id, weather);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        const message = err instanceof Error ? err.message : 'Failed to update weather';

        onRefreshError(location.id, message);
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [
    location.status,
    location.id,
    location.latitude,
    location.longitude,
    location.units,
    onRefreshSuccess,
    onRefreshError,
  ]);

  return (
    <article className={styles.item}>
      <div className={styles.city}>
        {iconName && (
          <img
            className={styles.icon}
            src={weatherIcons[iconName]}
            alt={`Weather in ${location.name}`}
          />
        )}

        <div>
          <h3 className={styles.name}>{location.name}</h3>
          {location.status === 'loading' && <span className={styles.status}>Updating...</span>}
          {location.status === 'error' && <span className={styles.error}>Update failed</span>}
        </div>
      </div>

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
