import{test as baseTest} from "@playwright/test"
 
export const test = baseTest.extend({
    myFixture: async({page}, use)=>{    //creates your custom fixture called:myFixture
        console.log("Fixture Started")

        await use(page)                //Give this page to the test that is using myFixture.

        console.log("Fixture Finished")
    }
 })