import {test, expect} from '../src/fixtures/pageFixtures.js'

test.beforeEach(async ({loginPage})=>
{
    
    await loginPage.goToLoginPage();

    await loginPage.dologin(process.env.USER_NAME!, process.env.PASSWORD!);

  
})

test("Home Page Title test", async({homePage})=>
{
    let Title:string=await homePage.getHomePageTitle();
    expect(Title).toBe("My Account");
});


test("Home Page LogOut Availability Test @sanity",async({homePage})=>
{
   let isLogoutLinkAvailable:boolean= await homePage.isLogoutLinkAvailable();
   expect(isLogoutLinkAvailable).toBeTruthy();
});

test("Home Page Headers @sanity",async({homePage})=>
{
   let HomePageHeaders:string[]= await homePage.getHomePageHeaders();
   expect.soft(HomePageHeaders).toHaveLength(3);
   expect.soft(HomePageHeaders).toEqual(["My Orders", "My Affiliate Account", "Newsletter"])
   expect.soft(HomePageHeaders).not.toContain("Login");
});
test("Home Page footers",async({homePage})=>
{
   let HomePageFooters:string[]= await homePage.getHomePageFooters();
   expect.soft(HomePageFooters).toHaveLength(15);
   expect.soft(HomePageFooters).toContain("Terms & Conditions");
   expect.soft(HomePageFooters).not.toContain("Brands1")
});


