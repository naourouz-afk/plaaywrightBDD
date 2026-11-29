import { Then, When } from "@cucumber/cucumber";
import { PanierPage } from "../../pages/panierPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";


//Scénario1
When('je survole le premier produit', async function () {
  pageFixture.panierPage = new PanierPage(pageFixture.page);
  await pageFixture.panierPage.survolerProduit();
  this.prixProduit = await pageFixture.panierPage.getProductPrice();
});

When('je clique sur le bouton Add to card du premier produit', async function () {
  
  console.log("Bouton visible :", await pageFixture.panierPage.addtocardBtn.isVisible());

    console.log("Bouton présent :", await pageFixture.panierPage.addtocardBtn.count());

    await pageFixture.panierPage.addToCardClick();
});

Then('un pop-up de confirmation d\'ajout devrait s\'afficher', async function () {
  await expect(pageFixture.panierPage.popUPConf).toBeVisible();
});

When('je clique sur le lien View Cart', async function () {
  await pageFixture.panierPage.clickViewCart();
});

Then('je verifie la page panier', async function () {
  await expect(pageFixture.panierPage.shoppingCartWord).toContainText('Shopping Cart');

});

Then('mon panier devrait contenir {int} produit', async function (quantite: number) {
  await expect(pageFixture.panierPage.panierItem).toHaveCount(quantite);

});

Then('je devrait voir le produit dans le panier', async function () {
  await expect(pageFixture.panierPage.panierItem).toBeVisible();

});

Then('le panier devrait afficher un prix valide', async function () {

  await expect(pageFixture.panierPage.productPanierprice).toHaveText(this.prixProduit);
});

// Scenario2

When('je clique sur le bouton Add to card', async function () {
  this.prixProduit2 = await pageFixture.panierPage.getProductPrice2();
  await pageFixture.panierPage.clickAddToCart2();
});

Then('le panier devrait afficher un prix conforme', async function () {
  await expect(pageFixture.panierPage.productPanierprice).toHaveText(this.prixProduit2);
});

// Scenario3
When('je mets la quantite à {int}', async function (qtt: number) {
  await pageFixture.panierPage.setquantite(qtt);
  console.log("Quantité saisie :", await pageFixture.panierPage.addquantite.inputValue());
});

Then('mon panier devrait contenir une quantite egal à {int}', async function (qtt: number) {
  
    const quantite = await pageFixture.panierPage.getQuantiteViewCart();

    console.log("Quantité récupérée :", quantite);

    expect(Number(quantite)).toBe(qtt);

});

Then('le prix total du produit devrait etre egal prix unitaire multiplié par {int}', async function (qtt: number) {

    const prixUnitaireText = await pageFixture.panierPage.getPriceViewCart();
    const prixTotalText = await pageFixture.panierPage.getTotalViewCart();

    const extractPrice = (text: string): number => {
        return Number(text.replace('RS', '').trim());
    };

    const prixUnitaire = extractPrice(prixUnitaireText);
    const prixTotal = extractPrice(prixTotalText);

    expect(prixTotal).toBe(prixUnitaire * qtt);
});

