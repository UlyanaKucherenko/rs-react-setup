import type { Status, Units, WeatherData } from '../../types/weather';
import { convertTemperature } from '../../utils/convertTemperature';
interface MainSectionProps {
  cityName: string;
  units: Units;
  weatherCity: WeatherData | null;
  status: Status;
  error: string | null;
}

export function MainSection({ cityName, units, weatherCity, status, error }: MainSectionProps) {
  return (
    <section className="main-section">
      {status === 'loading' && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {weatherCity && (
        <div>
          <h2>{cityName}</h2>
          <p>
            Temperature: {convertTemperature(weatherCity.tempC, units)}°
            {units === 'metric' ? 'C' : 'F'}
          </p>
        </div>
      )}
    </section>
  );
}
