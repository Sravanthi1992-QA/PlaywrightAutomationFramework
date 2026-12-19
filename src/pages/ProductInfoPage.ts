import { Page, Locator, LocatorScreenshotOptions } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class ProductInfoPage extends BasePage
{
    private readonly ProductHeader:Locator;
    private readonly ProductDetails:Locator;
    private readonly ProductPrice:Locator;
    private readonly ProductImages:Locator;
    private readonly map:Map<string,string>


    constructor(page:Page)
    {
        super(page);
        this.ProductHeader= page.locator("h1");
        this.ProductDetails=page.locator("(//div[@class='col-sm']//ul[@class='list-unstyled'])[1]//li")
        this.ProductPrice=page.locator("//h1//parent::div//ul//li//span[@class='price-new']");
        this.ProductImages=page.locator("//img[@title='MacBook Air']");
        this.map=new Map<string,string>();
        
    }

    async getProductHeader():Promise<string>
    {
       return await this.ProductHeader.innerText();
    }
    async getProductDetails()
    {
    await this.ProductDetails.first().waitFor({state:'visible'});
    let metaInfo=await this.ProductDetails.allInnerTexts(); 
    for(let data of metaInfo)
    {
        let meta=data.split(":");
        let metaKey=meta[0].trim();
        let metaValue=meta[1].trim();

        this.map.set(metaKey,metaValue);

    }
    }
    async getProductImagesCount():Promise<Number>
    {
        await this.ProductImages.first().waitFor({state:'visible'});
        return this.ProductImages.count();
    }
    async getProductPrice()
    {
        let priceInfo= await this.ProductPrice.innerText();
        this.map.set("Product Price" , priceInfo);
    }
    async getProductCompleteInfo():Promise<Map<string,string>>
    {
        await this.getProductDetails();
        await this.getProductPrice();
        return this.map;
    }
}