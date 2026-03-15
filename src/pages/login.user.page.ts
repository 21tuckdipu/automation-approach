import { Locator, Page } from "@playwright/test";
import{Base} from "./base.page";

export class LoginUserPage extends Base{

    private readonly signUserEmailInput :Locator;
    private readonly signUserPasswordInput:Locator;
    private readonly signInButton:Locator;
    private readonly gotoLoginUrl:string;
    private readonly logoutButton:Locator;

    constructor(protected page:Page){
        super(page);
        this.gotoLoginUrl = "/login";
        this.signUserEmailInput = this.page.locator("input[data-qa='login-email']");
        this.signUserPasswordInput = this.page.locator("input[name='password']");
        this.signInButton = this.page.getByRole("button",{name:"Login"});
        this.logoutButton = this.page.getByRole("link",{name:"Logout"});
    }

    returnLogoutButton(){
        return this.logoutButton;
    }

    returnGetByTextLocator(expectedResponse:string){
        return this.page.getByText(expectedResponse)
    }

    async gotoLoginURL(){
        await this.page.goto(this.gotoLoginUrl);
    }

    async fillEmail(userEmail:string){
        await this.signUserEmailInput.fill(userEmail);
    }

    async fillPassword(password:string){
        await this.signUserPasswordInput.fill(password);
    }

    async clickOnLoginButton(){
        await this.signInButton.click();
    }

   
}