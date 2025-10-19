import { test, expect } from '@playwright/test';
 
test('Waits & Auto-waiting - Dynamic Loading', async ({ page }) => {
  // Step 1: Visit the page
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
 
  // Step 2: Click Start button
  await page.click('button'); // The only button on the page
 
  // Step 3: Wait for the element to appear
  await page.waitForSelector('#finish', { state: 'visible' });
 
  // Step 4: Assert that the text is displayed
  const resultText = await page.textContent('#finish');
  await expect(resultText).toContain('Hello World!');
});
