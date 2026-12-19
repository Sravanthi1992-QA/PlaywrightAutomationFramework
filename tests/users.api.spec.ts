import {test, expect} from "@playwright/test";

let AUTH_TOKEN = {'Authorization': 'Bearer gorest_9ywMjYlE6iQ1OPZIxDmWmKwGPBFIQS4AZEk9WOOhLzc24YfsR'};
//let id;

test("Fetch All User Data from UserData", async({request})=>
{
   let response= await request.get("https://gorest.co.in/public/v2/users",{headers:AUTH_TOKEN })
   let responseBody=await response.json();
   console.log(responseBody);
   console.log("Status Code is:" +response.status());
   console.log("Status message is  " +response.statusText());
});
test("Fetch One User Data from UserData", async({request})=>
{
   let response= await request.get("https://gorest.co.in/public/v2/users/8722031",{headers:AUTH_TOKEN })
   let responseBody=await response.json();
   console.log(responseBody);
   console.log("Status Code is:" +response.status());
   console.log("Status message is  " +response.statusText());
});
test("Create a new User from UserData", async({request})=>
{
   let UserData=
   {
        name:`Sravs1`,
        email:`sravs${Date.now()}@gmail.com`,
        gender:"female",
        status:"active"
   }
   let response= await request.post("https://gorest.co.in/public/v2/users",{headers:AUTH_TOKEN, data: UserData});
   let responseBody=await response.json();
   console.log(responseBody);
   console.log("Status Code is:" +response.status());
   console.log("Status message is  " +response.statusText());
});
test("Update a existing User", async({request})=>
{
   let UserData=
{
  
  name: 'Sravs12',
  email: 'sravs1795853167412@gmail.com',
  gender: 'female',
  status: 'inactive'
}

   let response= await request.put("https://gorest.co.in/public/v2/users/8723993",{headers:AUTH_TOKEN, data: UserData});
   let responseBody=await response.json();
   console.log(responseBody);
   console.log("Status Code is:" +response.status());
   console.log("Status message is  " +response.statusText());
});
test("Delete a existing User", async({request})=>
{

   let response= await request.delete("https://gorest.co.in/public/v2/users/8723996",{headers:AUTH_TOKEN});
   //let responseBody=await response.json();
   //console.log(response);
   console.log("Status Code is:" +response.status());
   console.log("Status message is  " +response.statusText());
});
test("Fetch Deleted User Data from UserData", async({request})=>
{
   let response= await request.get("https://gorest.co.in/public/v2/users/8723996",{headers:AUTH_TOKEN })
   let responseBody=await response.json();
   console.log(responseBody);
   console.log("Status Code is:" +response.status());
   console.log("Status message is  " +response.statusText());
});