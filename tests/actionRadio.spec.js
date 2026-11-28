import{test, expect} from "@playwright/test"

test("Handle Radio button", async({page})=>{
    
    await page.goto("https://artoftesting.com/samplesiteforselenium")
    const maleRadio = await page.locator('#male')
    await maleRadio.check()
    await expect(maleRadio).toBeChecked

    const femaleRadio = await page.locator('#female')
    await femaleRadio.check()
    await expect(maleRadio).not.toBeChecked()
    
   
})
