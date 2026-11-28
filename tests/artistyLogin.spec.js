
import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../.env")
});

console.log("API key loaded:", Boolean(process.env.TESTER_API_KEY));

test("Login the client using API OTP", async ({ page }) => {

    // Step 1: Open Artisty Client Login
   await page.goto("https://client.artistydev.katdev.com/auth/login");

    // Step 2: Enter Email Address
    await page.locator("//span[text()='Email Address']").click();

    await page.getByPlaceholder("Enter company email").fill("harshad@yopmail.com");

    // Step 3: Click Send OTP
    await page.locator("//button[normalize-space()='Send OTP']")
        .click();

   // Step 4: Read API key from .env
    const apiKey = process.env.TESTER_API_KEY;

    if (!apiKey) {
        throw new Error("API key not found in .env file");
    }

    console.log("API key loaded:", !!apiKey);

    // Step 5: Fetch OTP using Test OTP API
    const apiResponse = await page.request.post(
        "https://api.artistydev.katdev.com/api/v1/admin/testers/otp",
        {
            headers: {
                "accept": "application/json",
                "x-tester-api-key": apiKey,
                "Content-Type": "application/json"
            },

            data: {
                email: "harshad@yopmail.com",
                accountType: "CLIENT"
            }
        }
    );


   // Step 6: Verify API response
    console.log("API Status:", apiResponse.status());

    const responseBody = await apiResponse.json();

    console.log("API Response:", responseBody);

    expect(apiResponse.status()).toBe(200);
    expect(responseBody.success).toBe(true);

    // Step 7: Extract OTP
    const otp = responseBody.data.otp;

    expect(otp).toMatch(/^\d{4}$/);

    console.log("OTP fetched successfully");


    // Step 8: Enter OTP into 4 separate boxes
    for (let i = 0; i < 4; i++) {
        await page.locator(`#login-otp-${i + 1}`)
            .fill(otp[i]);
    }

   // Step 9: Click Verify
   await page.locator("//span[text()='Verify']").click()
   console.log("Verify buton is clicked")
    

});
