class loginPage{
    constructor(page){

        this.page=page;

        this.username=page.getByRole('textbox',{name:'Username'});
        this.password=page.getByRole('textbox',{name:'Password'});
        this.loginBtn=page.getByRole('button',{name :'login'});
        
        

    }

    async login(userName,passWord){

        await this.username.fill(userName);
        await this.password.fill(passWord);
        await this.loginBtn.click();      
    
    }
}
module.exports = loginPage;