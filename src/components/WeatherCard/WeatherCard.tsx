import { weatherIcons } from '../../constants/weather';
import type { SearchResult } from '../../types/weather';
import { convertTemperature } from '../../utils/convertTemperature';
import { getWeatherIcon } from '../../utils/getWeatherIcon';
import styles from './WeatherCard.module.css';

interface WeatherCardProps {
  searchResult: SearchResult;
}

export function WeatherCard({ searchResult }: WeatherCardProps) {
  const iconName = getWeatherIcon(searchResult.weather.code);

  return (
    <div className={styles.weatherCard}>
      <div className={styles.weather}>
        <img src={weatherIcons[iconName]} alt="Weather" />
      </div>

      <h2 className={styles.city}>{searchResult.name}</h2>
      <p className={styles.temp}>
        Temperature: {convertTemperature(searchResult.weather.tempC, searchResult.units)}°
        {searchResult.units === 'metric' ? 'C' : 'F'}
      </p>
    </div>
  );
}
