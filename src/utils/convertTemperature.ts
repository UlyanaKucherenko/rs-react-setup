import type { Units } from '../types/weather';

export function convertTemperature(tempC: number, units: Units): number {
  if (units === 'imperial') {
    return Math.round((tempC * 9) / 5 + 32);
  }

  return Math.round(tempC);
}
