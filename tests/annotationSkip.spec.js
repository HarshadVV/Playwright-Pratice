import { test, expect } from "@playwright/test";

// test.skip(): The test declared with skip will not be executed

test.describe("Starting", () => {

    test("Starting Block Test", async ({ page }) => {

        test.skip();

        console.log("Starting Block executed");

        console.log("Ending Start block1");

    });

});


test("Practice Test 1", async ({ page, browserName }) => {

    test.skip(browserName === 'chromium')

    console.log("Started Practice Test 1")

    console.log("Ending Practice Test 1")

})


test("Practice Test 2", async ({ page }) => {

    console.log("Started Practice Test 2")

    console.log("Ending Practice Test 2")

})


test("Practice Test 3", async ({ page }) => {

    console.log("Started Practice Test 3")

    console.log("Ending Practice Test 3")

})


test.skip("Practice Test 4", async ({ page }) => {

    console.log("Started Practice Test 4");

    console.log("Ending Practice Test 4");

})


test("Practice Test 5", async ({ page }) => {

    console.log("Started Practice Test 5");

    console.log("Ending Practice Test 5");

})


test("Practice Test 6", async ({ page }) => {

    console.log("Started Practice Test 6");

    console.log("Ending Practice Test 6");

})