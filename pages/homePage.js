const { expect } = require('@playwright/test');

class homePage{

    constructor(page){

         this.page=page;
         this.productTile=page.getByText("Sauce Labs Backpack");
         this.addTocartBtn=page.locator("#add-to-cart-sauce-labs-backpack");
         this.cartBtn=page.locator(".shopping_cart_link");

    }

    async AddToCart(){

        await expect(this.productTile).toBeVisible();
        await this.addTocartBtn.click();
        await this.cartBtn.click();        
        console.info("product successfully added to cart");

    }
}
module.exports = homePage;