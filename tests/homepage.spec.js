import{expect, test} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { HomePage } from "../pages/HomePage"
import { CartPage } from "../pages/CartPage"

test("Login Verification", async({page})=>{
    const loginPage = new LoginPage(page)
    //open website 
    await loginPage.openApplication()  //Method called from Page file

    //enter credentails
    await loginPage.login("standard_user", "secret_sauce")
    
    const homePage = new HomePage(page) //Creaate the object of the page file
    await  expect(homePage.homePageHeader).toHaveText("Swag Labs")
    await homePage.backPackToCart() //Method called from the Home Page file
    await expect(homePage.cartIcon).toHaveText("1")
    await expect(homePage.backPackRemove).toBeVisible()
    await homePage.goToCart()  //Method called from the Home Page
    const cartPage =new CartPage(page)
    await expect(cartPage.backPackItem).toHaveText("Sauce Labs Backpack")
})