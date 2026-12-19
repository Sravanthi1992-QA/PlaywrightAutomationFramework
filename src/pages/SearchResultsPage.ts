import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class SearchResultsPage extends BasePage
{
    private readonly searcHeader:Locator;
    private readonly searchResults:Locator;


constructor(page:Page)
{
    super(page);
    this.searcHeader=page.locator("h1");
    this.searchResults=page.locator("//div[@class='product-thumb']");
}

async getsearchResultsPageHeader():Promise<string>
{
   return await this.searcHeader.innerText();
}
async getsearchResultsCount():Promise<Number>
{
   return this.searchResults.count();
}

async selectAndClickProduct(productName:string):Promise<void>
{
    let productLocator:Locator=this.page.getByRole('link', {name: productName, exact: true}).first();
    console.log(`clicking on the Product ${productName}`);
    await productLocator.click();
}

}