//import playwright module
import { test, expect } from "@playwright/test";

//write a test
test('Capture screenshot in playwright', async ({ page }) => {
  
  //Go to URL
  await page.goto('https://www.youtube.com/@testerstalk');

  //Element screenshot

await page.locator('#page-header-container').screenshot({path: './screenshot/ElementScreenshot.png'})

  //Page screenshot

await page.screenshot({path: './screenshot/PageScreenshot.png'})

await page.screenshot({path: './screenshot/FullScreenshot.png', fullPage:true}) //Full page screenshot
  
});
