import type { SavedLocation, SavedLocationAction } from '../types/savedLocation';

export function savedLocationReducer(
  state: SavedLocation[],
  action: SavedLocationAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD': {
      const isDuplicate = state.some(
        (item) =>
          item.latitude === action.item.latitude && item.longitude === action.item.longitude,
      );

      if (isDuplicate) {
        return state;
      }

      return [...state, action.item];
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id);
    case 'REFRESH_START':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'loading', error: undefined } : item,
      );
    case 'REFRESH_SUCCESS':
      return state.map((item) =>
        item.id === action.id
          ? { ...item, status: 'success', error: undefined, weather: action.weather }
          : item,
      );

    case 'REFRESH_ERROR':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'error', error: action.error } : item,
      );

    default:
      return state;
  }
}
