import{test} from "../fixtures/WorkerFixture"

test("Worker Fixture", async({myFixture})=>{
    console.log(myFixture);

    await myFixture.goto("https://www.saucedemo.com/")
})