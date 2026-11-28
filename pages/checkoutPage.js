const { expect } = require("@playwright/test");

class checkoutPage{

 constructor(page){

    this.page=page;
    this.btnCheckout=page.locator("#checkout");
    this.txtFirstName=page.locator("#first-name");
    this.txtLastName=page.locator("#last-name");
    this.txtPostalCode=page.locator("#postal-code");
    this.btnContinue=page.locator("#continue");
    this.productTitle=page.locator('[data-test="inventory-item-name"]');
    this.producPrice=page.locator('[data-test="inventory-item-price"]');
    this.btnFinish=page.locator("#finish") ;
    this.Mesg=page.locator('[data-test="complete-header"]');
    this.MenuBar=page.locator("#react-burger-menu-btn");
    this.btnLogout=page.locator("#logout_sidebar_link");
    

 }


    async checkoutItem(FName,Lname,Pcode,Title,Price){

    console.info("Checkout Page Opened")    
    await this.btnCheckout.click();
    await this.txtFirstName.fill(FName);
    await this.txtLastName.fill(Lname);
    await this.txtPostalCode.fill(Pcode);
    console.info("Customer details are filled ")
    this.btnContinue.click();

    console.info("Checkout Overview page Opened") 
    await expect(this.productTitle).toHaveText(Title);
    await expect(this.producPrice).toHaveText(Price);
    console.info("Product details are verified successfully");    
    //await this.page.waitForTimeout(1000);
    await this.btnFinish.click();    
    await expect(this.Mesg).toHaveText("Thank you for your order!");

    console.info("Order has been placed successfully")

    }

    async logout(){
        
        await this.MenuBar.click();
        await this.btnLogout.click();
        console.info("user logged out successfully") ;

    }

}

module.exports = checkoutPage;