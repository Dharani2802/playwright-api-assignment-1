import { test, expect } from '@playwright/test';
 
test('Select dropdown option and multiple checkboxes', async ({ page }) => {
  // Step 1: Visit the page
  await page.goto('https://demoqa.com/select-menu');
 
  // Step 2: Select an option from dropdown (Purple)
  const dropdown = page.locator('#oldSelectMenu');
  await dropdown.selectOption({ label: 'Purple' }); // Selecting visible text
  await expect(dropdown).toHaveValue('4'); // 'Purple' has value = 4
 
  // Step 3: Visit practice form page for checkboxes
  await page.goto('https://demoqa.com/automation-practice-form');
 
  // Step 4: Tick multiple checkboxes
  const sportsCheckbox = page.locator('#hobbies-checkbox-1');
  const readingCheckbox = page.locator('#hobbies-checkbox-2');
  const musicCheckbox = page.locator('#hobbies-checkbox-3');
 
  await page.locator('label[for="hobbies-checkbox-1"]').click();
  await page.locator('label[for="hobbies-checkbox-2"]').click();
  await page.locator('label[for="hobbies-checkbox-3"]').click();
 
  // Step 5: Assert that the inputs are checked
  await expect(sportsCheckbox).toBeChecked();
  await expect(readingCheckbox).toBeChecked();
  await expect(musicCheckbox).toBeChecked();
});
 