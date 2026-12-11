import{test, expect} from "@playwright/test"

test("Successful Login" ,async ({page})=>{
 await page.goto("https://www.saucedemo.com/")
 await page.locator("//input[@placeholder='Username']").fill("standard_user")
 await page.locator("//input[@id='password']").fill("secret_sauce")
 await page.locator("input#login-button").click()
 await expect(page.locator("div#shopping_cart_container")).toBeVisible()

})

// test("unsuccessful Login" ,async ({page})=>{
//  await page.goto("https://www.saucedemo.com/")
//  await page.locator("//input[@placeholder='Username']").fill("standard_user")
//  await page.locator("//input[@id='password']").fill("secret_sauce123")
//  await page.locator("input#login-button").click()
//  await expect(page.locator("div#shopping_cart_container")).toBeVisible()

// })