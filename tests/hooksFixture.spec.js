import { test, expect } from '../fixtures/HooksFixture'

test("Adding Item to cart verification", async ({ page, loginPage}) => {

    //Adding and removing items from cart
    await page.getByText("Sauce Labs Backpack").click()
    await page.locator("//button[@id='add-to-cart']").click()
    await page.locator(".shopping_cart_link").click()
    await expect(page.getByText("Sauce Labs Backpack")).toHaveText("Sauce Labs Backpack")
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible()
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click()
    await expect(page.getByText("Sauce Labs Backpack")).not.toBeVisible()
    console.log("Cart test exceuted")
})

test("Empty Cart Verififcation", async ({ page, loginPage}) => {
    //Checking Cart
    await page.locator(".shopping_cart_link").click()
    await expect(page.locator(".inventory_item_name")).not.toBeVisible()
})



