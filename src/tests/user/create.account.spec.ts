import {test, expect} from "../import.helper";
import{createUserForSignUp , generateUserInfo} from "../import.helper";

test("TC-01-USERCREATION",async({userSignUpPage , userCreationPage , accountCreatedPage})=>{

    let data = createUserForSignUp();
    let createAccountdata = generateUserInfo();

    await userSignUpPage.gotoUserRegistration();

    await userSignUpPage.fillUserEmail(data.userEmail);
    await userSignUpPage.fillUserName(data.userName);
    await userSignUpPage.clickSignUpButton();

    //verify the name and email 
    await expect(userCreationPage.returnUserName()).toHaveValue(data.userName);
    await expect(userCreationPage.returnUserEmail()).toHaveValue(data.userEmail);
    await expect(userCreationPage.verifyUserCreationPage()).toHaveCount(1);

    await userCreationPage.identifyHasRadioButton(createAccountdata.titles);
    await userCreationPage.fillFirstName(createAccountdata.firstName);
    await userCreationPage.fillLastName(createAccountdata.lastName);
    await userCreationPage.fillPassword(createAccountdata.password);
    console.info(`USERNAME : ${data.userName} | USEREMAIL : ${data.userEmail} | PASWORD: ${createAccountdata.password}`);

    await userCreationPage.selectDateOfBirth(createAccountdata.dateOfBirth[0],createAccountdata.dateOfBirth[1],createAccountdata.dateOfBirth[2]);

    await userCreationPage.checkNewLetter(createAccountdata.newlettter);
    await userCreationPage.checkSpecailOffer(createAccountdata.specialOffer);

    await userCreationPage.fillPhoneNumber(createAccountdata.phoneNumber);

    await userCreationPage.fillAddressLineOne(createAccountdata.addressLine01);
    await userCreationPage.fillAddressLineTwo(createAccountdata.addressLine02);

    await userCreationPage.fillCity(createAccountdata.city);
    await userCreationPage.fillZipCode(createAccountdata.zipCode);
    await userCreationPage.fillSate(createAccountdata.state);

    await userCreationPage.fillCompanyName(createAccountdata.companyName);
    await userCreationPage.clickCreateAccountButton();

    await expect(accountCreatedPage.getPage()).toHaveURL(accountCreatedPage.returnExpectedURL());
    await expect(accountCreatedPage.returnCongratulationText()).toHaveCount(1);
    await expect(accountCreatedPage.returnOtherText()).toHaveCount(1);
    await expect(accountCreatedPage.returnSuccessMsg()).toHaveCount(1);

    await accountCreatedPage.clickOnContinueButton();

    await expect(accountCreatedPage.returnDeleteButton()).toHaveCount(1);
});

test("Register User with Existing Email-ID",async({userSignUpPage})=>{
    await userSignUpPage.gotoUserRegistration();
    await userSignUpPage.waitForPageLoad();
    await userSignUpPage.fillUserEmail("Whitney91@gmail.com");
    await userSignUpPage.fillUserName("DipuSonar");
    await userSignUpPage.clickSignUpButton();
    await expect(userSignUpPage.returnGetByTextLocator("Email Address already exist!")).toHaveCount(1);

})

//npx playwright test user/create.account.spec.ts --headed
//USERNAME : Eli | USEREMAIL : Eli.Boehm@gmail.com
//USERNAME : Whitney | USEREMAIL : Whitney91@gmail.com | PASWORD: 9_uNg_Fwddm7pRA