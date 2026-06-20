import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { CLIENT_RENEG_LIMIT } from "node:tls";


export class LoginPage extends BasePage{
  //private page class vars: Locators
  private readonly emailId: Locator; 
  private readonly password: Locator;
  private readonly submitBtn: Locator;

  private readonly forgotPwdLink: Locator;
  private readonly logo:Locator;

  //public constructor: to initialize vars
  constructor(page:Page){
    super(page);
    this.emailId = page.getByRole('textbox', { name: 'E-Mail Address' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.submitBtn = page.getByRole('button', { name: 'Login' });

    this.forgotPwdLink = page.getByRole('link', { name: 'Forgotten Password' }).first();
    this.logo = page.getByRole('img', { name: 'naveenopencart' });
  }


  //public page Actions: to access private vars
  async goToLoginPage():Promise<void>{
    await this.page.goto('opencart/index.php?route=account/login');
  };

  async getLoginPageTitle():Promise<string>{
    return await this.page.title();
  };

  async isForgotPwdLinkExists():Promise<boolean>{
    return await this.forgotPwdLink.isVisible();
  };

  async doLogin(username:string, password:string):Promise<void>{
    console.log(`user credentials: ${username}-${password}`);
    await this.emailId.fill(username);
    await this.password.fill(password);
    await this.submitBtn.click();
  }

}