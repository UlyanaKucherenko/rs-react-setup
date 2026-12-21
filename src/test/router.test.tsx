import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderAt, setupMockServer } from './utils';

setupMockServer();

describe('routing', () => {
  it('shows the header on the main page', async () => {
    renderAt('/');

    expect(await screen.findByRole('heading', { name: 'RICK & MORTY' })).toBeInTheDocument();
  });

  it('opens the about page from the nav menu', async () => {
    const user = userEvent.setup();
    renderAt('/?page=1');
    await screen.findByText('Rick Sanchez');

    await user.click(screen.getByRole('link', { name: 'About' }));

    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.queryByText('Rick Sanchez')).not.toBeInTheDocument();
  });

  it('opens the characters list from the menu', async () => {
    const user = userEvent.setup();
    renderAt('/about');
    await screen.findByRole('heading', { name: 'About' });

    await user.click(screen.getByRole('link', { name: 'Characters' }));

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('shows "Nothing found" when the search has no results', async () => {
    renderAt('/?search=abc&page=1');

    expect(await screen.findByText('Nothing found for "abc"')).toBeInTheDocument();
  });
});
