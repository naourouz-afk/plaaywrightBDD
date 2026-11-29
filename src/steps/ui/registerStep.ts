import { randomInt, randomUUID } from "node:crypto";
import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { RegisterPage } from "../../pages/register.page";
import { pageFixture } from "../../support/pageFixture";

type AccountDetails = {
    title: "Mr." | "Mrs.";
    password: string;
    day: string;
    month: string;
    year: string;
    firstName: string;
    lastName: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
};

const choose = <T>(values: readonly T[]): T => values[randomInt(values.length)];

let registerPage: RegisterPage;
let signupName = "";
let signupEmail = "";
let accountDetails: AccountDetails;

Given("je suis sur la page d'inscription", async function () {
    registerPage = new RegisterPage(pageFixture.page);
    await registerPage.navigate();

    const uniqueId = randomUUID();
    signupName = `Test User ${uniqueId.slice(0, 8)}`;
    signupEmail = `bdd.${uniqueId}@example.com`;
    accountDetails = {
        title: randomInt(2) === 0 ? "Mr." : "Mrs.",
        password: `Test-${randomUUID()}!`,
        day: String(randomInt(1, 29)),
        month: choose([
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December",
        ]),
        year: String(randomInt(1950, 2022)),
        firstName: choose(["Alex", "Sam", "Taylor", "Jordan", "Casey"]),
        lastName: `Test${uniqueId.slice(0, 6)}`,
        address: `${randomInt(1, 1000)} Test Street`,
        country: choose([
            "India", "United States", "Canada", "Australia",
            "Israel", "New Zealand", "Singapore",
        ]),
        state: `State${randomInt(1, 1000)}`,
        city: `City${randomInt(1, 1000)}`,
        zipcode: String(randomInt(10000, 99999)),
        mobileNumber: String(randomInt(1000000000, 9999999999)),
    };
});

When("je saisis le nom généré", async function () {
    await registerPage.fillName(signupName);
});

When("je saisis l'adresse email dynamique", async function () {
    await registerPage.fillEmail(signupEmail);
});

When("je clique sur le bouton d'inscription", async function () {
    const emailIsValid = await registerPage.signupEmailInput.evaluate(
        input => (input as HTMLInputElement).checkValidity()
    );
    if (!signupName || !emailIsValid) {
        throw new Error("Les données générées pour le nom ou l'adresse email sont invalides.");
    }
    await registerPage.clickSignup();
});

Then('je suis redirigé vers la page {string}', async function (url: string) {
    await expect(pageFixture.page).toHaveURL(url);
});

Then("le formulaire des informations du compte est affiché", async function () {
    await expect(registerPage.accountInformationHeading).toBeVisible();
});

Then("le nom et l'adresse email du compte sont préremplis", async function () {
    await expect(registerPage.accountNameInput).toHaveValue(signupName);
    await expect(registerPage.accountEmailInput).toHaveValue(signupEmail);
});

When("je renseigne des informations de compte aléatoires", async function () {
    await registerPage.selectTitle(accountDetails.title);
    await registerPage.fillAccountPassword(accountDetails.password);
    await registerPage.selectBirthDay(accountDetails.day);
    await registerPage.selectBirthMonth(accountDetails.month);
    await registerPage.selectBirthYear(accountDetails.year);
    await registerPage.fillFirstName(accountDetails.firstName);
    await registerPage.fillLastName(accountDetails.lastName);
    await registerPage.fillAddress(accountDetails.address);
    await registerPage.selectCountry(accountDetails.country);
    await registerPage.fillState(accountDetails.state);
    await registerPage.fillCity(accountDetails.city);
    await registerPage.fillZipcode(accountDetails.zipcode);
    await registerPage.fillMobileNumber(accountDetails.mobileNumber);
});

When('je clique sur le bouton {string}', async function (buttonName: string) {
    if (buttonName !== "Create Account") {
        throw new Error(`Le bouton "${buttonName}" n'est pas pris en charge.`);
    }
    await registerPage.clickCreateAccount();
});

Then('je devrais voir la confirmation {string}', async function (confirmation: string) {
    await expect(registerPage.accountCreatedHeading).toHaveText(new RegExp(confirmation, "i"));
});
