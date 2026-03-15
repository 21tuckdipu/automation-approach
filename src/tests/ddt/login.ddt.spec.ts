import { checkServerIdentity } from "node:tls";
import{loginDdt, test , expect} from "../import.helper";

test.setTimeout(210000);
test("DATA-DRIVEN TESTING",async({loginUserPage})=>{
    await loginUserPage.gotoLoginURL();
    for(let cases in loginDdt){
        let key = cases as  keyof typeof loginDdt;
        let testData = loginDdt[key];

        await loginUserPage.waitForPageLoad()
        await loginUserPage.fillEmail(testData.userEmail);
        await loginUserPage.fillPassword(testData.password);
        await loginUserPage.clickOnLoginButton();
        console.log(`${testData.expectedResponse}`);
        await expect.soft(loginUserPage.returnGetByTextLocator(testData.expectedResponse)).toHaveCount(1,{timeout:9000});
        await loginUserPage.reloadCurrentPage();
    }
});

// })
// for(let cases in loginDdt){
//     console.log(cases);
//     test("hello"+counter,async()=>{
       
//     });
//     counter+=1;
// };

//npx playwright test ddt/login.ddt.spec.ts 