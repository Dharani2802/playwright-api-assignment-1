import { test, expect } from '@playwright/test';
import fs from 'fs';
 
test('Conditional screenshot on Flipkart search results', async ({ page }) => {
  // Step 1: Visit Flipkart
  await page.goto('https://www.flipkart.com', { waitUntil: 'domcontentloaded' });
 
  // Step 2: Close login popup if it appears
  try {
    const closeBtn = page.locator('button:has-text("✕")');
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
    }
  } catch (err) {
    console.log('No login popup found, continuing...');
  }
 
  // Step 3: Search for “Mobile”
  const searchBox = page.locator('input[name="q"]');
  await searchBox.fill('Mobile');
  await searchBox.press('Enter');
 
  // Step 4: Wait for search results to load
  await page.waitForSelector('div._75nlfW'); // product container
  const results = await page.locator('div._75nlfW').count();
  console.log(`🔍 Number of results found: ${results}`);
 
  // Step 5: Conditional screenshot logic
  if (results > 10) {
    await page.screenshot({ path: 'flipkart_fullpage.png', fullPage: true });
    console.log('✅ Full-page screenshot captured (flipkart_fullpage.png)');
    expect(fs.existsSync('flipkart_fullpage.png')).toBeTruthy();
  } else {
    await searchBox.screenshot({ path: 'flipkart_searchbox.png' });
    console.log('⚠️ Less than 10 results — search box screenshot captured (flipkart_searchbox.png)');
    expect(fs.existsSync('flipkart_searchbox.png')).toBeTruthy();
  }
});
