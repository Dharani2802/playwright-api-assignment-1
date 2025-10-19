import { test, expect } from "@playwright/test";
 
test.describe.configure({ mode: "parallel" });
 
test("Run test across multiple browsers and print browser name", async ({ page, browserName }) => {
  console.log(`🧭 Running test on browser: ${browserName}`);
 
  await page.goto("https://playwright.dev/");
  await expect(page).toHaveTitle(/Playwright/);
 
  const header = await page.locator("text=Playwright enables reliable end-to-end testing");
  await expect(header).toBeVisible();
 
  console.log(`✅ Test passed on ${browserName}`);
});
