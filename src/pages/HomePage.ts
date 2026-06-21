import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  //page class vars: Locators
  private readonly logoutLinkOnHomePage: Locator;
  private readonly allHeaders: Locator;

  //constr...to initialize the page class vars
  constructor(page: Page) {
    super(page);
    this.logoutLinkOnHomePage = page.getByRole("link", { name: "Logout" });
    this.allHeaders = page.getByRole("heading", { level: 2 });
  }

  //public page class Actions/behaviour:
  async getHomePageTitle(): Promise<string> {
    return await this.page.title();
  }

  async isLogOutLinkExist(): Promise<boolean> {
    return await this.logoutLinkOnHomePage.isVisible();
  }

  async getHomePageHeaders(): Promise<string[]> {
    return await this.allHeaders.allInnerTexts();
  }
}
