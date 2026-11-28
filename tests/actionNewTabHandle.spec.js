import{test, expect} from "@playwright/test"

test("New Page Handling", async({context})=>{
   const page= await context.newPage()
   await page.goto("https://demoqa.com/browser-windows")
   await expect(page).toHaveTitle("demosite")
   const pagePromise=context.waitForEvent("page")
   await page.locator("#tabButton").click()
   const newPage= await pagePromise
  console.log(newPage.url)
    
})  