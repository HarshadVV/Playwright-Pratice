import{test, expect} from "@playwright/test"

test("Single Select Dropdown with visisble text or value", async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium")
    await page.locator("#testingDropdown").selectOption("Database Testing")
})

test("Single Select Dropdown with label", async({page})=>{
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label")
    await page.frameLocator('iframe[name="iframeResult"]').getByLabel('Choose a car:').selectOption("Mercedes")

})

test("Single Select Dropdown using value and value attribute", async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium")
    await page.locator("#testingDropdown").selectOption({value:'Manual'})
})

test("Single Select Dropdown with Label", async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium")
    await page.locator("#testingDropdown").selectOption({label:'Database Testing'})
})

test("Single Select Dropdown with index", async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium")
    await page.locator("#testingDropdown").selectOption({index:2})
})