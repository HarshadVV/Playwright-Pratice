import{test, expect} from "@playwright/test"

test("Checkbox", async ({page})=>{
    //check(): THis methods verify wheter the Checkbo is checked or not
    await page.goto("https://artoftesting.com/samplesiteforselenium")
    await page.locator("//input[@value='Automation']").check()
    await expect(page.locator("//input[@value='Automation']")).toBeChecked()

    await page.locator(".Performance").check()
    await expect(page.locator(".Performance")).toBeChecked()

    await page.locator(".Performance").uncheck()
    await expect(page.locator(".Performance")).not.toBeChecked()

    if ( await page.locator("//input[@value='Automation']").isChecked) {
        console.log("The Automation chek box was checked")
        await page.locator("//input[@value='Automation']").uncheck()
        
    }
})