import{test,expect,request} from "@playwright/test";

test("apis-working",async({request})=>{
    // const reponse = await request.get("https://automationexercise.com/api/productsList");

    // expect(reponse.status()).toBe(200);
    // const reponseData = await reponse.json()
    // // console.log(reponseData);

    // const postProductList = await request.post("https://automationexercise.com/api/productsList");
    // expect( postProductList.status()).toBe(405)

    const dummyjson = await request.get("https://dummyjson.com/test");
    expect(dummyjson.status()).toBe(200)
    console.log(await dummyjson.json())
    

})