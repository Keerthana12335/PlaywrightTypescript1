//import playwright module
import { test, expect } from "@playwright/test";

//write a test
test('Handling Dropdown list in playwright',async({page}) =>{
    // Go to Url
await page.goto("https://www.facebook.com/"),{waitUntil:'domcontentloaded'};
await page.getByText(/Create new account/i).click();

    //Select dropdown using value
await page.getByLabel('Month').click();
await page.getByRole('option',{name:/Mar/i}).click();

    //Select dropdown using visibletext
//await page.getByLabel('Month').click();
await page.getByLabel('Month').and(page.getByRole('combobox')).click();
await page.getByRole('option',{name:/Oct/i}).click();

    //validate all the options
    await page.getByLabel('Month').and(page.getByRole('combobox')).click();
    await page.getByRole('option').first().waitFor({state:'visible'});
await expect (page.getByRole('option')).toHaveText(['January','February','March','April','May','June','July','August','September','October','November','December']);


})