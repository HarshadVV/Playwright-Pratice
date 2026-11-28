import{test as baseTest} from "@playwright/test"

export const test=baseTest.extend({
    loginPage: async ({ page }, use) => {
    const loginPage = undefined;   // no ": LoginPage" here
     //Login
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@id='user-name']").fill("standard_user")
    await page.locator("//input[@id='password']").fill("secret_sauce")
    await page.locator("//input[@id='login-button']").click()

    await use(loginPage);

    //Logout
    await page.getByText("Open Menu").click()
    await page.getByText("Logout").click()
    console.log("logout done")
  }
  
})
export{expect} from "@playwright/test"

