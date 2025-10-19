import { test, expect } from "@playwright/test";
 
test("Assertions on URL and Title", async ({ page }) => {
  // Step 1: Navigate to GitHub
  await page.goto("https://github.com/");
 
  // Step 2: Click on the "Sign in" link
  await page.getByRole("link", { name: "Sign in" }).click();
 
  // Step 3: Assert that the URL contains 'login'
  await expect(page).toHaveURL(/.*login.*/);
 
  // Step 4: Assert that the title contains 'Sign in'
  await expect(page).toHaveTitle(/Sign in/);
});
