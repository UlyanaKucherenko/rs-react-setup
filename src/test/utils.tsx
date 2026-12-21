import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, vi } from 'vitest';
import { routes } from '../router';
import type { Character, CharactersResponse } from '../types/character';

export const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'src image',
  episode: ['episode 1', 'episode 2'],
};

export const morty: Character = { ...rick, id: 2, name: 'Morty Smith' };

const page1: CharactersResponse = {
  info: { count: 5, pages: 2, next: 'link next-page', prev: null },
  results: [rick],
};

const page2: CharactersResponse = {
  info: { count: 5, pages: 2, next: null, prev: 'link prev-page' },
  results: [morty],
};

function mockServer(url: string): Response {
  if (url.includes('/character/1')) return Response.json(rick);
  if (url.includes('name=abc'))
    return Response.json({ error: 'There is nothing here' }, { status: 404 });
  if (url.includes('page=2')) return Response.json(page2);
  return Response.json(page1);
}

export function setupMockServer() {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => Promise.resolve(mockServer(url))),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });
}

export function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}
