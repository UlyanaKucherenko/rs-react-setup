export interface CharactersInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  image: string;
  episode: string[];
}

export interface CharactersResponse {
  info: CharactersInfo;
  results: Character[];
}
