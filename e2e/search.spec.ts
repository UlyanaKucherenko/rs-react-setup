import { expect, test } from '@playwright/test';
import { mockApi } from './utils';

test('resets the page on search and keeps the search after reload', async ({ page }) => {
  await mockApi(page);
  await page.goto('/?page=2');

  const searchBox = page.getByRole('searchbox', { name: 'Search by name' });
  await searchBox.fill('rick');
  await searchBox.press('Enter');

  await expect(page).toHaveURL(/search=rick/u);
  await expect(page).toHaveURL(/page=1/u);

  await page.reload();
  await expect(searchBox).toHaveValue('rick');
});
