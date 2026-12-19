import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class LoginPage extends BasePage
{
  private readonly emailid:Locator
  private readonly password:Locator
  private readonly LoginBtn:Locator
  private readonly forgotPaasswdLink:Locator
  private readonly pageErrorMessage:Locator

  constructor(page:Page)
  {       
          super(page);
          this.emailid=page.locator("#input-email");
          this.password=page.locator("#input-password");
          this.LoginBtn=page.locator("//button[@type='submit' and text()='Login']");
          this.forgotPaasswdLink=page.locator("(//a[text()='Forgotten Password'])[1]");
          this.pageErrorMessage=page.locator("//div[text()=' Warning: No match for E-Mail Address and/or Password. ']");

  }
//public ACtion methods

async goToLoginPage()
{
     await this.page.goto("/en-gb?route=account/login")
}

async getLoginPageTitle():Promise<string>
{
    return await this.page.title();
}
async isForgotPasswordLinkAvailable():Promise<boolean>
{
    return await this.forgotPaasswdLink.isVisible();
}
async dologin(username:string,password:string)
{
    await this.emailid.fill(username);
    await this.password.fill(password);
    await this.LoginBtn.click();
    await this.page.waitForTimeout(2000);
    
}
async getPageErrorMessage()
{
   return await this.pageErrorMessage.innerText();
}
}