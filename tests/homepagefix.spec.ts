
import {test, expect} from '../src/fixtures/pagefixtures';

test.beforeEach(async ({ loginPage }) => {
  loginPage.goToLoginPage();
  await loginPage.doLogin("pwbatchtest@open.com", "pw123");
});

test("tc1: home page title test", async ({homePage}) => {
  const pageTitle = await homePage.getHomePageTitle();
  console.log("page title is:", pageTitle);
  expect(pageTitle).toBe("My Account");
});

test("tc2: logout link exist test", async ({homePage}) => {
  expect(await homePage.isLogOutLinkExist()).toBeTruthy();
});

test("tc3: home page headers exist test", async ({homePage}) => {
  let headersAll = await homePage.getHomePageHeaders();
  console.log(headersAll);
  expect.soft(headersAll).toHaveLength(4);
  expect
    .soft(headersAll)
    .toEqual(["My Account", "My Orders", "My Affiliate Account", "Newsletter"]);
});
