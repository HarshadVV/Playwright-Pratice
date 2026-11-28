import{test} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"

test("Login Verification", async({page})=>{
    //Object creation for the page file
    const loginPage = new LoginPage(page)
    //open website 
    await loginPage.openApplication()

    //enter credentails
    await loginPage.login("standard_user", "secret_sauce")

})