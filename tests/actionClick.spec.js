import{test, expect} from "@playwright/test"

test("Click Method", async({page})=>{
    
    
    //click()-This method performes simple human click on the element
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//p[@class='oxd-text oxd-text--p orangehrm-login-forgot-header']").click()
    await page.locator("//button[normalize-space()='Cancel']").click()
    
   
})

test("Double click", async({page})=>{
    
    //dblclick()-Tthis method  performs  simple double click on the elements
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/")
    await page.locator("//button[normalize-space()='Add Element']").dblclick()
})

test("Right Click/Context click", async ({page})=>{

    //Right click/Contxt click- This method perform simple right click action on the elements
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
    await page.getByText('right click me', { exact: true }).click({button:'right'})

})

test("Programatic click", async ({page})=>{

    //Programatic click()->
    await page.goto("https://www.flipkart.com/")
    await page.waitForTimeout("1000")
    //await page.getByRole('button', { name: '✕' }).click();
    await page.getByRole('link', { name: 'Mobiles' }).dispatchEvent('click')
    
   
})