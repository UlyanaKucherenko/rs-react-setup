import { getCityCoordinates, getWeather } from '../api';
import type { SearchResult, Units } from '../types/weather';

export async function fetchCityWeather(
  city: string,
  units: Units,
  signal: AbortSignal,
): Promise<SearchResult | null> {
  const coordinates = await getCityCoordinates(city, signal);

  if (!coordinates) return null;

  const weather = await getWeather(coordinates.latitude, coordinates.longitude, units, signal);

  return {
    name: coordinates.name,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
    units,
    weather,
  };
}
