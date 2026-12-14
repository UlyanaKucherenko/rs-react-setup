import { useState, useEffect } from 'react';
import { getCityCoordinates, getWeather } from '../api';
import type { Status, SearchResult, Units } from '../types/weather';

interface SearchParams {
  city: string;
  units: Units;
}

export const useWeatherSearch = (searchParams: SearchParams) => {
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!searchParams.city) return;

    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchWeather() {
      try {
        setSearchResult(null);
        setError(null);
        setStatus('loading');

        const coordinates = await getCityCoordinates(searchParams.city, signal);

        if (!coordinates) {
          setError('City not found');
          setStatus('error');
          return;
        }

        const weatherInfo = await getWeather(
          coordinates.latitude,
          coordinates.longitude,
          searchParams.units,
          signal,
        );

        setSearchResult({
          name: coordinates.name,
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          units: searchParams.units,
          weather: weatherInfo,
        });

        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        setError('Error fetching weather');
        setStatus('error');
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [searchParams]);

  return { searchResult, status, error };
};
