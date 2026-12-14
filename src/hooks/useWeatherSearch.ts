import { useState, useEffect } from 'react';
import type { Status, SearchResult, Units } from '../types/weather';
import { fetchCityWeather } from '../services/fetchCityWeather';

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

    async function fetchWeather() {
      try {
        setSearchResult(null);
        setError(null);
        setStatus('loading');

        const result = await fetchCityWeather(
          searchParams.city,
          searchParams.units,
          controller.signal,
        );

        if (!result) {
          setError('City not found');
          setStatus('error');
          return;
        }

        setSearchResult(result);
        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;

        setError('Error fetching weather');
        setStatus('error');
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [searchParams]);

  return { searchResult, status, error };
};
