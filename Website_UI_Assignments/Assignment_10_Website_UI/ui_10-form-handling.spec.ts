import { test, expect } from "@playwright/test";
 
test("Form Handling | DemoQA", async ({ page }) => {
  // Step 1: Open the DemoQA form
  await page.goto("https://demoqa.com/automation-practice-form");
  await page.waitForLoadState("domcontentloaded");
 
  // Step 2: Fill in fields
  await page.fill("#firstName", "Dharani");
  await page.fill("#lastName", "Testing");
  await page.fill("#userEmail", "dharani@example.com");
 
  // Step 3: Select gender
  await page.locator("label[for='gender-radio-1']").click();
 
  // Step 4: Fill mobile number
  await page.fill("#userNumber", "9876543210");
 
  // Step 5: Scroll down so elements are visible
  await page.evaluate(() => window.scrollBy(0, 400));
 
  // Step 6: Select hobbies
  await page.locator("label[for='hobbies-checkbox-1']").click();
 
  // Step 7: Fill address
  await page.fill("#currentAddress", "123 Demo Street, Chennai");
 
  // Step 8: Submit form (use JS click to bypass overlays)
  await page.locator("#submit").evaluate((btn: HTMLElement) => btn.click());
 
  // Step 9: Verify confirmation modal
  const modal = page.locator("#example-modal-sizes-title-lg");
  await expect(modal).toHaveText("Thanks for submitting the form", { timeout: 15000 });
 
  // Step 10: Close the modal safely (use JS click to bypass if iframe covers)
  const closeButton = page.locator("#closeLargeModal");
  await closeButton.evaluate((btn: HTMLElement) => btn.click());
 
  // Step 11: Wait until modal is gone
  await page.waitForSelector("#example-modal-sizes-title-lg", { state: "hidden", timeout: 20000 });
  await page.waitForSelector("#example-modal-sizes-title-lg", { state: "detached", timeout: 20000 });
 
  console.log("✅ Form submitted and closed successfully!");
});