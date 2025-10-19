import { test, expect } from '@playwright/test';
 
test('Handle Alerts and Popups', async ({ page }) => {
  // Step 1: Go to the alerts demo page
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
 
  // Step 2: Handle normal alert → Accept
  page.once('dialog', async dialog => {
    console.log('Alert message:', dialog.message());
    await dialog.accept();
  });
  await page.click('text=Click for JS Alert');
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
 
  // Step 3: Handle confirm → Dismiss
  page.once('dialog', async dialog => {
    console.log('Confirm message:', dialog.message());
    await dialog.dismiss();
  });
  await page.click('text=Click for JS Confirm');
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
 
  // Step 4: Handle prompt → Enter text and verify
  page.once('dialog', async dialog => {
    console.log('Prompt message:', dialog.message());
    await dialog.accept('Playwright Test');
  });
  await page.click('text=Click for JS Prompt');
  await expect(page.locator('#result')).toHaveText('You entered: Playwright Test');
});
 