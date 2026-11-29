import { Then, When } from "@cucumber/cucumber";
import { pageFixture } from "../../support/pageFixture";
import { LogoutPage } from "../../pages/logoutPage";
import { expect } from "@playwright/test";

let logoutPage: LogoutPage;
When('je clique sur le bouton logout', async function () {
   pageFixture.logoutPage = new LogoutPage(pageFixture.page);
      await pageFixture.logoutPage.logoutClick();
});

Then('je devrais être sur la page de déconnexion', async function () {
  await expect (pageFixture.page).toHaveURL('https://www.automationexercise.com/login');
});