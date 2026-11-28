export class HomePage{
    constructor(page){
        this.page=page
        this.homePageHeader=page.getByText('Swag Labs')
        this.backPackAddToCart=page.getByTestId('add-to-cart-sauce-labs-backpack')
        this.backPackRemove=page.getByTestId('remove-sauce-labs-backpack')
        this.cartIcon=page.locator("#shopping_cart_container")
}
  async backPackToCart(){
      await this.backPackAddToCart.click()
       
  }
  async goToCart(){
     this.cartIcon.click()
  }

}