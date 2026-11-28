export class CartPage{

    constructor(page){
        this.page=page
        this.backPackItem= page.getByText("Sauce Labs Backpack")
    }
}