
import { test, expect } from '@playwright/test';


test.beforeAll(async ({ browser }) => {
    // Login
    page = await browser.newPage();

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
});

test.afterAll(async () => {
    // Logout
    await page.getByText("Open Menu").click();
    await page.getByText("Logout").click();

    await page.close();
});

test("Adding Item to cart verification", async () => {

    // Adding and removing items from cart
    await page.getByText("Sauce Labs Backpack").click();

    await page.locator("#add-to-cart").click();

    await page.locator(".shopping_cart_link").click();

    await expect(
        page.getByText("Sauce Labs Backpack")
    ).toHaveText("Sauce Labs Backpack");

    await expect(
        page.locator('[data-test="remove-sauce-labs-backpack"]')
    ).toBeVisible();

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    await expect(
        page.getByText("Sauce Labs Backpack")
    ).not.toBeVisible();
});

test("Empty Cart Verification", async () => {

    // Checking Cart
    await page.locator(".shopping_cart_link").click();

    await expect(
        page.locator(".inventory_item_name")
    ).not.toBeVisible();
});
