export class Homepage{
    constructor(page){
        this.page = page;
        this.registerLink = page.getByRole('link',{ name: 'Register' });
    }
    async goto(){
        await this.page.goto('/');
    }
    async clickRegister(){
        await this.registerLink.click();
    }
}

export default { Homepage };

