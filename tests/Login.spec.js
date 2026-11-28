const {test,expect}= require('@playwright/test');
const loginPage =require('../pages/loginPage');
const env =require('../config/env');
const data =require('../testdata/demoData.json');
const homePage =require('../pages/homePage');
const checkoutPage=require('../pages/checkoutPage');


test('Login Test' ,async({page})=>{

 await page.goto(env.baseUrl);

 const login=new loginPage(page);

 await login.login(data.username,data.password);
 
 const home=new homePage(page);

 await home.AddToCart();

 const Cout=new checkoutPage(page);
 
 await Cout.checkoutItem(data.FirstName,data.LastName,data.PinCode,data.productName,data.ProdductPrice);

 await Cout.logout();

}
)
