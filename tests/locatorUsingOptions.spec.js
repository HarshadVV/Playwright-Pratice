import {test, expect} from "@playwright/test"

test("Xpath Using options", async ({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForTimeout(3000);
    await page.locator(".form_group", {has: page.locator("input#user-name")}).click()  //has locator
    await page.locator(".form_group", {has: page.locator("input#user-name")}).pressSequentially("standard_user")
   
    await page.locator(".form_group", {hasNot: page.locator("input#user-name")}).click()   //hasNot
    await page.locator(".form_group", {hasNot: page.locator("input#user-name")}).pressSequentially("secret_sauce")

    await page.locator("#login-button").click()
    
    //await page.locator("//a", {hasText: "Sauce Lab Backpack"}).click()
    await page.locator(".inventory_item_name", {hasNotText:/Sauce.*/}).click()





})
