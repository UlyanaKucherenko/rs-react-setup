export type WeatherIconName = 'sunny' | 'rainy' | 'cloudy';

export function getWeatherIcon(code: number): WeatherIconName {
  if (code === 0 || code === 1) return 'sunny';

  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)) {
    return 'rainy';
  }

  return 'cloudy';
}
