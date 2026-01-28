import { LoginPage } from "./LoginPage.js";
import { Homepage } from "./homepage.js";
import { RegistrationPage } from "./RegistrationPage.js";

export class POManager{
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.homepage = new Homepage(this.page);
        this.registrationPage = new RegistrationPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }
    getHomePage(){
        return this.homepage;
    }
    getRegistrationPage(){
        return this.registrationPage;
    }
}