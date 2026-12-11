//import playwright module
import { test, expect } from "@playwright/test";

//write a test
test("My First Playwright Typescript Test", async ({ page }) => {
  
  //Go to URL
  await page.goto("https://www.youtube.com/");

  //Search with keywords
   await page.getByRole("combobox", { name: "Search" }).fill("playwright by testers talk");
  await page.getByRole("combobox", { name: "Search" }).press("Enter");
  
   //click on playlist
   await page.getByRole("link", { name:/playwright by testers talk/i}).first().click();
   await page.waitForLoadState('networkidle');

  //validate web page title
  console.log("ACTUAL TITLE", await page.title());
   await expect(page).toHaveTitle(/playwright by testers talk/i, {timeout: 10000});
});
