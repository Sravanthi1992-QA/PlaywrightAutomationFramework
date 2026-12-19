import {test, expect} from '../../src/fixtures/apiFixtures.js'; 

const TOKEN= process.env.API_TOKEN;
let userId:Number;

let AUTH_TOKEN={'Authorization': `Bearer ${TOKEN}`};
console.log("Token Available:", Boolean(TOKEN));
console.log("Token Length:", TOKEN?.length);


test.describe.serial("End-to-End API Testing -- GOREST API" , ()=>
{
test("Get All Users API Test -- GoREST API", async({apiHelper})=>
{

  let response=await apiHelper.getRequest("/public/v2/users/", AUTH_TOKEN);
 
  console.log(response.responseBody);
  expect(response.statusCode).toBe(200);
  expect(response.responseBody.length).toBeGreaterThan(0);
})
test("Create a New User API Test -- GoREST API", async({apiHelper})=>
{

     let bodyData=
   {
        name:`Sravs1`,
        email:`sravs${Date.now()}@gmail.com`,
        gender:"female",
        status:"active"
   }
  let response=await apiHelper.postRequest("/public/v2/users/", bodyData, AUTH_TOKEN);
 
  console.log(response.responseBody);
  expect(response.statusCode).toBe(201);
  expect.soft(response.responseBody.name).toBe(bodyData.name);
  expect.soft(response.responseBody.gender).toBe(bodyData.gender);
  expect.soft(response.responseBody.status).toBe(bodyData.status);
  userId=response.responseBody.id;
  console.log("The Userid is " +userId);

})
test("Update User details API Test -- GoREST API", async({apiHelper})=>
{

     let bodyData=
   {
        name:`Sravs123`,
        email:`sravs${Date.now()}@gmail.com`,
        gender:"female",
        status:"active"
   }
  let response=await apiHelper.updateRequest(`/public/v2/users/${userId}`, bodyData, AUTH_TOKEN);
 
  console.log(response.responseBody);
  expect(response.statusCode).toBe(200);
  expect.soft(response.responseBody.name).toBe(bodyData.name);
  expect.soft(response.responseBody.gender).toBe(bodyData.gender);
  expect.soft(response.responseBody.status).toBe(bodyData.status);
  

})
test("Delete Already created User API Test -- GoREST API", async({apiHelper})=>
{

   
  let response=await apiHelper.deleteRequest(`/public/v2/users/${userId}`, AUTH_TOKEN);

  expect(response.statusCode).toBe(204);
  expect(response.statusText).toBe("No Content");
  
  

})
test("Fetch Already deleted User API Test -- GoREST API", async({apiHelper})=>
{

   
  let response=await apiHelper.getRequest(`/public/v2/users/${userId}`, AUTH_TOKEN);
  
  console.log(response.responseBody);
  expect(response.statusCode).toBe(404);
  
  
})
})