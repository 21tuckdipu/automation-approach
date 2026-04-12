import{test as base} from "@playwright/test";
import{UserSignUpPage , UserCreationPage, AccountCreatedPage , LoginUserPage , ProductPage} from "../pages/index.pages"

type myFixtures = {
    userSignUpPage:UserSignUpPage,
    userCreationPage:UserCreationPage,
    accountCreatedPage :AccountCreatedPage,
    loginUserPage:LoginUserPage , 
    productPage:ProductPage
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
    } ,
    productPage:async({page},use)=>{
        await use(new ProductPage(page));
    }

});

export {expect} from"@playwright/test";