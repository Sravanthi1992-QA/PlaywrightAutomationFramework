import { LoginPage } from 'src/pages/LoginPage.js';
import {test,expect} from  '../src/fixtures/pageFixtures.js';
import { HomePage } from 'src/pages/HomePage.js';
import { SearchResultsPage } from 'src/pages/SearchResultsPage.js';

test.beforeEach(async ({loginPage})=>
{
    
    await loginPage.goToLoginPage();

    await loginPage.dologin(process.env.USER_NAME!, process.env.PASSWORD!);

  
})

test("Verify Search functionality Header Text", async({homePage, searchResultsPage})=>
{
    await homePage.searchProduct("MacBook");
    let searchHeader:string= await searchResultsPage.getsearchResultsPageHeader();
    expect(searchHeader).toContain("MacBook");
})

test("Verify Search functionality Results Count", async({homePage,  searchResultsPage})=>
{
    await homePage.searchProduct("MacBook");
    let searchCount:Number= await searchResultsPage.getsearchResultsCount();
    expect(searchCount).toBeGreaterThan(0);
})
test("Verify Product Click landing us to Product Info Page", async({homePage, searchResultsPage, page})=>
{
       await homePage.searchProduct("MacBook");
       await searchResultsPage.selectAndClickProduct("MacBook Air");
       await expect(page).toHaveTitle("MacBook Air");

})