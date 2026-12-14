export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface CityCoordinates {
  name: string;
  latitude: number;
  longitude: number;
}

export interface GeocodingResponse {
  results?: CityCoordinates[];
}

export interface WeatherResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

export interface WeatherData {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SearchResult {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather: WeatherData;
}
