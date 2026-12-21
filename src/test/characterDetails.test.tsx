import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt, setupMockServer } from './utils';

setupMockServer();

describe('Character details', () => {
  it('shows character details', async () => {
    renderAt('/character/1?page=1');

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Alive - Human')).toBeInTheDocument();
  });

  it('shows "Character not found" for an invalid id', async () => {
    renderAt('/character/abc?page=1');

    expect(await screen.findByText('Character not found')).toBeInTheDocument();
  });
});
