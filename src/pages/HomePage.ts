import{test,expect, Locator, Page} from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class HomePage extends BasePage
{
  private readonly headers:Locator;
  private readonly LogoutLink:Locator;
  private readonly Footers:Locator;
  // private readonly SearchBox:Locator
  // private readonly SearchButton:Locator

constructor(page:Page)
{
  super(page);
  this.headers=page.locator("//h2")
  this.LogoutLink=page.locator("(//a[text()='Logout'])[2]");
  this.Footers=page.locator("//footer//a");
  // this.SearchBox=page.locator("//input[@name='search']");
  // this.SearchButton=page.locator("//button[@class='btn btn-light btn-lg' and @type='submit']");
}

        async getHomePageTitle():Promise<string>
        {
                  return await this.page.title();
        }

        async getHomePageHeaders(): Promise<string[]>
        {
           let headerList:string[]=  await this.headers.allInnerTexts();
           return headerList;
        }
        async getHomePageFooters(): Promise<string[]>
        {
            let footerLinks:string[]=await this.Footers.allInnerTexts();
            return footerLinks;

        }
        async isLogoutLinkAvailable(): Promise<boolean>
        {
          let isLinkAVailable:boolean=await this.LogoutLink.isVisible();
          return isLinkAVailable;
           
        }
        async searchProduct(searchText:string)
        {
            console.log(`Searching for the product ${searchText}`);
            await this.SearchBox.fill(searchText);
            await this.SearchButton.click();
        }

}