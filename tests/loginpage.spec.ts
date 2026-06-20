
import {test, expect} from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test('tc1: login page title test', async ({page})=>{
    let loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log('page title is:', pageTitle);
    expect(pageTitle).toBe('Account Login');
});

test('tc2: forgot pwd link exists test', async ({page}) => {
    let loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    expect(await loginPage.isForgotPwdLinkExists()).toBeTruthy();
})
