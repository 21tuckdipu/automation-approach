// import { test } from "../../fixtures/page.fixtures";
// import { expect } from "@playwright/test";
// import { faker } from "@faker-js/faker";

// test("user Registerations", async ({ userRegirationPage }) => {
//     await userRegirationPage.gotoUserRegistration();
//     await expect(userRegirationPage.returnSignUPForm()).toHaveCount(1);

//     //data setup
//     let first_name = faker.person.firstName();
//     let last_name = faker.person.lastName();
//     let userName = `${first_name}${faker.string.uuid()}`;
//     let email = `${userName}@gmail.com`;
//     let phoneNum = faker.phone.number({style:"international"});

//     let addressLine01 = faker.location.streetAddress();
//     let addressLine02 = faker.location.streetAddress();

//     let password = faker.internet.password({ length: 10, memorable: true });

//     await userRegirationPage.fillUserName(userName);
//     await userRegirationPage.fillUserEmail(email);
//     await userRegirationPage.clickSignUpButton();

//     let page = userRegirationPage.getPage();
//     let loginContainer = page.locator(".login-form");


//     await expect(page).toHaveURL(/signup/);
//     //user infor page
//     await expect(loginContainer.getByText("Enter Account Information")).toHaveCount(1);
//     await page.locator("#uniform-id_gender1").click();
//     await page.waitForTimeout(100);
//     await page.locator("#uniform-id_gender2").click();
//     await page.locator("input[type='password']").fill(password);
//     await expect(page.locator("input#name")).toHaveValue(userName);
//     await expect(page.locator("input#email")).toHaveValue(email);

//     let days = page.locator("#days");
//     let months = page.locator("#months");
//     let year = page.locator("#years");

//     await days.selectOption("21");
//     await months.selectOption("2");
//     await year.selectOption("2021");

//     await page.getByRole("checkbox", { name: "newsletter" }).check();
//     await page.getByRole("checkbox", { name: "Receive special offers from our partners!" }).check();

//     //address info
//     await expect(loginContainer.getByText("Address Information")).toHaveCount(1);
//     await page.locator("input#first_name").fill(first_name);
//     await page.locator("input#last_name").fill(last_name);
//     await page.locator("input#company").fill("MCSTAB");
//     await page.locator("input#address1").fill(addressLine01);
//     await page.locator("input#address2").fill(addressLine02);
//     await page.locator("select#country").selectOption("India");
//     await page.locator("input#state").fill("Odisha");
//     await page.locator("input#city").fill("Delhi");
//     await page.locator("input#zipcode").fill("5000");
//     await page.locator("input#mobile_number").fill("1234567");

//     await page.getByRole("button", { name: "Create Account" }).click();

//     await expect(page.locator("h2[data-qa='account-created']")).toHaveCount(1);
//     await expect(page.getByText("Congratulations! Your new account has been successfully created!")).toHaveCount(1);

//     await page.getByRole("link",{name:"Continue"}).click();

//     await page.getByRole("link",{name:" Delete Account"}).click();
//     await expect(page.getByText("Account Deleted!")).toHaveCount(1);
//     await expect(page.getByText("You can create new account to take advantage of member privileges to enhance your online shopping experience with us.")).toHaveCount(1);
//     await expect(page.getByText("Your account has been permanently deleted!")).toHaveCount(1);

//     await page.getByRole("link",{name:"Continue"}).click();
//     await expect(page).toHaveURL("https://automationexercise.com/");

//     await page.pause()

// });

// //npx playwright test -g "user Registerations" --headed