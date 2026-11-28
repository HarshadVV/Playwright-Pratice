import{test, expect} from "@playwright/test"

test("Test 1" ,async ({page})=>{
 console.log("Test 1 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 1 Ended")

})

test("Test 2" ,async ({page})=>{
 console.log("Test 2 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 2 Ended")
})

test("Test 3" ,async ({page})=>{
 console.log("Test 3 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 3 Ended")
})

test.afterAll(async()=>{
    console.log("After All is executed")
})

test.describe("Describe Grouping of the test", async (page)=>{
test.afterAll(async()=>{
    console.log("Inner After All is executed")
})
test("Test 4" ,async ({page})=>{
 console.log("Test 4 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 4 Ended")

})

test("Test 5" ,async ({page})=>{
 console.log("Test 5 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 5 Ended")
})

test("Test 6" ,async ({page})=>{
 console.log("Test 6 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 6 Ended")
})
})

test("Test 7" ,async ({page})=>{
 console.log("Test 7 Started")   
 await page.goto("https://www.saucedemo.com/")
 console.log(await page.title())
 console.log("Test 7 Ended")
})