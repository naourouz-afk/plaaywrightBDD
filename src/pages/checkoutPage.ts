import { config } from "../../config/configLoader";
import { BasePage } from "./basePage";
import { Locator, Page } from '@playwright/test';


export class CheckoutPage extends BasePage {

    // déclarer les locators

    readonly proceedToCheckoutBtn: Locator;
    readonly recapCmd: Locator;
    readonly totalCmd: Locator;
    readonly commentaire: Locator;
    readonly placeOrderBtn: Locator;
    readonly paymentWord: Locator;
    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expirationMounth: Locator;
    readonly expirationyear: Locator;
    readonly confirmOrderBtn: Locator;
    readonly confirmationCmd: Locator;
    readonly congratulationsWord: Locator;

    constructor(page: Page) {
        super(page);
        this.proceedToCheckoutBtn = this.page.locator('a.check_out');
        this.recapCmd = this.page.locator('.step-one h2').first();
        this.totalCmd = this.page.locator('#cart_info tbody tr:last-child .cart_total_price');
        this.commentaire = this.page.locator('textarea[name="message"]');
        this.placeOrderBtn = this.page.locator('//a[normalize-space()="Place Order"]');
        this.paymentWord = this.page.locator('.heading');
        this.nameOnCard = this.page.locator('[data-qa= "name-on-card"]');
        this.cardNumber = this.page.locator('[data-qa= "card-number"]');
        this.cvc = this.page.locator('[data-qa= "cvc"]');
        this.expirationMounth = this.page.locator('[data-qa= "expiry-month"]');
        this.expirationyear = this.page.locator('[data-qa= "expiry-year"]');
        this.confirmOrderBtn = this.page.locator('[data-qa="pay-button"]');
        this.confirmationCmd = this.page.locator('h2[class="title text-center"] b');
        this.congratulationsWord = this.page.locator('div[class="col-sm-9 col-sm-offset-1"] p')


    }
    async proceedToCheckoutClick(): Promise<void> {
        await this.proceedToCheckoutBtn.click();
    }

    async getTotalCmd(): Promise<string> {
        return await this.totalCmd.textContent() ?? '';
    }
    async saisirCommentaire(commantaire: string): Promise<void> {
        await this.commentaire.fill(commantaire);
    }
    async placeOrderClick(): Promise<void> {
        await this.placeOrderBtn.click();
    }


    async saisirCardInformation(): Promise<void> {
        /*
        await this.nameOnCard.fill(process.env.NAME_ON_CARD || "");
        await this.cardNumber.fill(process.env.CARD_NUMBER || "");
        await this.cvc.fill(process.env.CVC || "");
        await this.expirationMounth.fill(process.env.EXPIRATION_MOUNTH || "");
        await this.expirationyear.fill(process.env.EXPIRATION_YEAR || "");
        */
        await this.nameOnCard.fill(config.payment.cardName);
        await this.cardNumber.fill(config.payment.cardNumber);
        await this.cvc.fill(config.payment.cvc);
        await this.expirationMounth.fill(config.payment.expiryMounth);
        await this.expirationyear.fill(config.payment.expiryYear);


    }


    async confirmOrderClick(): Promise<void> {
        await this.confirmOrderBtn.click();
    }

}