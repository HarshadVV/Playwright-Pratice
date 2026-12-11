import {test} from "@playwright/test"
test("Xpath testing", async ({page})=>{
 await page.goto("https://client.artistydev.katdev.com/auth/login")
 await page.locator(`//span[normalize-space()='Email Address']`);

 await page.close()

})