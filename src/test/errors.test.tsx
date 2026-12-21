import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderAt, setupMockServer } from './utils';

setupMockServer();

describe('errors', () => {
  it('shows an error message when the server fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(null, { status: 500 }))),
    );

    renderAt('/?page=1');

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/could not load the characters/iu);
    expect(alert).toHaveTextContent('Request failed: 500');
    expect(screen.getByRole('heading', { name: 'RICK & MORTY' })).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown address', async () => {
    renderAt('/unknown');

    expect(await screen.findByText('Page not found')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'RICK & MORTY' })).toBeInTheDocument();
  });
});
