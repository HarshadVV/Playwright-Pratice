import{test, expect} from "@playwright/test"

test("Locator using Text Function", async ({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForTimeout(3000);
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.waitForTimeout(3000);
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(3000);
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(3000);
    await page.locator("text='Sauce Labs Backpack'").click()   //Cases ensitive as we are using it in Quote 
    await page.waitForTimeout(5000);






})