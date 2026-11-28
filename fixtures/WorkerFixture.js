import { test as baseTest } from "@playwright/test"

export const test = baseTest.extend({

    myFixture: [async ({ browser }, use) => {

        console.log("Worker Fixture Started")

        const context = await browser.newContext()
        const page = await context.newPage()

        await use(page);

        await context.close()

        console.log("Worker Fixture Finished");

    }, { scope: "worker" }]
})