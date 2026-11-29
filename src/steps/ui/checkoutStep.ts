import { Then, When } from "@cucumber/cucumber";
import { pageFixture } from "../../support/pageFixture";
import { CheckoutPage } from "../../pages/checkoutPage";
import { expect } from "@playwright/test";



When('je clique sur le bouton proceed to checkout', async function () {
    pageFixture.checkoutPage = new CheckoutPage(pageFixture.page);
    await pageFixture.checkoutPage.proceedToCheckoutClick();
});

Then('je devrais voir le recap de ma commande', async function () {
    await expect(pageFixture.checkoutPage.recapCmd).toHaveText('Address Details');
});

Then('je devrais voir le total de la commande finale', async function () {
    const prixTotal = await pageFixture.checkoutPage.getTotalCmd();
    const montant = Number(String(prixTotal).replace('Rs.', '').trim());
    expect(montant).toBeGreaterThan(0);
});

When('je saisis le commantaire {string}', async function (commantaire: string) {
    await pageFixture.checkoutPage.saisirCommentaire(commantaire);
    await expect(pageFixture.checkoutPage.commentaire)
        .toHaveValue('commande de test');

});

When('je clique sur le bouton place order', async function () {
    await pageFixture.checkoutPage.placeOrderClick();

});

Then('je devrais etre sur la page de paiement', async function () {
    await expect(pageFixture.checkoutPage.paymentWord).toHaveText('Payment');

});

When('je saisis les informations de ma carte bancaire', async function () {
    await pageFixture.checkoutPage.saisirCardInformation();
});

When('je confirme le paiement', async function () {
    await pageFixture.checkoutPage.confirmOrderClick();

});

Then('je devrais voir la confirmation de commande', async function () {
    await expect(pageFixture.checkoutPage.confirmationCmd).toContainText('Order Placed!');
});

Then('le message de confirmation devrait contenir {string}', async function (congratulation: string) {
    await expect(pageFixture.checkoutPage.congratulationsWord).toContainText(congratulation);
});