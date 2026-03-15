import{test as base} from "@playwright/test";
import{UserSignUpPage , UserCreationPage, AccountCreatedPage , LoginUserPage} from "../pages/index.pages"

type myFixtures = {
    userSignUpPage:UserSignUpPage,
    userCreationPage:UserCreationPage,
    accountCreatedPage :AccountCreatedPage,
    loginUserPage:LoginUserPage
}

export const test = base.extend<myFixtures>({
    userSignUpPage : async({page},use)=>{
        await use(new UserSignUpPage(page));
    },

    userCreationPage:async({page},use)=>{
        await use(new UserCreationPage(page));
    },

    accountCreatedPage:async({page},use)=>{
        await use(new AccountCreatedPage(page));
    },
    loginUserPage:async({page},use)=>{
        await use(new LoginUserPage(page));
    }

});

export {expect} from"@playwright/test";