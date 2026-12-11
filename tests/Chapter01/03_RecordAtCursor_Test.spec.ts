//import playwright module
import { test, expect } from "@playwright/test";

//write a test
test("Record at cursor test", async ({ page }) => {
  
  //Go to URL
  await page.goto("https://www.youtube.com/");

  //Search with keywords
   await page.getByRole("combobox", { name: "Search" }).fill("playwright by testers talk");
  await page.getByRole("combobox", { name: "Search" }).press("Enter");
  
  // //click on playlist
   await page.getByRole("link", { name:/playwright by testers talk/i}).first().click();

  // //validate web page title
   await expect(page).toHaveTitle(/playwright by testers talk/i);

await expect(page.getByRole('link', { name: /#1 Playwright Tutorial Full Course/i }).first()).toBeVisible();
await expect(page.getByRole('link', { name: /#2 Playwright API Testing/i }).first()).toBeVisible();
await expect(page.locator("#playlist")).toContainText(/#1 Playwright Tutorial Full Course 2026` | Playwright Testing Tutorial/i);
await expect(page.locator("#playlist")).toContainText(/#2 Playwright API Testing Tutorial Crash Course 2024/i);


});
