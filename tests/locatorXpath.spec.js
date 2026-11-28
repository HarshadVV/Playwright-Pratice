import {test} from "@playwright/test"
test("Xpath testing", async ({page})=>{
 await page.goto("https://client.artistydev.katdev.com/auth/login")
 await page.locator("//input[@id='login-email']").fill("harshad@yopmail.com")
 await page.locator("//input[@id='password']").fill("Pass@123")
 await page.locator("//span[.='Sign In']").click()
 await page.close()

})