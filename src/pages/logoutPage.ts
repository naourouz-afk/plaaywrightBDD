import { BasePage } from "./basePage";
import { Locator, Page } from '@playwright/test';


export class LogoutPage extends BasePage {

    // déclarer les locators

    readonly logoutBtn: Locator;
    // Constructeur
    constructor(page: Page) {
        super(page);
        this.logoutBtn = this.page.locator('.fa.fa-lock');
}
async logoutClick(): Promise<void> {
        await this.logoutBtn.click();
    }
}
    