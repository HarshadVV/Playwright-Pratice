import { test } from "../fixtures/WorkerFixture";

test("Worker Fixture", async ({ myFixture }) => {
    console.log("Worker Fixture Started");

    await myFixture.goto("https://www.saucedemo.com/");

    console.log("Current URL:", myFixture.url());
});