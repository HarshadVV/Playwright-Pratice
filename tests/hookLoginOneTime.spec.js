import { test, expect, Page } from '@playwright/test'

let page=Page;
test.beforeAll(async ({browser}) => {
    //Login
    page = await browser.newPage();
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@id='user-name']").fill("standard_user")
    await page.locator("//input[@id='password']").fill("secret_sauce")
    await page.locator("//input[@id='login-button']").click()
})

test.afterAll(async ({})=>{
    //Logout
    await page.getByText("Open Menu").click()
    await page.getByText("Logout").click()
})

test("Adding Item to cart verification", async ({}) => {

    //Adding and removing items from cart
    await page.getByText("Sauce Labs Backpack").click()
    await page.locator("//button[@id='add-to-cart']").click()
    await page.locator(".shopping_cart_link").click()
    await expect(page.getByText("Sauce Labs Backpack")).toHaveText("Sauce Labs Backpack")
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible()
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click()
    await expect(page.getByText("Sauce Labs Backpack")).not.toBeVisible()
})

test("Empty Cart Verififcation", async ({}) => {
    //Checking Cart
    await page.locator(".shopping_cart_link").click()
    await expect(page.locator(".inventory_item_name")).not.toBeVisible()
})
