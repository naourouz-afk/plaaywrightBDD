# Formation Playwright BDD

Projet de tests automatisés en TypeScript combinant **Cucumber/Gherkin**, **Playwright** et **Allure**. Il couvre l'interface utilisateur du site Automation Exercise ainsi que les opérations CRUD de son API.

## Fonctionnalités testées

### Interface utilisateur

- Authentification valide et invalide
- Affichage et recherche de produits
- Affichage du détail d'un produit
- Ajout de produits au panier
- Modification de la quantité
- Parcours de checkout et paiement
- Déconnexion

### API

- Création d'un compte
- Consultation d'un compte par email
- Modification d'un compte
- Suppression d'un compte

## Technologies

- Node.js
- TypeScript
- Cucumber.js
- Playwright
- Allure Report
- YAML pour la configuration du paiement

## Prérequis

- Node.js 18 ou version supérieure
- npm
- Chrome/Chromium installé via Playwright
- Allure Commandline pour générer les rapports HTML

## Installation

```bash
npm install
npx playwright install chromium
```

## Structure du projet

```text
src/
  features/
    ui/                 Scénarios Gherkin de l'interface utilisateur
    api/                Scénarios Gherkin de l'API
  steps/
    ui/                 Définitions des étapes UI
    api/                Définitions des étapes API
  pages/                Page objects Playwright
  hooks/
    hooks.ts            Cycle de vie des scénarios
  support/
    pageFixture.ts      Instances partagees entre les steps
config/
  config.yaml           Informations de paiement
  configLoader.ts       Chargement de la configuration YAML
scripts/
  generate-report.js    Génération et ouverture du rapport Allure
rapports/               Captures, vidéos et rapports Cucumber
allure-results/         Résultats bruts Allure
allure-report/          Rapports Allure générés
```

## Exécution des tests

La configuration actuelle sélectionne par défaut le tag `@delete`.

```bash
npm test
```

Pour lancer un scénario ou une famille de scénarios avec ses tags :

```bash
npx cucumber-js --config cucumber.config.js --tags "@connexion"
npx cucumber-js --config cucumber.config.js --tags "@panier"
npx cucumber-js --config cucumber.config.js --tags "@checkout"
npx cucumber-js --config cucumber.config.js --tags "@apiCompte"
```

Plusieurs tags peuvent être combinés :

```bash
npx cucumber-js --config cucumber.config.js --tags "@apiCompte and @create"
```

Le mode dry-run vérifie les étapes Gherkin sans exécuter le navigateur :

```bash
npm run test:dry
```

## Rapports

Les rapports Cucumber sont produits dans `rapports/cucumber-report.json` et `rapports/cucumber-report.html`.

Les tests génèrent également des résultats Allure dans `allure-results/`. Pour créer et ouvrir un rapport Allure :

```bash
npm run report
```

Chaque rapport Allure est enregistré dans un dossier horodaté sous `allure-report/`.

## Captures et vidéos

Le hook Cucumber :

- Lance Chromium une fois pour toute la suite
- Crée un contexte Playwright isolé pour chaque scénario
- Enregistre les scénarios en vidéo au format WebM
- Génère une capture d'écran lors d'un échec
- Joint les captures et les vidéos aux résultats Allure

Les fichiers sont enregistrés dans :

- `rapports/screenshots/`
- `rapports/video/`

## Configuration du paiement

Les informations utilisées pendant le checkout sont définies dans `config/config.yaml` :

```yaml
payment:
  cardName: "naourous"
  cardNumber: "123456"
  cvc: "123"
  expiryMounth: "02"
  expiryYear: "2030"
```

Modifiez ces valeurs selon les données de test souhaitées. N'ajoutez jamais de véritables données bancaires ou secrets dans un dépôt versionné.

## Architecture

Le projet suit le modèle Page Object :

1. Les fichiers `.feature` décrivent les comportements attendus en Gherkin.
2. Les fichiers `src/steps/**/*.ts` associent chaque étape à une définition Cucumber.
3. Les classes `src/pages/*.ts` encapsulent les locators et les actions Playwright.
4. `pageFixture` partage la page Playwright et les instances des pages entre les steps.
5. `hooks.ts` initialise les navigateurs, contextes, captures et vidéos.
