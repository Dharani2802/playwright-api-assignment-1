import { test, expect } from '@playwright/test';
 
test.describe('Website UI Assignment 1 - Advanced Locators', () => {
 
  test('Verify login page elements and login functionality', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
 
    // Verify username, password fields, and login button
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();
 
    // Enter valid credentials and click login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
 
    // Verify that user navigates to products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');
  });
 
});