import { test, expect } from '@playwright/test';
 
test('Test 3 - Visit DemoQA', async ({ page }) => {
  const start = Date.now();
  await page.goto('https://demoqa.com/');
  await expect(page.locator('text=Demo QA')).toBeVisible();
  const end = Date.now();
  console.log(`⏱️ Test 3 took ${(end - start) / 1000}s`);
});