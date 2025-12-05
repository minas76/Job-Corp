import { test, expect } from '@playwright/test';

test('onboarding form flow', async ({ page }) => {
  await page.goto('http://localhost:8080/onboarding/');
  await page.fill('input[name="name"]', 'Test Student');
  await page.fill('input[name="email"]', 'student@njit.edu');
  await page.click('button[type="submit"]');
  await expect(page.locator('#onboard-result')).toContainText('Thanks Test Student');
});
