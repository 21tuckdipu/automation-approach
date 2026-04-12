import { Page } from "@playwright/test";

export class Base {
    constructor(protected page: Page) { }

    getPage(): Page {
        return this.page
    }
    async openWebsite(){
        await this.page.goto("/",{waitUntil:"load"})
    }

    async pauseCurrentPage() {
        await this.page.pause();
    }
    async takeScreenShot(name: string) {
        await this.page.screenshot({ fullPage: true })
    }
    async waitForPageLoad() {
        await this.page.waitForLoadState("load");
    }

    async reloadCurrentPage() {
        await this.page.reload();
    }

    
    returnGetByTextLocator(expectedResponse:string){
        return this.page.getByText(expectedResponse)
    }
    

}