import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium } from "@playwright/test";
import { pageFixture } from "../support/pageFixture";
import { ProductsPage } from "../pages/produitPage";
import { PanierPage } from "../pages/panierPage";
import *as fs from 'fs';

// test github action
let browser: Browser;
let context: BrowserContext;

setDefaultTimeout(60000);

BeforeAll(async function () {
    //lancer le navigateur 
    browser = await chromium.launch({ headless: false });
    console.log('navigateur lancé');
})

Before(async function () {
    // Créer un contexte isolé pour chaque scénario
    context = await browser.newContext({
        // Activer l'enregistrement vidéo de la session du scénario
        recordVideo: {
            // Sauvegarder les vidéos dans le dossier des rapports
            dir: './rapports/video/',
            // Définir la résolution de la vidéo en 720p
            size: { width: 1280, height: 720 }
        }
    });
    pageFixture.page = await context.newPage();

    pageFixture.page.setDefaultNavigationTimeout(30000);
    pageFixture.productsPage = new ProductsPage(pageFixture.page);
    pageFixture.panierPage = new PanierPage(pageFixture.page);

})

After(async function ({ pickle, result }) {

    //Générer un screenshot si le scénario a échoué
    if (result?.status === Status.FAILED) {
        const img = await pageFixture.page.screenshot({
            path: `./rapports/screenshots/${pickle.name}.png`,
            type: 'png'
        });

        await this.attach(img, 'image/png');

    }

    //Fermer la page
    await pageFixture.page.close();
    await context.close();

    // gérer la video selon le statut du scenario
    // recupérer le chemin video path
    const videoPath = await pageFixture.page.video()?.path();
    if (result?.status === Status.FAILED && videoPath) {
        const video = fs.readFileSync(videoPath);
        await this.attach(video, 'video/webm');
    }
})

AfterAll(async function () {
    //fermer le navigateur
    await browser.close();
})
