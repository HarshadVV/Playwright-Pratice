import { test, expect } from "@playwright/test"

test("Fill Method", async ({ page }) => {

    await page.goto("https://ultimateqa.com/filling-out-forms/")
    await page.locator('#et_pb_contact_name_0').fill("Harshad")
    await page.locator('#et_pb_contact_message_0').fill("Good Morning")



})

test("Press Sequentially", async ({ page }) => {
    await page.goto("https://www.google.com/")
    await page.locator("#ti6dpd").pressSequentially("chat", { delay: 900 })
    // await page.locator("#ti6dpd").press("ArrowDown+ArrowDown+ArrowDown")
    // await page.locator("#ti6dpd").press("Enter")
    await page.locator("#ti6dpd").press("Backspace")
})