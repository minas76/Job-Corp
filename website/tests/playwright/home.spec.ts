import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('http://localhost:8080');
  await expect(page).toHaveTitle(/NJIT Job Club/);
  await expect(page.locator('text=Start Onboarding')).toBeVisible();
});
