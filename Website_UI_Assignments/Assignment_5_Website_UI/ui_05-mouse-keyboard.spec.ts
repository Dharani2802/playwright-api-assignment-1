import { test, expect } from '@playwright/test';
 
test('Mouse and Keyboard Actions', async ({ page }) => {
  // Step 1: Open the page
  await page.goto('https://demoqa.com/dragabble');
 
  // Step 2: Perform drag and drop
  const dragBox = page.locator('#dragBox');
  const targetArea = page.locator('#simpleDropContainer');
  await dragBox.hover();
  await page.mouse.down();
  await page.mouse.move(400, 400);
  await page.mouse.up();
 
  // Step 3: Go to text box page for keyboard actions
  await page.goto('https://demoqa.com/text-box');
  const inputField = page.locator('#userName');
 
  // Step 4: Type text into the input
  await inputField.fill('');
  await inputField.type('Playwright Automation');
 
  // Step 5: Select all text (Ctrl+A) and delete (Backspace)
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
 
  // Step 6: Verify the field is cleared
  await expect(inputField).toHaveValue('');
});