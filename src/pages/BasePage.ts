import { Locator, Page } from "@playwright/test";

export class BasePage
{
          protected readonly page:Page
          protected readonly currency:Locator
          protected readonly Logo:Locator
          protected readonly searchBox:Locator;
          protected readonly cartIcon:Locator;
          protected readonly FooterLinks:Locator;
          protected readonly searchButton:Locator;

          constructor(page:Page)
          {
            this.page=page;
            this.currency=page.locator("//span[text()='Currency']");
            this.Logo=page.locator("//img[@title='NLTECH Trainings Hub']");
            this.searchBox=page.locator("//input[@name='search']");
            this.cartIcon=page.locator("//button[@type='button' and @class='btn btn-lg btn-dark d-block dropdown-toggle']");
            this.FooterLinks=page.locator("//footer//a");
            this.searchButton=page.locator("//i[@class='fa-solid fa-magnifying-glass']")
            
          }

          async isCurrencySymbolVisible():Promise<boolean>
          {
            return await this.currency.isVisible();
          }     
          async isCartButtonVisible():Promise<boolean>
          {
            return await this.cartIcon.isVisible();
          }

         async getFooterLinks():Promise<string[]>
         {
            return await this.FooterLinks.allInnerTexts();

         }
           async getFooterLinksCount():Promise<Number>
         {
            return await this.FooterLinks.count();
            
         }
         async getPageTitle()
         {
            return await this.page.title();
         }
          async getCurrentURL()
         {
            return await this.page.url();
         }
         async waitforPageLoad()
         {
          await this.page.waitForLoadState('load');
         }
         async isLogoVisible():Promise<boolean>
         {
          return await this.Logo.isVisible();
         }

}
