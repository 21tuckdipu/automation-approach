{ }
import { Locator, Page } from "@playwright/test";
import { Base } from "./base.page";

export class UserSignUpPage extends Base {

    private readonly signUpForm: Locator;
    private readonly userNameInput: Locator;
    private readonly userEmailInput: Locator;
    private readonly signUpButton: Locator;

    constructor(protected page: Page) {
        super(page);
        this.signUpForm = this.page.locator(".signup-form");
        this.userNameInput = this.page.locator("input[data-qa='signup-name']");
        this.userEmailInput = this.page.locator("input[data-qa='signup-email']");
        this.signUpButton = this.page.getByRole("button", { name: "SignUp" });
    }

    returnSignUPForm() {
        return this.signUpForm
    }

    async gotoUserRegistration() {
        await this.page.goto("/login");
    }

    async fillUserName(username: string) {
        await this.userNameInput.fill(username);
    }

    async fillUserEmail(userEmail: string) {
        await this.userEmailInput.fill(userEmail);
    }

    async clickSignUpButton() {
        await this.signUpButton.click();
    }


}