import { test, expect } from "@playwright/test";
import { HomePage } from "../src/pages/HomePage";
import { LoginPage } from "../src/pages/LoginPage";

let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  loginPage.goToLoginPage();
  await loginPage.doLogin("pwbatchtest@open.com", "pw123");
  homePage = new HomePage(page);
});

test("tc1: home page title test", async ({}) => {
  const pageTitle = await homePage.getHomePageTitle();
  console.log("page title is:", pageTitle);
  expect(pageTitle).toBe("My Account");
});

test("tc2: logout link exist test", async ({}) => {
  expect(await homePage.isLogOutLinkExist()).toBeTruthy();
});

test("tc3: home page headers exist test", async ({}) => {
  let headersAll = await homePage.getHomePageHeaders();
  console.log(headersAll);
  expect.soft(headersAll).toHaveLength(4);
  expect
    .soft(headersAll)
    .toEqual(["My Account", "My Orders", "My Affiliate Account", "Newsletter"]);
});
