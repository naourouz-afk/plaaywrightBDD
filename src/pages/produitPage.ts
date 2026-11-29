import { BasePage } from "./basePage";
import { Locator, Page } from '@playwright/test';


export class ProductsPage extends BasePage {
   

    // déclarer les locators
    readonly btnProduct: Locator;
    readonly productList: Locator;
    readonly productItem: Locator;
    readonly searchInput: Locator;
    readonly searchBtn: Locator;
    readonly viewProductBtn: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly productDes: Locator;


    constructor(page: Page) {
        super(page);
        this.btnProduct = this.page.locator('a[href="/products"]');
        this.productList = this.page.locator('.features_items');
        this.productItem = this.page.locator('.features_items .col-sm-4');
        this.searchInput= this.page.locator('#search_product');
        this.searchBtn= this.page.locator('#submit_search');
        this.viewProductBtn= this.page.locator('a[href="/product_details/1"]');
        this.productName= this.page.locator('.product-information h2');
        this.productPrice= this.page.locator('.product-information span span');
        this.productDes= this.page.locator('.product-information p').nth(1);
        
    }

    async clickBtnProduct(): Promise<void> {
        await this.btnProduct.click();
    }

    async getProductCount(): Promise<number> {
        return await this.productItem.count();
    }

    async searchProduct(nomProduit: string): Promise<void>{
  
        await this.searchInput.fill(nomProduit);
        await this.searchBtn.click();

    }


    async getSearchResultText(): Promise<string[]>{

        //
        const count= await this.productItem.count();
        const nomProduits: string[]= [];
        
        for(let i=0; i<count; i++){
            const text= await this.productItem.nth(i).locator('.productinfo p').textContent()?? '';
            nomProduits.push(text.toLowerCase().trim());   
        }
        return nomProduits;

    }
    async clickBtnViewProduct(): Promise<void>{
        await this.viewProductBtn.click();
    }

    async getProductName(): Promise<string>{
        return await this.productName.textContent()??'';

    }

    async getProducPrice(): Promise<string>{
        return await this.productPrice.textContent()??'';

    }
async getProducDescription(): Promise<string>{
        return await this.productDes.textContent()??'';

    }
}