import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await test.step('Navigating to URL',async() =>{
        await page.goto('https://github.com/');
await page.getByRole('link', { name: 'Sign in' }).click();
        });
await test.step('enter username & password',async()=>{        

await page.getByRole('textbox', { name: 'Username or email address' }).fill('testerstalk');
await page.getByText('Password Forgot password?').click();
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('123456789');
});

await test.step('click on sign in', async()=>{
await page.getByRole('button', { name: 'Sign in', exact: true }).click();});

await test.step('validate error message',async()=>{  
await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');});
await page.getByRole('main').click();
});