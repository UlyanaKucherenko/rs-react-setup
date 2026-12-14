export interface Coordinates {
  latitude: number;
  longitude: number;
}

export function isSameLocation(first: Coordinates, second: Coordinates): boolean {
  return first.latitude === second.latitude && first.longitude === second.longitude;
}
