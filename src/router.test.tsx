import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { routes } from './router';
import type { CharactersResponse } from './types/character';

const data: CharactersResponse = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [
    { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: '', episode: [] },
  ],
};

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(Response.json(data))),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('routing', () => {
  it('shows the header on the main page', async () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/'] });
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'RICK & MORTY' })).toBeInTheDocument();
  });
});
