import { test, expect } from '@playwright/test';
 
test('Multi-Page Handling - open new tab and validate text', async ({ browser }) => {
  // Step 1: Create context and open main page
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://demoqa.com/browser-windows');
 
  // Step 2: Click button that opens new tab
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('#tabButton')
  ]);
 
  // Step 3: Wait for the new page to load
  await newPage.waitForLoadState('domcontentloaded');
 
  // Step 4: Validate text in new tab
  const heading = newPage.locator('#sampleHeading');
  await expect(heading).toHaveText('This is a sample page');
 
  // Step 5: Close new tab and return to main
  await newPage.close();
  await page.bringToFront();
 
  await context.close();
});