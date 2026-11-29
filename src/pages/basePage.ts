import { Page } from "@playwright/test";


export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Accepter la page (pop-up) cookies si elle est présente
    async acceptCookies(): Promise<void> {
        try {
            await this.page.locator('button[aria-label="Consent"]').click({ timeout: 2000 });
        } catch {
            console.log("pop-up absebte")
        }
    }
}