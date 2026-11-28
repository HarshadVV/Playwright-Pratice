
export class LoginPage{
   //declare the locator
    constructor(page){
     this.page=page

     this.username = page.locator("#user-name")
     this.password = page.locator("#password")
     this.loginButton = page.locator("#login-button")
   }
  async  openApplication(){
    await this.page.goto("https://www.saucedemo.com/")
   }
 async login(usernameVal, passwordVal){
    await this.username.fill(usernameVal)
    await this.password.fill(passwordVal)
    await this.loginButton.click()
 }



}


