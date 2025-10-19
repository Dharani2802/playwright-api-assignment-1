import { test, expect } from '@playwright/test';
 
test('Basic Navigation | Wikipedia Search', async ({ page }) => {
  // Step 1: Open Wikipedia
  await page.goto('https://www.wikipedia.org/');
  await page.waitForLoadState('domcontentloaded');
 
  // Step 2: Search for “Playwright testing”
  const searchBox = page.locator('input[name="search"]');
  await searchBox.waitFor({ state: 'visible', timeout: 15000 });
  await searchBox.fill('Playwright testing');
  await searchBox.press('Enter');
 
  // Step 3: Wait for search results or article
  await page.waitForSelector('#firstHeading', { timeout: 20000 });
  const headingText = await page.locator('#firstHeading').innerText();
 
  // Step 4: Handle both cases
  if (headingText.includes('Search results')) {
    // Search results page → check that at least one result mentions Playwright
    const resultsText = await page.locator('#mw-content-text').innerText();
    expect(resultsText).toContain('Playwright');
  } else {
    // Direct article page → heading should contain Playwright
    expect(headingText).toContain('Playwright');
  }
});