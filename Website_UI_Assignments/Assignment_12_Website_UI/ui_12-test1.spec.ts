import { test, expect } from '@playwright/test';
 
test('Test 1 - Visit Playwright website', async ({ page }) => {
  const start = Date.now();
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
  const end = Date.now();
  console.log(`⏱️ Test 1 took ${(end - start) / 1000}s`);
});