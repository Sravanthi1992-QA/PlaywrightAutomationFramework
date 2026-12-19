import { LoginPage } from 'src/pages/LoginPage.js';
import { test, expect } from '../src/fixtures/pageFixtures.js';
import { HomePage } from 'src/pages/HomePage.js';
import { SearchResultsPage } from 'src/pages/SearchResultsPage.js';
import { ProductInfoPage } from 'src/pages/ProductInfoPage.js';

test.beforeEach(async ({ loginPage }) => {

    await loginPage.goToLoginPage();

    await loginPage.dologin(process.env.USER_NAME!, process.env.PASSWORD!);


})

test("Verify Product Images Count", async ({ homePage, searchResultsPage, productInfoPage }) => {
    await homePage.searchProduct("MacBook");
    await searchResultsPage.selectAndClickProduct("MacBook Air");
    let imagesCount: Number = await productInfoPage.getProductImagesCount();
    expect(imagesCount).toBeGreaterThan(0);
})

test("Verify Product Complete Information", async ({ homePage, searchResultsPage, productInfoPage }) => {
    await homePage.searchProduct("MacBook");
    await searchResultsPage.selectAndClickProduct("MacBook Air");
    let productInfo = await productInfoPage.getProductCompleteInfo();
    console.log(productInfo);
    expect.soft(productInfo.get("Brand")).toBe("Apple");
    expect.soft(productInfo.get("Product Code")).toBe("Product 18");
    expect.soft(productInfo.get("Reward Points")).toBe("700");
    expect.soft(productInfo.get("Availability")).toBe("In Stock");
    expect.soft(productInfo.get("Product Price")).toBe("$1,202.00");

})

test("Check if the Logo is present on Product Info Page", async({productInfoPage})=>
{
   let isLogoVisible= await productInfoPage.isLogoVisible();
   expect(isLogoVisible).toBeTruthy();
})
test("Check footer count on Product Infor Pge", async({productInfoPage})=>
{
    let footerLinks:string[]=await productInfoPage.getFooterLinks();
})
