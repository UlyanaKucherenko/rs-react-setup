import { expect, test } from '@playwright/test';
import { mockApi } from './utils';

test('opens and closes character details', async ({ page }) => {
  await mockApi(page);
  await page.goto('/?page=1');

  await page.getByRole('link', { name: 'Rick Sanchez' }).click();
  await expect(page).toHaveURL(/\/character\/1\?page=1/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('link', { name: 'Close details' }).click();
  await expect(page).not.toHaveURL(/character/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeHidden();
});
