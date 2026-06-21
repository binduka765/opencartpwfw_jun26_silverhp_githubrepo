
import {test, expect} from '../src/fixtures/pagefixtures';

test.beforeEach(async ({loginPage})=>{
     await loginPage.goToLoginPage();

});

test('tc1: login page title test', async ({loginPage})=>{ 
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log('page title is:', pageTitle);
    expect(pageTitle).toBe('Account Login');
});

test('tc2: forgot pwd link exists test', async ({loginPage}) => { 
    expect(await loginPage.isForgotPwdLinkExists()).toBeTruthy();
});

test('tc3: user is able to login to the app test', async ({loginPage, homePage})=>{
    await loginPage.doLogin('pwbatchtest@open.com','pw123');
    expect.soft(await homePage.isLogOutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
    
})
