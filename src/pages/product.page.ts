import { Locator, Page } from "@playwright/test";
import{Base} from "./base.page";

export class ProductPage extends Base{
    
    private readonly productTab:Locator;
    private readonly productCardContainer:Locator;
    private readonly addToCartButton :Locator;
    private readonly quantityInput:Locator;
    constructor(protected page:Page){
        super(page);
        this.productTab= page.getByRole("link",{name:"Products"});
        this.productCardContainer = page.locator(".features_items .col-sm-4");
        this.addToCartButton = page.getByRole("button",{name:"Add to cart"});
        this.quantityInput = page.locator("#quantity")
    }

    async navigateToProductTab(){
        await this.productTab.click()
    }

    async returnProductCards(){
        return this.productCardContainer
    }

    async clickFirstCard(){
        const firstCard = this.productCardContainer.first();
        await firstCard.getByRole("link").filter({hasText:"View Product"}).click();
    }

    async returnAddToCartLocator(){
        return this.addToCartButton
    }
    async returnQuantityField(){
        return this.quantityInput
    }
}