import{test, expect} from "@playwright/test"

test("Alerts Handling", async({page})=>{
    
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on("dialog",dialog=>{
        expect(dialog.type()).toEqual("alert")
        expect(dialog.message()).toEqual("I am a JS Alert")
        dialog.accept( )
    })
    await page.locator("//button[@onclick='jsAlert()']").click()
    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert")
})

test("Confirm Alert Handling", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    
    page.on("dialog",dialog=>{
     expect(dialog.type()).toEqual("confirm")
        expect(dialog.message()).toEqual("I am a JS Confirm")
        dialog.dismiss()
    })
    await page.locator("//button[@onclick='jsConfirm()']").click()
    await expect(page.locator("#result")).toHaveText("You clicked: Cancel")
    
   
})

test("Prompt Accept", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on("dialog",dialog=>{
        expect(dialog.type()).toEqual("prompt")
        expect(dialog.message()).toEqual("I am a JS prompt")
        dialog.accept("Testing the prompt")
    })
    
    await page.locator("//button[@onclick='jsPrompt()']").click()
    //await expect(page.locator("#result")).toHaveText("You entered:Testing the prompt")
    
})


test("Prompt without input", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.once("dialog", async dialog => {

        try {
            expect(dialog.type()).toBe("prompt");

            expect(dialog.message()).toBe("I am a JS prompt");

            expect(dialog.defaultValue()).toBe("");

        } finally {
            await dialog.accept();
        }

    });

    await page.locator("//button[@onclick='jsPrompt()']").click();

    await expect(page.locator("#result"))
        .toHaveText("You entered:");
});
