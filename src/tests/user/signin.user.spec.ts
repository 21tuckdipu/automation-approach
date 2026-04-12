
import{test,expect} from"../import.helper";

test("SIGN-USER - Logout",async({loginUserPage})=>{

    await loginUserPage.gotoLoginURL();
    await loginUserPage.fillEmail("Whitney91@gmail.com");
    await loginUserPage.fillPassword("9_uNg_Fwddm7pRA");
    await loginUserPage.clickOnLoginButton();
    await expect(loginUserPage.returnLogoutButton()).toHaveCount(1);

    await loginUserPage.clickOnLogOutBtn();
    await expect(loginUserPage.getPage()).toHaveURL(/login/);
    
});

//npx playwright test user/signin.user.spec.ts --headed