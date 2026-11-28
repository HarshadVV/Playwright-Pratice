import{test, expect} from "@playwright/test"

test("Locator using Text Function", async ({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForTimeout(3000);
    await page.locator("data-test=username").fill('standard_user')  //Here with direct assign the property vaalue
    await page.waitForTimeout(3000);
    await page.locator("id=password").fill('secret_sauce')
    await page.waitForTimeout(3000);
    await page.locator("id=login-button").click()
    await page.waitForTimeout(3000);
    await page.locator("text='Sauce Labs Backpack'").click()   
    await page.waitForTimeout(5000);
})