import{test, expect} from "@playwright/test"

test("Text Locaotr", async({page})=>{
 await page.goto("https://practicetestautomation.com/practice-test-login/")
 let pageText=await page.getByText('Test login').textContent()

 console.log(pageText)

 //console.log(await page.getByText('Test login').textContent())
})