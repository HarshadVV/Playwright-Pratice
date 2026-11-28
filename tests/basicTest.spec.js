import {test, expect} from "@playwright/test"
//const {test, expect} = require("@playwright/test"); older

test("Home Page",async ({page})=>{
    await page.goto('https://www.demoblaze.com/index.html');

    let pageTitle = await page.title()
    console.log('Title of Page', pageTitle);

    await expect(page).toHaveTitle('STORE')

    let urlText = await page.url()
    console.log('THe URL is',urlText)

    await expect(page).toHaveURL('https://www.demoblaze.com/index.html')

    await page.close()
})