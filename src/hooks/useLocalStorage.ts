import { useEffect } from 'react';

export function getLocalStorage<T>(key: string, fallback: T): T {
  try {
    const storedValue = localStorage.getItem(key);

    return storedValue ? (JSON.parse(storedValue) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useLocalStorage<T>(key: string, value: T) {
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  }, [key, value]);
}
