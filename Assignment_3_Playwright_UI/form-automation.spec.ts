import { test, expect } from "@playwright/test";
 
test.describe("UI Assignment 3 - Automation Practice Form", () => {
  test("Fill and submit the form", async ({ page }) => {
    await page.goto("https://demoqa.com/automation-practice-form", { waitUntil: "domcontentloaded" });
 
    // Fill in the form fields
    await page.fill("#firstName", "Dharani");
    await page.fill("#lastName", "K");
    await page.fill("#userEmail", "dharani@example.com");
    await page.locator('label[for="gender-radio-2"]').click(); // Female
    await page.fill("#userNumber", "9876543210");
 
    // Scroll to make hobbies visible
    await page.evaluate(() => window.scrollBy(0, 400));
    await page.waitForSelector('label[for="hobbies-checkbox-3"]', { timeout: 10000 });
    await page.click('label[for="hobbies-checkbox-3"]'); // Music
 
    // Upload picture
    const filePath = "tests/sample.png";
    await page.setInputFiles("#uploadPicture", filePath);
 
    // Address
    await page.fill("#currentAddress", "Chennai, India");
 
    // Submit form
    await page.click("#submit");
 
    // Wait for success modal
    await expect(page.locator("#example-modal-sizes-title-lg")).toBeVisible();
 
    console.log("✅ Form submitted successfully!");
  });
});
 