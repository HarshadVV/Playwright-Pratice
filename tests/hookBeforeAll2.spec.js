import{test, expect} from "@playwright/test"
test.beforeAll("Before All Block", async()=>{
    console.log("Before All Block Executed")
})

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

test.describe("Describe Grouping of the test", async (page)=>{

test.beforeAll("Before All Block", async()=>{
    console.log("Inner Before All Block Executed")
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