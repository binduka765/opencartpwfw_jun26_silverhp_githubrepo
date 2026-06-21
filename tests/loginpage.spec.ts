
import {test, expect} from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

let loginPage:LoginPage; //creating global var so as to be accessible in all test methods
let homePage: HomePage;

test.beforeEach(async ({page})=>{ //2. created a hook to hold common code

     loginPage = new LoginPage(page); //3.initialized global var
     await loginPage.goToLoginPage();
     homePage = new HomePage(page);

});

test('tc1: login page title test', async ({})=>{ //removed page destructuring
    // let loginPage = new LoginPage(page); //1.repetitive code transferred to hook
    // await loginPage.goToLoginPage();
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log('page title is:', pageTitle);
    expect(pageTitle).toBe('Account Login');
});

test('tc2: forgot pwd link exists test', async ({}) => { //removed page destructuring
    // let loginPage = new LoginPage(page); //transferred to hook
    // await loginPage.goToLoginPage();
    expect(await loginPage.isForgotPwdLinkExists()).toBeTruthy();
});

test('tc3: user is able to login to the app test', async ({})=>{
    await loginPage.doLogin('pwbatchtest@open.com','pw123');
    expect.soft(await homePage.isLogOutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
    
})
