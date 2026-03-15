import { Locator, Page } from "@playwright/test";
import { Base } from "./base.page";


export class AccountCreatedPage extends Base {

    private readonly accountCreatedURL: RegExp;
    private readonly successTitleMsg: Locator;
    private readonly congratulationText: Locator;
    private readonly otherInfoText: Locator;

    private readonly countinueButton:Locator;
    private readonly deleteAccountButton:Locator;

    constructor(protected page: Page) {
        super(page);

        this.accountCreatedURL = /account_created/;
        this.successTitleMsg = this.page.getByText("Account Created!");
        this.congratulationText = this.page.getByText("Congratulations! Your new account has been successfully created!");

        this.otherInfoText = this.page.getByText("You can now take advantage of member privileges to enhance your online shopping experience with us.")

        this.countinueButton = this.page.getByRole("link",{name:"Continue"});
        this.deleteAccountButton =  this.page.getByRole("link",{name:" Delete Account"});
    }

    returnExpectedURL(){
        return this.accountCreatedURL;
    }

    returnCongratulationText(){
        return this.congratulationText;
    }

    returnSuccessMsg(){
       return this.successTitleMsg;
    }

    returnOtherText(){
        return this.otherInfoText;
    }
      returnDeleteButton(){
        return this.deleteAccountButton;
    }


    async clickOnContinueButton(){
        await this.countinueButton.click();
    }
}