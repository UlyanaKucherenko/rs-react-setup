import type { Page } from '@playwright/test';
import type { Character, CharactersResponse } from '../src/types/character';

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: '',
  episode: ['episode 1', 'episode 2'],
};

const morty: Character = { ...rick, id: 2, name: 'Morty Smith' };

const page1: CharactersResponse = {
  info: { count: 2, pages: 2, next: 'next', prev: null },
  results: [rick],
};

const page2: CharactersResponse = {
  info: { count: 2, pages: 2, next: null, prev: 'prev' },
  results: [morty],
};

export async function mockApi(page: Page) {
  await page.route('**/api/character**', (route) => {
    const url = route.request().url();
    if (url.includes('/character/1')) return route.fulfill({ json: rick });
    if (url.includes('page=2')) return route.fulfill({ json: page2 });
    return route.fulfill({ json: page1 });
  });
}
