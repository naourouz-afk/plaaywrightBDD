import { BasePage } from "./basePage";
import { expect, Locator, Page } from '@playwright/test';


export class PanierPage extends BasePage {

    // déclarer les locators

    readonly premierProduit: Locator;
    readonly productPrice: Locator;
    readonly addtocardBtn: Locator;
    readonly popUPConf: Locator;
    readonly viewCartLink: Locator;
    readonly shoppingCartWord: Locator;
    readonly panierItem: Locator;
    readonly productPanierprice: Locator;
    readonly addToCart2: Locator;
    readonly productPrice2: Locator;
    readonly addquantite: Locator;
    readonly qttViewCart: Locator;
    readonly priceViewCart: Locator;
    readonly totalViewCart: Locator;



    constructor(page: Page) {
        super(page);
        this.premierProduit = this.page.locator('.features_items .col-sm-4').first();
        this.productPrice = this.premierProduit.locator('.product-overlay h2');
        this.addtocardBtn = this.premierProduit.locator('.product-overlay a.add-to-cart');
        this.popUPConf = this.page.locator('#cartModal');
        this.viewCartLink = this.page.locator('#cartModal a[href="/view_cart"]');
        this.shoppingCartWord = this.page.locator('//section[@id="cart_items"]//li[@class="active"]');
        this.panierItem = this.page.locator('#product-1');
        this.productPanierprice = this.page.locator('#cart_info_table tbody tr td.cart_price p');
        this.addToCart2= this.page.locator('.btn.btn-default.cart')
        this.productPrice2= this.page.locator('.product-information span span');
        
        this.addquantite= this.page.locator('#quantity');
        this.qttViewCart= this.panierItem.locator('.cart_quantity button');
        this.priceViewCart= this.panierItem.locator('.cart_price p');
        this.totalViewCart= this.panierItem.locator('.cart_total p');
    }

    async survolerProduit(): Promise<void> {

        await this.premierProduit.hover();
    }
    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() ?? '';
    }
    async addToCardClick(): Promise<void> {
         // Attendre que le bouton soit visible
    await expect(this.addtocardBtn).toBeVisible();

    // Cliquer sur Add to Cart
    await this.addtocardBtn.click();

    // Attendre l'affichage du popup
    await expect(this.popUPConf).toBeVisible({ timeout: 10000 });
    }

    async clickViewCart(): Promise<void> {
        await this.viewCartLink.click();
    }
    async clickAddToCart2(): Promise<void> {
        await this.addToCart2.click();
    }
    async getProductPrice2(): Promise<string> {
        return await this.productPrice2.textContent() ?? '';
    }
    async setquantite(quantite: number): Promise<string>{
        await this.addquantite.fill(quantite.toString());
        return this.addquantite.inputValue();
    }
    async getQuantiteViewCart(): Promise<string>{
        return await this.qttViewCart.textContent()??'';
    }
    async getPriceViewCart(): Promise<string>{
        return await this.priceViewCart.textContent()??'';
    }
    async getTotalViewCart(): Promise<string>{
        return await this.totalViewCart.textContent()??'';
    }

}