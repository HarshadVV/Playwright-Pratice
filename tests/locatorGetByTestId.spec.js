import{test} from "@playwright/test"

test("Test By ID Locator",async({page})=>{
  await page.goto("https://www.saucedemo.com/")
  await page.getByTestId("username").fill("Test@gmail.com")
})