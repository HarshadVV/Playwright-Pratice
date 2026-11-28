import {expect} from "@playwright/test"
import { test } from "../fixtures/POMFixture"

test("Login Verification", async({page, loginPage, homePage})=>{
    //open website 
    await loginPage.openApplication()  //Method called from Page file
    //enter credentails
     await loginPage.login("standard_user", "secret_sauce")
    await  expect(homePage.homePageHeader).toHaveText("Swag Labs")
    await homePage.backPackToCart() //Method called from the Home Page file
    await expect(homePage.cartIcon).toHaveText("1")
    await expect(homePage.backPackRemove).toBeVisible()
    await homePage.goToCart()  //Method called from the Home Page
    
})