import { useEffect } from 'react';
import { getWeather } from '../api';
import type { SavedLocation } from '../types/savedLocation';
import type { WeatherData } from '../types/weather';

interface UseWeatherRefreshParams {
  location: SavedLocation;
  onRefreshSuccess: (id: string, weather: WeatherData) => void;
  onRefreshError: (id: string, message: string) => void;
}

export const useWeatherRefresh = ({
  location,
  onRefreshSuccess,
  onRefreshError,
}: UseWeatherRefreshParams): void => {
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

        onRefreshError(location.id, "Couldn't update weather");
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
};
