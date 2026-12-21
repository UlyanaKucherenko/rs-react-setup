import { expect, test } from '@playwright/test';

test('shows the 404 page for an unknown address', async ({ page }) => {
  await page.goto('/some/unknown');

  await expect(page.getByText('Page not found')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'RICK & MORTY' })).toBeVisible();
});
