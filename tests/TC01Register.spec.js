//import{test,expect}from'@playwright/test';
/*import { Homepage } from '../pageobjects/homepage';
import { RegistrationPage } from '../pageobjects/RegistrationPage';
import { LoginPage } from '../pageobjects/LoginPage';*/

import testdata from'../utils/parabank.json' assert {type: 'json'};
import { customtest as test, expect } from '../fixtures/testFixtures';
import { POManager } from '../pageobjects/POManager';

test.describe.parallel('Parabank Registration Tests',()=>{
for(const data of testdata){
test(`@smokeUser Registration ${data.username}`,async({page})=>{
    const poManager = new POManager(page);
    const homepage = poManager.getHomePage();
    await homepage.goto();
    await homepage.clickRegister();
    const registerpage = poManager.getRegistrationPage();
    await registerpage.registerNewUser(
        data.firstname,
        data.lastname,
        data.address,
        data.city,
        data.state,
        data.zipcode,
        data.phonenumber,
        data.ssn,
        data.username,
        data.password,
        data.confirmpassword
    )
    await expect(page).toHaveURL("https://parabank.parasoft.com/parabank/register.htm")
})
}

test('@regressionTC_Login_Valid_User', async ({ page,testdataForregistration }) => {
    const poManager = new POManager(page);
    const homePage = poManager.getHomePage();
    await homePage.goto();
    const loginPage = poManager.getLoginPage();
    await loginPage.login(
      testdataForregistration.username,
      testdataForregistration.password,
    );

    await page.waitForLoadState('networkidle');

    //await expect(page).toHaveURL("https://parabank.parasoft.com/parabank/login.htm")

  // await test.step('Verify that user is able to login successfully', async () => {
  //   await expect(page.locator('#leftPanel'))
  //     .toContainText('Welcome Testers Talk');
  // });

});

test('@sanityUser Registration',async({page,testdataForregistration})=>{
    const poManager = new POManager(page);
    const homepage = poManager.getHomePage();
    await homepage.goto();
    await homepage.clickRegister();
    const registerpage = poManager.getRegistrationPage();
    await registerpage.registerNewUser(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city,
        testdataForregistration.state,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmpassword
    )
})
});
        