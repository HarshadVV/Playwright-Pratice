import{test, expect} from "@playwright/test"

//test.slow():Mark the test as slow and triples the test method


test("Successful Login" ,async ({page})=>{
 test.slow()   
 await page.goto("https://www.saucedemo.com/")
 await page.locator("//input[@placeholder='Username1']").fill("standard_user")
 await page.locator("//input[@id='password']").fill("secret_sauce")
 await page.locator("input#login-button").click()
 await expect(page.locator("div#shopping_cart_container")).toBeVisible()

})

test("Pratice Test 1", async({page})=>{
    console.log("Started Pratice Test 1")
    console.log("Ending Practice Test 1")
})

test("Pratice Test 2", async({page})=>{
    console.log("Started Pratice Test 2")
    console.log("Ending Practice Test 2")
})

test("Pratice Test 3", async({page})=>{
    console.log("Started Pratice Test 3")
    console.log("Ending Practice Test 3")
})



test("Pratice Test 4", async({page})=>{
    console.log("Started Pratice Test 4")
    console.log("Ending Practice Test 4")
})

test("Pratice Test 5", async({page})=>{
    console.log("Started Pratice Test 5")
    console.log("Ending Practice Test 5")
})

test("Pratice Test 6", async({page})=>{
    console.log("Started Pratice Test 6")
    console.log("Ending Practice Test 6")
})
