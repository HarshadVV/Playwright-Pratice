import { test } from "@playwright/test";

test("Basic steps", async ({ page }) => {
  await page.goto("https://www.google.com")

  console.log("Basic Test executed")
})