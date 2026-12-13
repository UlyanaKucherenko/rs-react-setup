import type {
  CityCoordinates,
  GeocodingResponse,
  WeatherData,
  WeatherResponse,
} from '../types/weather';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export async function getCityCoordinates(
  city: string,
  signal: AbortSignal,
): Promise<CityCoordinates | null> {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Error fetching city coordinates');
  }

  const data: GeocodingResponse = await response.json();

  return data.results?.[0] ?? null;
}

export async function getWeather(
  latitude: number,
  longitude: number,
  signal: AbortSignal,
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: 'celsius',
  });

  const response = await fetch(`${WEATHER_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Error fetching weather');
  }

  const data: WeatherResponse = await response.json();

  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
