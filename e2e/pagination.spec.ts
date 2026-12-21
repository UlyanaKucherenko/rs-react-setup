import { expect, test } from '@playwright/test';
import { mockApi } from './utils';

test('goes to the next page', async ({ page }) => {
  await mockApi(page);
  await page.goto('/?page=1');
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await page.getByRole('link', { name: 'Next' }).click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByText('Page 2 of 2')).toBeVisible();
  await expect(page.getByText('Morty Smith')).toBeVisible();
});
