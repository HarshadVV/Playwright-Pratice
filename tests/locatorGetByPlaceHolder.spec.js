import{test, expect} from "@playwright/test"

test("Placeholder Locator", async ({page})=>{
    await page.goto("https://client-staging.artisty.io/auth/login")
    await page.getByPlaceholder('Enter your email address').fill("harshad@yopmail.com")
    await page.getByPlaceholder("Enter your email address").fill("Pass@123")


})