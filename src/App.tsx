import { useState, useEffect, useReducer, useCallback } from 'react';
import { MainSection } from './components/MainSection/MainSection';
import { SearchBar } from './components/SearchBar/SearchBar';
import { SavedLocations } from './components/SavedLocations/SavedLocations';
import { getCityCoordinates, getWeather } from './api';
import type { Units, Status, SearchResult, WeatherData } from './types/weather';
import { savedLocationReducer } from './reducers/savedLocation';
import type { SavedLocation } from './types/savedLocation';
import { isSameLocation } from './utils/isSameLocation';
import { getLocalStorage, useLocalStorage } from './hooks/useLocalStorage';
import { SAVED_LOCATIONS_KEY } from './constants/storage';
import './App.css';

export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const [searchParams, setSearchParams] = useState<{ city: string; units: Units }>({
    city: '',
    units: 'metric',
  });

  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [savedLocations, dispatch] = useReducer(savedLocationReducer, [], () => {
    const locations = getLocalStorage<SavedLocation[]>(SAVED_LOCATIONS_KEY, []);

    if (!Array.isArray(locations)) return [];

    return locations.map((location) => ({
      ...location,
      status: location.status === 'loading' && location.weather ? 'success' : location.status,
    }));
  });

  useLocalStorage(SAVED_LOCATIONS_KEY, savedLocations);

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

  const isSaved = searchResult
    ? savedLocations.some((location) => isSameLocation(location, searchResult))
    : false;

  const handleAdd = () => {
    if (!searchResult) return;

    const savedLocation: SavedLocation = {
      id: crypto.randomUUID(),
      name: searchResult.name,
      latitude: searchResult.latitude,
      longitude: searchResult.longitude,
      units: searchResult.units,
      weather: searchResult.weather,
      status: 'success',
    };

    dispatch({ type: 'ADD', item: savedLocation });
  };

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE', id });
  };

  const handleRefresh = (id: string) => {
    dispatch({ type: 'REFRESH_START', id });
  };

  const handleRefreshSuccess = useCallback((id: string, weather: WeatherData) => {
    dispatch({ type: 'REFRESH_SUCCESS', id, weather });
  }, []);

  const handleRefreshError = useCallback((id: string, message: string) => {
    dispatch({ type: 'REFRESH_ERROR', id, error: message });
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>Weather Dashboard</h1>
        <SearchBar
          units={units}
          onUnitChange={setUnits}
          onSearch={(city: string) => setSearchParams({ city, units })}
        />
      </header>
      <main className="main">
        <MainSection
          searchResult={searchResult}
          status={status}
          error={error}
          onAdd={handleAdd}
          isSaved={isSaved}
        />
        <SavedLocations
          locations={savedLocations}
          onRemove={handleRemove}
          onRefresh={handleRefresh}
          onRefreshSuccess={handleRefreshSuccess}
          onRefreshError={handleRefreshError}
        />
      </main>
    </div>
  );
}
