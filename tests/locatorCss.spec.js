import {test} from "@playwright/test"
test("Locator Testing", async ({page})=>{

    await page.goto("https://www.saucedemo.com/")

    await page.locator("input#user-name").fill("harshad@yopmail.com")  //using id css selector
    await page.locator("input[id='password']").fill("Pass@123")       //using  attribute name and Attribute value   
    await page.locator("input.submit-button").click()                  //using class css selector
}
)