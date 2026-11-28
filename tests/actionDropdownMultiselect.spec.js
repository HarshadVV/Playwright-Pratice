import{test, expect} from "@playwright/test"

test("Multiselect dropdown", async({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("#cars").selectOption(['Volvo','Saab','Audi','Opel'])
})