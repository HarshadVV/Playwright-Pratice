import {test} from "@playwright/test"
test("Locator Testing", async ({page})=>{

    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.waitForTimeout(5000);
    await page.getByLabel("Username").fill("student")
}
)