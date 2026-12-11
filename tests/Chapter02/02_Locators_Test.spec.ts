//import playwright module
import { test, expect } from "@playwright/test";

//write a test
test("Locators in playwright", async ({ page }) => {

//Go to URl
//await page.goto('https://github.com/bakkappaN');

//getByRole
//await page.getByRole('link',{name : 'Sign in'}).click();

//getByLable
//await page.getByLabel('Homepage', { exact : true }).first().click()

//GetByAltText
//await page.getByAltText("View BakkappaN's full-sized avatar").click();

//GetByTestId -->they have common ID stored in playwright.config.ts ( testIdAttribute:'data-tab-item',)
//await page.getByTestId('repositories').first().click();
//await page.getByTestId('projects').first().click();
//await page.getByTestId('packages').first().click();

//GetByText
//await page.getByText("Sign up").click();

//GetByPlaceholder, xpath, CSSSelectors
//await page.goto('https://www.youtube.com/');
//await page.getByPlaceholder('Search').fill('Tester talk');
// await page.locator('//input[@name="search_query"]').fill('testers talk');  xpath
//await page.locator('input[name="search_query"]').first().fill('testers talk');  //css

//GetByTitle
await page.goto('https://www.google.com');
await page.getByTitle('search').fill('playwright by testers talk');


});

