import { Then, When } from "@cucumber/cucumber";
import { ProductsPage } from "../../pages/produitPage";
import { expect } from "@playwright/test";
import { pageFixture } from "../../support/pageFixture";

let produitPage: ProductsPage;


When('je clique sur le bouton products', async function () {

    await pageFixture.productsPage.clickBtnProduct();

});
// Scénario1
Then('je devrais voir la liste des produits', async function () {
    expect(await pageFixture.productsPage.productList).toBeVisible();

});

Then('le nombre de produits affiché devrait etre supérieur à {int}', async function (count: number) {
    expect(await pageFixture.productsPage.getProductCount()).toBeGreaterThan(count);
});

// Scénario2
When('je recherche le produit {string}', async function (nomProduit) {

    await pageFixture.productsPage.searchProduct(nomProduit);

});

Then('je devrais voir un resultat de recherche', async function () {

    await expect(pageFixture.productsPage.productItem.first()).toBeVisible();

});

Then('chaque résultat devrait contenir le mot {string}', async function (textAttendu) {

    const tabObtenu = await pageFixture.productsPage.getSearchResultText();
    for (const textObtenu of tabObtenu) {
        console.log(textObtenu);
        expect(textObtenu).toContain(textAttendu.toLowerCase());
    }
});
// Scénario3
When('je clique sur le premier produit', async function () {

    await pageFixture.productsPage.clickBtnViewProduct();

});

Then('je devrais voir le nom du produit', async function () {

    const name= await pageFixture.productsPage.getProductName();
    expect (name.length).toBeGreaterThan(0);

});

Then('je devrais voir le prix du produit', async function () {
    expect (await pageFixture.productsPage.getProducPrice()).toContain('Rs.');

});

Then('je devrais voir la description du produit', async function () {
   expect (await pageFixture.productsPage.getProducDescription()).toContain('Availability:');

});
