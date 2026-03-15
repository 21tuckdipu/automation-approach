
import { faker } from "@faker-js/faker";
import{expect, test , UserSignUp} from "../import.helper";


test("USER-SIGNUP-PAGE",async({userSignUpPage})=>{

    let firstName = faker.person.firstName('generic');
    let createUser :UserSignUp ={
        userName:firstName,
        userEmail:faker.internet.email({firstName:firstName})
    }

    await userSignUpPage.gotoUserRegistration();
    await userSignUpPage.fillUserName(createUser.userName);
    await userSignUpPage.fillUserEmail(createUser.userEmail);
    await userSignUpPage.clickSignUpButton();
    await expect(userSignUpPage.getPage()).toHaveURL(/signup/);
    
});

// npx playwright test user/signup.spec.ts  --headed