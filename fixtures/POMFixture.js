import { test as baseTest } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage"
import { HomePage } from "../pages/HomePage"


export const test = baseTest.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);   // no ": LoginPage" here
    await use(loginPage);
  },
  homePage: async({page}, use)=>{
    const homePage=new HomePage(page)
    await use(homePage)
  }
});
