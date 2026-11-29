import { Before, BeforeAll, Given, Then, When } from "@cucumber/cucumber";
import { APIRequestContext, APIResponse, expect, request } from "@playwright/test";
import { CompteAPI } from "../../api/compteApi";

// déclarer les objets et les variables partagées entre les steps du scénario
let apiContext: APIRequestContext;
let compteAPI: CompteAPI;
let reponse: APIResponse;
let testEmail: string;
let testPassword: string = '12345';
let testData: {
    name: string;
    email: string;
    password: string;
    title: string;
    birth_date: string;
    birth_month: string;
    birth_year: string;
    firstname: string;
    lastname: string;
    company: string;
    address1: string;
    city: string;
    state: string;
    zipcode: string;
    country: string;
    mobile_number: string;
}
// Before: initialisation avant chaque scenario api
Before(async function () {
    apiContext = await request.newContext();
    compteAPI = new CompteAPI(apiContext);
})


Given('l\'api automation exercice est disponible', async function () {
    const reponse = await apiContext.get('https://automationexercise.com/api');
    expect(reponse.status()).toBe(200);
});

Given('un email unique est generees par ce texte', async function () {

    testEmail = `test.${Date.now()}@gmail.com`;
    testData = {
        name: 'houssem',
        email: testEmail,
        password: testPassword,
        title: 'Mr',
        birth_date: '19',
        birth_month: 'november',
        birth_year: '1990',
        firstname: 'houss',
        lastname: 'fff',
        company: 'amazon',
        address1: 'Tunis',
        city: 'Tunis',
        state: 'Tunis',
        zipcode: '7411',
        country: 'Canada',
        mobile_number: '99912233'
    }
    console.log('email généré: ' + testEmail);
});

When('je cree un compte avec les donnees generees', async function () {

    reponse = await compteAPI.createAccount(testData);
    console.log(reponse.status());
    console.log(reponse);

});

Then('le code de reponse devrait etre {int}', async function (expectedCode: number) {
    const body = await compteAPI.parseReponse(reponse);
    console.log(body);
    expect(body.codeReponse).toBe(expectedCode);
});

Then('le message de reponse devrait contenir {string}', async function (expectedMessage) {

    const body = await compteAPI.parseReponse(reponse);
    expect(body.messageReponse).toContain(expectedMessage);
    console.log("Message obtenu" + body.messageReponse);
});


When('je recupere les details du compte par email', async function () {

    reponse = await compteAPI.getUserByEmail(testEmail, testPassword);
    console.log('Statut get' + reponse.status());
});

Then('les details devraient contenir le nom de l\'utilisateur', async function () {

    const body = await compteAPI.parseReponse(reponse);

    // vérifier que l'objet user existe dans la répponse
    expect(body.userResponse).toBeDefined();
    // vérifier que le champ name existe dans l'objet user
    expect((body.userResponse).name).toBeDefined();
    // vérifier que l'email retourné correspond à l'email de test
    expect((body.userResponse).email).toBeDefined();

});

When('je met à jour les donnees du compte avec {string}', async function (newName) {

    const updateData= {
        ...testData,
        name: newName,
        firstname: newName
    }
    reponse= await compteAPI.updateAccount(updateData);
    console.log(reponse.status());

});


When('je supprime le compte', async function () {

  reponse= await compteAPI.deleteAccount(testEmail, testPassword);
  
});