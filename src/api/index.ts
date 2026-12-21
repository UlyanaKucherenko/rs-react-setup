import type { CharactersResponse, Character } from '../types/character';

const API_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters(page: number, search: string): Promise<CharactersResponse> {
  const response = await fetch(`${API_URL}?page=${page}&name=${encodeURIComponent(search)}`);

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const data: CharactersResponse = await response.json();
  return data;
}

export async function getCharacter(id: number): Promise<Character | null> {
  const response = await fetch(`${API_URL}/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const data: Character | null = await response.json();
  return data;
}
