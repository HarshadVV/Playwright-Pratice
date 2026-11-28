import{test, expect} from "@playwright/test"

test("Get By Test", async({page})=>{
   await page.goto("https://www.bluestone.com/")
   await page.locator("span.b3wTlE").click()
   await page.getByTitle("Search for Products, Brands and More").first().click()
})