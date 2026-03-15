import { Locator } from "@playwright/test";

export async function selectBydefaultDropdown( locator:Locator, value:string){
    await locator.selectOption(value);
}