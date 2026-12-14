import { weatherIcons } from '../../../constants/weather';
import { getWeatherIcon } from '../../../utils/getWeatherIcon';
import type { SavedLocation } from '../../../types/savedLocation';
import styles from './ItemInfo.module.css';

interface ItemInfoProps {
  location: SavedLocation;
}

export function ItemInfo({ location }: ItemInfoProps) {
  const iconName = location.weather ? getWeatherIcon(location.weather.code) : null;

  return (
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
        {location.status === 'error' && <span className={styles.error}>{location.error}</span>}
      </div>
    </div>
  );
}
