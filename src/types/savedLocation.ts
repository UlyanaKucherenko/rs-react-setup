import type { Units, Status, WeatherData } from './weather';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: WeatherData;
  status: Status;
  error?: string;
}
export type SavedLocationAction =
  | { type: 'ADD'; item: SavedLocation }
  | { type: 'REMOVE'; id: string }
  | { type: 'REFRESH_START'; id: string }
  | { type: 'REFRESH_SUCCESS'; id: string; weather: WeatherData }
  | { type: 'REFRESH_ERROR'; id: string; error: string };
