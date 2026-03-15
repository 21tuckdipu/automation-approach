{ }
import { Locator, Page } from "@playwright/test";
import { Base } from "./base.page";
import { selectBydefaultDropdown } from "../src.index";


export class UserCreationPage extends Base {
    private readonly userCreationPage: Locator;

    private readonly mrRadioButton: Locator;
    private readonly mrsRadioButton: Locator;

    private readonly userPasswordInput: Locator;
    private readonly userNameInput: Locator;
    private readonly userEmailInput: Locator;

    private readonly dayOfBirthDropdown: Locator;
    private readonly monthOfBirthDropdown: Locator;
    private readonly yearOfBirthDropdown: Locator;

    private readonly newLetterCheckbox: Locator;
    private readonly specialOfferCheckbox: Locator;

    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;

    private readonly companyNameInput: Locator;

    private readonly addressLine01Input: Locator;
    private readonly addressLine02Input: Locator;

    private readonly countryDropdown: Locator;
    private readonly stateInput: Locator;
    private readonly cityInput: Locator;
    private readonly zipCodeInput: Locator;

    private readonly phoneNumberInput: Locator;

    private readonly createAccountButton: Locator;


    constructor(protected page: Page) {
        super(page);
        // Page sections
        this.userCreationPage = this.page.getByText("Enter Account Information");

        // Gender
        this.mrRadioButton = this.page.locator("#uniform-id_gender1");
        this.mrsRadioButton = this.page.locator("#uniform-id_gender2");

        // User info
        this.userPasswordInput = this.page.locator("input[type='password']");
        this.userNameInput = this.page.locator("input#name");
        this.userEmailInput = page.locator("input#email");

        // DOB
        this.dayOfBirthDropdown = this.page.locator("#days");
        this.monthOfBirthDropdown = this.page.locator("#months");
        this.yearOfBirthDropdown = this.page.locator("#years");

        // Checkboxes
        this.newLetterCheckbox = this.page.getByRole("checkbox", { name: "newsletter" });
        this.specialOfferCheckbox = this.page.getByRole("checkbox", { name: "Receive special offers from our partners!" });

        // Address
        this.firstNameInput = this.page.locator("input#first_name");
        this.lastNameInput = this.page.locator("input#last_name");

        this.companyNameInput = this.page.locator("input#company");

        this.addressLine01Input = this.page.locator("input#address1");
        this.addressLine02Input = page.locator("input#address2");

        this.countryDropdown = this.page.locator("select#country");
        this.stateInput = this.page.locator("input#state");
        this.cityInput = this.page.locator("input#city");
        this.zipCodeInput = this.page.locator("input#zipcode");

        this.phoneNumberInput = this.page.locator("input#mobile_number");
        this.createAccountButton = this.page.getByRole("button", { name: "Create Account" });

        
    }

    verifyUserCreationPage() {
        return this.userCreationPage;
    }

    returnUserName() {
        return this.userNameInput;
    }
    returnUserEmail() {
        return this.userEmailInput;
    }

    async identifyHasRadioButton(gender: string) {
        if (gender == "mr") {
            await this.mrRadioButton.click();
        } else if (gender == "mrs") {
            await this.mrsRadioButton.click();
        } else {
            console.error(`Type Wrong Gender : ${gender}`);
        }
    }

    async checkNewLetter(status: boolean) {
        if (status) {
            await this.newLetterCheckbox.check();
        } else {
            await this.newLetterCheckbox.uncheck();
        }
    }
    async checkSpecailOffer(status: boolean) {
         if (status) {
            await this.specialOfferCheckbox.check();
        } else {
            await this.specialOfferCheckbox.uncheck();
        }
    }

    async fillFirstName(firstname:string){
        await this.firstNameInput.fill(firstname);
    }

    async fillLastName(lastname:string){
        await this.lastNameInput.fill(lastname);
    }

    async fillPassword(password:string){
        await this.userPasswordInput.fill(password);
    }

    async fillCompanyName(companyName:string){
        await this.companyNameInput.fill(companyName);
    }

    async fillAddressLineOne(address:string){
        await this.addressLine01Input.fill(address);
    }

    async fillAddressLineTwo(address:string){
        await this.addressLine02Input.fill(address);
    }

    async selectCountry(country:string){
        await selectBydefaultDropdown(this.countryDropdown,country);
    }

    async fillSate(state:string){
        await this.stateInput.fill(state);
    }
    
    async fillCity(city:string){
        await this.cityInput.fill(city);
    }

    async fillZipCode(code:string){
        await this.zipCodeInput.fill(code);
    }

    async selectDateOfBirth(date:string,month:string,year:string){
        await selectBydefaultDropdown(this.dayOfBirthDropdown,date);
        await selectBydefaultDropdown(this.monthOfBirthDropdown,month);
        await selectBydefaultDropdown(this.yearOfBirthDropdown,year);
    }
    
    async fillPhoneNumber(number:string){
        await this.phoneNumberInput.fill(number);
    }
    
    async clickCreateAccountButton(){
        await this.createAccountButton.click();
    }

    

}


