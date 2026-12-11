//import playwright module
import { test, expect } from "@playwright/test";


test.beforeAll(async()=>{
    console.log('Running before all tests...')
})


test.beforeEach(async({page})=>{
    console.log('Running before each tests...');
    await page.goto("https://www.youtube.com/"),{waitUntil:'domcontentloaded'};
})

test.afterEach(async()=>{
    console.log('Running after each tests...')
})
test.afterAll(async()=>{
    console.log('Running after all tests...')
})

//write a test
test('Test 1', async ({ page }) => {
  
  //Go to URL
 // await page.goto("https://www.youtube.com/"),{waitUntil:'domcontentloaded'};

  //Search with keywords
   await page.getByRole("combobox", { name: "Search" }).fill("playwright by testers talk");
  await page.getByRole("combobox", { name: "Search" }).press("Enter");
  
   //click on playlist
   await page.getByRole("link", { name:/playwright by testers talk/i}).first().click();
   //await page.waitForLoadState('networkidle');

  //validate web page title
  console.log("ACTUAL TITLE", await page.title());
   await expect(page).toHaveTitle(/playwright by testers talk/i, {timeout: 10000});
});

//write a test
test('Test 2', async ({ page }) => {
  
  //Go to URL
  //await page.goto("https://www.youtube.com/"),{waitUntil:'domcontentloaded'};

  //Search with keywords
   await page.getByRole("combobox", { name: "Search" }).fill("playwright by testers talk");
  await page.getByRole("combobox", { name: "Search" }).press("Enter");
  
   //click on playlist
   await page.getByRole("link", { name:/playwright by testers talk/i}).first().click();
  // await page.waitForLoadState('networkidle');

  //validate web page title
  console.log("ACTUAL TITLE", await page.title());
   await expect(page).toHaveTitle(/playwright by testers talk/i, {timeout: 20000});
});
