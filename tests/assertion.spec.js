import{test, expect} from "@playwright/test"
test("Asertion Practice", async ({page})=>{
    await page.goto("https://www.saucedemo.com/")
    
    await expect(page.getByTestId('login-button')).toHaveCount(1) //To check specific number of element are present on the page or not
    await expect(page.getByTestId('login-button')).toBeEnabled()//To check if element is enabled or not
   // await expect(page.getByTestId('login-button')).toBeDisabled//To check if element is disabled or not
    await expect(page.getByTestId('login-button')).toBeVisible() //To check if an elemt is visble ornot
  //await expect(page.getByTestId('login-button')).toBeHidden() //To check if an element is hidden or not
   await expect(page.getByTestId('login-button')).toHaveText("Login") //To Check the element hve specififed text or not
   await expect(page.getByTestId('login-button')).toHaveAttribute('type','submit') //To check if element have specified value of attribute
   await expect(page.getByTestId('login-button')).toHaveId('login-button') //To check if element has specified value of id
   await expect(page.getByTestId('login-button')).toHaveClass('submit-button btn_action') //To check if the speciifed element has specififed class value
   await expect(page).toHaveURL('https://www.saucedemo.com/') //To check if the page has specififed URL o not
   await expect(page).toHaveTitle('Swag Labs') //To check if the page has specified title or not


   //Non Retrying Assertions
    expect(5).toBe(5)
    expect(5).toBeLessThan(10)

   //Negative Matchers: We expect the opposite to be true by adding '.not' to the front of matcher
   await expect(page).not.toHaveTitle('Google') 

   //Custom Error mssage:To specifythe cudtom error message as a second argument to expect function
   //await expect(page,"THis is error").not.toHaveTitle("Swag Labs")

   //Soft assertion:By default failed assertion will terminate test execution
   //Playwright support soft assertion.failed soft assetion do not terminate test execution but mark test ass failed
   await expect.soft(page.getByTestId('login-button')).toBeDisabled
   console.log(`Soft assertion executed`)
   




})