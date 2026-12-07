// import{test, expect} from '@playwright/test'

// test("Handle iFrame with Name", async ({ page }) => {

//     await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form")
//     //await page.frame("iframeResult").locator("#fname").fill("Test Automation")  OR

//     const frameValue= page.frame("iframeResult")
//     await frameValue.locator("#fname").fill("Test Automation")
// })

// test("Handle iFrame with URL", async ({ page }) => {
    
//     await page.goto("https://www.w3schools.com/html/html_iframe.asp")
//     const frameVar = page.frame({url:'https://www.w3schools.com/html/default.asp'})
//     await frameVar.getByRole('button', { name: 'Button to open search field' }).click();
//     await frameVar.getByRole('textbox', { name: 'Search field' }).fill('demo testt');
// })

// test("Handle iFrame with frameLocatorMethod", async ({ page }) => {
//     await page.setViewportSize({ width: 1440, height: 900 });
//     await page.goto("https://www.w3schools.com/html/html_iframe.asp")
//     const frameVar1 = page.frameLocator("[title='W3Schools HTML Tutorial']")
//     const searchButton = frame.getByRole("button", {name: "Button to open search field" })
//     await expect(searchButton).toBeVisible();
//     await searchButton.click()
//     await frameVar1.getByRole('textbox', { name: 'Search field' }).fill('Frame Locator value');
// }) 