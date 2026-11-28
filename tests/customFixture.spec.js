import{test} from "../fixtures/MyCustomFixture"

test("Test 1", async({myFixture})=>{
    console.log(myFixture)
    await myFixture.goto("https://www.saucedemo.com/")
})

