import { test, expect } from '@playwright/test';
 
test('Test 2 - Visit Wikipedia', async ({ page }) => {
  const start = Date.now();
  await page.goto('https://www.wikipedia.org/');
  await expect(page.locator('text:has("Wikipedia")')).toBeVisible();
  const end = Date.now();
  console.log(`⏱️ Test 2 took ${(end - start) / 1000}s`);
});