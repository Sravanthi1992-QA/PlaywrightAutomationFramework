import { LoginPage } from 'src/pages/LoginPage.js';
import {test,expect} from  '../src/fixtures/pageFixtures.js';
import {CsvHelper} from '../src/utils/csvUtils.js'
import {ExcelHelper} from '../src/utils/excelUtils.js';
import{JsonHelper} from '../src/utils/jsonUtils.js'
test.beforeEach(async ({loginPage})=>
{
    await loginPage.goToLoginPage();
})


test("Login Page Test", async({loginPage})=>
{
   
    let Title= await loginPage.getLoginPageTitle();
    expect(Title).toBe("Account Login");
});
test("Forgot Password Link Exists Test", async({loginPage})=>
{
  
    let isLinkAVailable:Boolean= await loginPage.isForgotPasswordLinkAvailable();
    expect(isLinkAVailable).toBeTruthy(); 

});

test("Actual User Login @sanity", async({loginPage, homePage})=>
{
   await loginPage.dologin(process.env.USER_NAME!, process.env.PASSWORD!);
   let Title=await homePage.getHomePageTitle();
   expect(Title).toBe("My Account");
   let isLogoutLinkAvailable:boolean=await homePage.isLogoutLinkAvailable();
   expect(isLogoutLinkAvailable).toBeTruthy();

     
})

//Negative Testing with csv

// let testData=CsvHelper.readCsv("src/testData/loginData.csv");
// for(let data of testData)
// {
//       test(`Negative Login with username: ${data.username} and password: ${data.password}`, async({loginPage})=>

//         {
//             await loginPage.dologin(data.username, data.password);
//             let pageErrorMessage:string=await loginPage.getPageErrorMessage();
//             expect(pageErrorMessage).toContain(" Warning: No match for E-Mail Address and/or Password.")
//         });
// }

// //Negartive Testing with xlsx

// let testData1=ExcelHelper.readExcel("src/testData/loginData.xlsx");
// for(let data of testData1)
// {
//       test(`Negative Login FROM EXCEL with username: ${data.username} and password: ${data.password}`, async({loginPage})=>

//         {
//             await loginPage.dologin(data.username, data.password);
//             let pageErrorMessage:string=await loginPage.getPageErrorMessage();
//             expect(pageErrorMessage).toContain(" Warning: No match for E-Mail Address and/or Password.")
//         });
// }

//Negative Testing with json
let testData2=JsonHelper.readJson("src/testdata/jsonData.json");
for(let data of testData2)
{
      test(`Negative Login FROM JSON with username: ${data.username} and password: ${data.password}`, async({loginPage})=>

        {
            await loginPage.dologin(data.username, data.password);
            let pageErrorMessage:string=await loginPage.getPageErrorMessage();
            expect(pageErrorMessage).toContain(" Warning: No match for E-Mail Address and/or Password.")
        });
}


    