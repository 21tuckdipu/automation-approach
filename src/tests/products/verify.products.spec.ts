import { count, error } from "node:console";
import{test,expect} from "../import.helper";

test.describe("product-related-test-case",async()=>{
 
    test("verify the all-product-functionality",async({productPage})=>{
        await productPage.openWebsite()
        await productPage.navigateToProductTab();
        const cardProduct = await productPage.returnProductCards();

        await expect(productPage.getPage()).toHaveURL(/products/);
        const cardTotalCount = await  cardProduct.count() 
       
        expect(cardTotalCount).toBeGreaterThan(0);
        await productPage.clickFirstCard();
        await expect(productPage.getPage()).toHaveURL(/product_details/)
         expect(await productPage.returnAddToCartLocator()).toHaveCount(1);
         expect(await productPage.returnQuantityField()).toHaveCount(1)
        await productPage.pauseCurrentPage()
    })
})