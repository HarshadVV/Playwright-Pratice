import{test, expect} from "@playwright/test"

test("Alt Text Locator" , async ({page})=>{
 await page.goto("https://www.automationtestinginsider.com/p/blog-page.html")

 await page.waitForTimeout(5000);
 await page.getByAltText("Automation Testing Insider").first().click()


})