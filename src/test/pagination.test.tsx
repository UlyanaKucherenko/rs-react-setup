import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderAt, setupMockServer } from './utils';

setupMockServer();

describe('pagination', () => {
  it('goes to the next page', async () => {
    const user = userEvent.setup();
    renderAt('/?page=1');
    await screen.findByText('Rick Sanchez');

    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();

    await user.click(screen.getByRole('link', { name: 'Next' }));

    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
  });
});
