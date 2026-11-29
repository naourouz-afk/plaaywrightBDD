# Documentation technique - Formation Playwright BDD

## 1. Presentation generale du projet

### 1.1 Identite du projet

- **Nom du paquet npm :** `formationplaywrightbbd`
- **Repertoire source principal :** `src/`
- **Nature du projet :** suite de tests automatises UI et API
- **Langue des s pecifications :** français

Le nom du produit applicatif cible est identifiable dans le code sous la forme **Automation Exercise**. L'application externe est accessible depuis les URL `https://www.automationexercise.com`.

### 1.2 Objectif principal

Le projet valide les comportements applicatifs d'une boutique web de demonstration par des specifications Gherkin executees avec Cucumber, Playwright et TypeScript.

Il couvre deux types de validation :

1. les parcours utilisateur exposes dans l'interface web ;
2. les operations CRUD exposees par l'API de comptes utilisateurs.

Le projet répond donc au besoin de former ou verifier des automatismes de test sur des flux métier courants : authentification, consultation de produits, panier, commande, paiement simulé, déconnexion et gestion d'un compte.

### 1.3 Fonctionnalites identifiees

| Domaine | Fonctionnalites couvertes |
|---|---|
| Authentification | Connexion valide, identifiants invalides, validation des champs obligatoires |
| Produits | Liste des produits, recherche, nombre de produits, détail d'un produit |
| Panier | Ajout depuis la liste, ajout depuis le détail, quantité, prix unitaire et prix total |
| Commande | Récapitulatif, total, commentaire, page de paiement |
| Paiement | Saisie des informations de carte, confirmation et message de succès |
| Session | Déconnexion |
| API | Création, lecture, mise à jour et suppression d'un compte |

### 1.4 Modules fonctionnels

- `features/ui/` : scenarios Gherkin UI ;
- `features/api/` : scenarios Gherkin API ;
- `steps/ui/` : association des phrases Gherkin aux actions Playwright ;
- `steps/api/` : association des phrases Gherkin aux appels API ;
- `pages/` : Page Objects de l'interface ;
- `api/` : service d'accès aux endpoints comptes ;
- `hooks/` : cycle de vie du navigateur et des contextes ;
- `support/` : partage des instances Playwright ;
- `config/` : chargement de la configuration du paiement.

### 1.5 Acteurs

- **Utilisateur enregistré** : parcourt les écrues, se connecte, manipule le panier et passe commande.
- **Testeur automatisé** : exerce l'application par Cucumber et Playwright.
- **Automation Exercise** : application web et API externes utilisées comme système testé.

### 1.6 Perimetre

Le projet ne contient pas d'application métier à déployer. Il contient uniquement une suite d'automatisation externe contre https://www.automationexercise.com.

Un stockage applicatif local, une base de données propre au projet et un backend maison ne sont pas identifiés dans le code source.

---

## 2. Stack technique

### 2.1 Tableau des technologies

| Technologie | Version identifiée | Rôle | Emplacement principal |
|---|---|---|---|
| TypeScript | 5.9.3 | Implémentation des steps, hooks, Page Objects et service API | `src/**/*.ts`, `config/**/*.ts` |
| Node.js | Non identifié dans le code | Exécution des scripts Cucumber et JavaScript | `package.json`, scripts npm |
| npm | Gestionnaire identifié ; version non indiquée | Installation et lancement des dépendances | `package-lock.json`, `package.json` |
| Cucumber.js | 13.3.0 | Interprétation Gherkin et exécution des scenarios | `src/features/**/*.feature`, `src/steps/**/*.ts`, `cucumber.config.js` |
| Playwright Test | 1.64.1 | Navigation, locators, actions UI, APIRequestContext et assertions | `src/pages/`, `src/hooks/`, `src/steps/api/` |
| ts-node | 10.9.2 | Chargement TypeScript à l'exécution | `tsconfig.json`, `cucumber.config.js` |
| dotenv | 17.2.3 environ selon le package verrouillé | Chargement des variables d'environnement UI | `.env`, `src/pages/connexionPage.ts` |
| js-yaml | 4.1.0 environ selon le package verrouillé | Lecture de la configuration YAML | `config/configLoader.ts`, `config/config.yaml` |
| Allure CucumberJS | 3.13.0 | Publication des resultats Cucumber vers Allure | `cucumber.config.js`, `allure-results/` |
| Allure Playwright | 3.13.0 | Bibliothèque Allure liée à Playwright disponible dans les dépendances | Déclaration dans `package.json` |
| rimraf | 6.1.4 | Nettoyage des dossiers de rapports | scripts npm |

`@types/node` est déclaré en 26.6.5. Chrome/Chromium est utilisé comme navigateur via `@playwright/test`.

### 2.2 Build, compilation et qualité

- Le chargement TypeScript utilise `ts-node/register` sans compilation npm dédiée.
- `tsconfig.json` cible `ES2022`, utilise les modules `CommonJS`, `esModuleInterop` et le mode strict.
- Aucun framework ESLint, Prettier ou Sonar n'est identifié.
- Aucun script de build de production n'est identifié.
- Aucun pipeline CI/CD n'est identifiable dans les fichiers à la racine ou dans `.github/`.

---

## 3. Structure et organisation du projet

### 3.1 Arborescence simplifiée

```text
formationPlaywrightBBD/
├── src/
│   ├── features/
│   │   ├── ui/                 Specifications Gherkin UI
│   │   └── api/                Specifications Gherkin API
│   ├── steps/
│   │   ├── ui/                 Defintions des steps UI
│   │   └── api/                Defintions des steps API
│   ├── pages/                  Page Objects Playwright
│   │   └── basePage.ts         Comportements communs
│   ├── api/
│   │   └── compteApi.ts        Service API des comptes
│   ├── hooks/
│   │   └── hooks.ts            BeforeAll, Before, After, AfterAll
│   └── support/
│       └── pageFixture.ts      État Playwright partagé
├── config/
│   ├── config.yaml             Paramètres de paiement
│   └── configLoader.ts         Chargement YAML
├── scripts/
│   └── generate-report.js      Creation et ouverture d'un rapport Allure
├── rapports/                   Rapports Cucumber et pièces jointes
├── allure-results/             Résultats bruts Allure
├── allure-report/              Rapports Allure générés
├── cucumber.config.js          Configuration Cucumber principale
├── tsconfig.json               Configuration TypeScript
├── package.json                Dépendances et scripts npm
├── package-lock.json           Lock des dépendances
├── README.md                   Présentation rapide du projet
└── DOCUMENTATION_TECHNIQUE.md  Documentation d'architecture
```

### 3.2 Responsabilites des elements importants

#### `cucumber.config.js`

Point de configuration Cucumber. Il indique :

- les specifications presentes sous `src/features/**/*.feature` ;
- les hooks dans `src/hooks/hooks.ts` ;
- les steps dans `src/steps/**/*.ts` ;
- le support partagé ;
- les formatteurs `progress-bar`, `allure-cucumberjs/reporter`, JSON et HTML ;
- le tag `@delete` exécuté par défaut.

#### `src/features/**/*.feature`

Les fichiers feature décrivent les comportements métier en Gherkin. Les cas d'usage sont regroupés par fonctionnalité : connexion, produits, panier, checkout, déconnexion et compte API.

#### `src/steps/**/*.ts`

Chaque step contient une expression Cucumber correspondant à une phrase Gherkin. Il orchestre les Page Objects ou le service API puis vérifie le résultat avec Playwright.

#### `src/pages/**/*.ts`

Les Page Objects localisent les éléments avec des `Locator` Playwright et exposent des méthodes métier comme `navigate()`, `searchProduct()` ou `placeOrderClick()`.

#### `src/api/compteApi.ts`

Cette classe construit les requêtes HTTP pour créer, lire, mettre à jour ou supprimer un compte. Elle transforme aussi la reponse JSON en données utilisables par les steps.

#### `src/hooks/hooks.ts`

Gère la durée globale des steps, lance Chromium une fois, crée un contexte par scénario, initialise les pages, prend les preuves en cas d'échec et ferme les ressources.

#### `src/support/pageFixture.ts`

Contient les instances partagées de la page Playwright et des Page Objects. Les steps accèdent au contexte actif sans passer systématiquement un Page en argument.

#### `config/configLoader.ts` et `config/config.yaml`

Chargent les informations du paiement sous forme d'objet TypeScript. `config.yaml` contient les paramètres utilisés par `CheckoutPage`.

#### `scripts/generate-report.js`

Exécute `allure generate` sur `allure-results`, écrit un rapport horodaté dans `allure-report/` puis ouvre Allure.

---

## 4. Architecture technique

### 4.1 Style architectural

Le projet utilise une architecture orientée **tests automatisés**, organisée selon les principes suivants :

- **BDD** pour décrire les comportements dans les fichiers `.feature` ;
- **Page Object Model** pour isoler les interactions Playwright ;
- **Service Object** pour encapsuler les appels API ;
- **Fixture partagee** pour rendre la page active accessible aux steps ;
- **Hooks Cucumber** pour administrer le cycle de vie navigateur/contextes ;
- **Configuration externalisée** pour les données d'environnement et le paiement.

Ce n'est ni une application multicouche, ni une architecture microservices : il s'agit d'une suite d'automatisation exécutée localement contre un système externe.

### 4.2 Séparation des responsabilites

- Gherkin : expression du comportement attendu ;
- Steps : orchestration du scénario ;
- Pages : navigation et manipulations UI ;
- API : construction des requêtes HTTP ;
- Hooks : préparation et nettoyage ;
- Config : fourniture des données externes ;
- Reporters : production des preuves.

### 4.3 Diagramme d'architecture

```mermaid
flowchart LR
    Runner[Cucumber.js]

    subgraph Specifications
        UIFeature[Features UI .feature]
        APIFeature[Features API .feature]
    end

    subgraph Execution
        Hooks[Hooks Cucumber]
        UISteps[Steps UI]
        APISteps[Steps API]
        Fixture[pageFixture]
    end

    subgraph Abstraction UI
        Login[LoginPage]
        Products[ProductsPage]
        Cart[PanierPage]
        Checkout[CheckoutPage]
        Logout[LogoutPage]
        Base[BasePage]
    end

    subgraph Abstraction API
        AccountAPI[CompteAPI]
    end

    subgraph Configuration
        Env[Variables dotenv]
        YAML[config.yaml]
    end

    Browser[Chromium Playwright]
    Web[Automation Exercise Web]
    API[Automation Exercise API]
    Reports[Captures, videos, Cucumber, Allure]

    UIFeature --> Runner
    APIFeature --> Runner
    Runner --> Hooks
    Hooks --> Fixture
    Hooks --> Browser

    Runner --> UISteps
    Runner --> APISteps
    UISteps --> Fixture
    Fixture --> Login
    Fixture --> Products
    Fixture --> Cart
    Fixture --> Checkout
    Fixture --> Logout
    Login --> Base
    Products --> Base
    Cart --> Base
    Checkout --> Base
    Logout --> Base

    Browser --> Web
    UISteps --> Browser

    APISteps --> AccountAPI
    AccountAPI --> API

    Env --> Login
    YAML --> Checkout
    Hooks --> Reports
```

---

## 5. Fonctionnement global

### 5.1 Point d'entrée

La commande npm principale est :

```bash
npm test
```

Elle lance `cucumber-js --config cucumber.config.js`.

Cucumber charge alors :

1. les fichiers feature correspondant à `src/features/**/*.feature` ;
2. `src/hooks/hooks.ts` ;
3. tous les fichiers `src/steps/**/*.ts` ;
4. `src/support/pageFixture.ts` ;
5. le module TypeScript via `ts-node/register`.

### 5.2 Initialisation

Dans `src/hooks/hooks.ts`, `BeforeAll` lance Chromium en mode visible :

```typescript
browser = await chromium.launch({ headless: false });
```

Avant chaque scénario, `Before` crée un contexte Playwright distinct, puis une page. Il initialise les Page Objects produits et panier dans `pageFixture`.

Les scénarios API possèdent leur propre initialisation dans `src/steps/api/compteSteps.ts` : un `APIRequestContext` est créé par scénario avec `request.newContext()`.

### 5.3 Flux UI

```mermaid
sequenceDiagram
    participant C as Cucumber
    participant H as Hooks
    participant S as Step UI
    participant F as pageFixture
    participant P as Page Object
    participant B as Chromium
    participant A as Automation Exercise

    C->>H: BeforeAll
    H->>B: chromium.launch()
    C->>H: Before scenario
    H->>B: newContext() + newPage()
    H->>F: enregistrer page et pages produits/panier
    C->>S: exécuter une step
    S->>F: récupérer l'objet Playwright
    S->>P: appeler une méthode métier
    P->>B: locator.click/fill/goto
    B->>A: requête HTTP du navigateur
    A-->>B: HTML, cookies ou redirection
    B-->>P: texte ou état du DOM
    P-->>S: donnée ou absence d'erreur
    S-->>C: assertion réussie ou échouée
    C->>H: After scenario
    H->>B: capture si échec
    H->>B: fermer page et contexte
    C->>H: AfterAll
    H->>B: fermer Chromium
```

### 5.4 Flux API

```mermaid
sequenceDiagram
    participant C as Cucumber
    participant S as compteSteps
    participant A as CompteAPI
    participant R as APIRequestContext
    participant E as Automation Exercise API

    C->>S: Before
    S->>R: request.newContext()
    S->>A: instancier CompteAPI(request)
    C->>S: step de création
    S->>A: createAccount(data)
    A->>R: POST /api/createAccount
    R->>E: requête formulaire
    E-->>R: réponse JSON
    R-->>A: APIResponse
    A-->>S: parseReponse()
    S->>S: vérifier responseCode et message
```

### 5.5 Gestion des donnees

Les données UI sensibles de connexion proviennent de `.env` via `process.env`. Les données du panier et des résultats sont conservées temporairement dans `this.prixProduit`, `this.prixProduit2` ou dans les autres variables de contexte Cucumber.

Les données API sont construites dans `compteSteps.ts` à partir d'un email unique basé sur `Date.now()`.

### 5.6 Gestion des erreurs

- Les assertions Playwright utilisent `expect` sur les locators ou les valeurs récupérées.
- `BasePage.acceptCookies()` intercepte une éventuelle absence du bouton cookies et continue l'exécution.
- Les locators utilisent des attentes Playwright implicites ou explicites selon les cas.
- La capture d'écran est déclenchée uniquement si `result?.status === Status.FAILED`.
- Les vidéos en échec sont lues puis attachées au rapport Cucumber/Allure.
- Les réponses API sont converties en objet contenant `codeReponse`, `messageReponse` et `userResponse`.

### 5.7 Gestion des états

Il n'y a pas de base de données locale. L'état est maintenu :

- dans le navigateur, via cookies et pages ;
- dans le `pageFixture`, au cours d'un scénario ;
- dans les propriétés Cucumber `this.prixProduit` ;
- dans des variables modules des fichiers steps ;
- par l'API externe pour les comptes créés.

---

## 6. Analyse des composants

### 6.1 BasePage

**Fichier :** `src/pages/basePage.ts`

`BasePage` expose la page Playwright aux classes filles et fournit `acceptCookies()`. Chaque Page Object UI hérite de cette classe.

La méthode tente de cliquer sur le bouton de consentement. En cas d'échec, elle enregistre que le pop-up est absent. L'appel à cette méthode n'est pas attendu dans `LoginPage.navigate()` ; cela reste un point d'amélioration pour éviter une course avec le chargement du navigateur.

### 6.2 LoginPage

**Fichier :** `src/pages/connexionPage.ts`

Responsabilités :

- ouvrir `process.env.BASE_URL` ;
- remplir les identifiants provenant des variables d'environnement ;
- remplir les identifiants invalides passés depuis les Examples Gherkin ;
- cliquer sur le bouton de connexion ;
- vérifier le texte “Logged in as” ;
- récupérer le message de validation HTML.

Classe principale : `LoginPage`.

### 6.3 ProductsPage

**Fichier :** `src/pages/produitPage.ts`

Responsabilités :

- ouvrir la liste des produits ;
- compter les cartes ;
- rechercher un produit ;
- ouvrir le détail du premier produit ;
- lire le nom, le prix et la description.

Le locator du détail pointe explicitement vers `/product_details/1`, ce qui rend le scénario lié au premier produit actuel.

### 6.4 PanierPage

**Fichier :** `src/pages/panierPage.ts`

Responsabilités :

- survoler le premier produit ;
- récupérer son prix ;
- cliquer sur l'action ajouter au panier ;
- attendre la modale ;
- ouvrir le panier ;
- lire quantité, prix unitaire et prix total.

Cette page conserve également les locators utilisés pour les deux modes d'ajout : depuis la liste et depuis la page détail.

### 6.5 CheckoutPage

**Fichier :** `src/pages/checkoutPage.ts`

Responsabilités :

- accéder au checkout ;
- lire le récapitulatif ;
- lire le montant final ;
- saisir le commentaire ;
- passer à la page paiement ;
- remplir les données de carte ;
- confirmer la commande ;
- vérifier les éléments de confirmation.

Les informations de paiement sont chargées depuis `config/config.yaml` via `configLoader.ts`. Du code utilisant directement `process.env` existe mais est actuellement commenté.

### 6.6 LogoutPage

**Fichier :** `src/pages/logoutPage.ts`

Cette page encapsule le clic sur le bouton de déconnexion.

### 6.7 CompteAPI

**Fichier :** `src/api/compteApi.ts`

Classe principale : `CompteAPI`.

| Méthode | Endpoint | Méthode HTTP |
|---|---|---|
| `createAccount()` | `/api/createAccount` | POST |
| `getUserByEmail()` | `/api/getUserDetailByEmail` | GET |
| `updateAccount()` | `/api/updateAccount` | PUT |
| `deleteAccount()` | `/api/deleteAccount` | DELETE |

La méthode `parseReponse()` lit le JSON, récupère `responseCode`, `message` et, lorsqu'il existe, l'objet `user`.

### 6.8 compteSteps

**Fichier :** `src/steps/api/compteSteps.ts`

Ce composant initialise l'API, génère un email unique, crée les données du compte, orchestre les opérations CRUD et vérifie les codes HTTP métier contenus dans la réponse JSON.

---

## 7. Gestion des données et communication

### 7.1 Application web

L'application web est distante. Les interactions passent par des navigations, locators CSS ou XPath et événements Playwright.

L'authentification est effectuée via le formulaire HTML Automation Exercise. Aucun mécanisme JWT, OAuth ou gestion explicite d'en-têtes d'autorisation n'est identifié côté projet.

### 7.2 API

La base identifiée est :

```text
https://automationexercise.com/api
```

Le service utilise `APIRequestContext` de Playwright avec des données de formulaire.

Exemple de structure des données utilisées lors de la création :

```typescript
{
  name,
  email,
  password,
  title,
  birth_date,
  birth_month,
  birth_year,
  firstname,
  lastname,
  company,
  address1,
  city,
  state,
  zipcode,
  country,
  mobile_number
}
```

### 7.3 Variables d'environnement

Les noms attendus sont identifiables dans le code :

| Variable | Utilisation |
|---|---|
| `BASE_URL` | URL de connexion |
| `TEST_USER_EMAIL` | Email valide |
| `TEST_USER_PASSWORD` | Mot de passe valide |

Des variables pour le paiement existent dans `.env`, mais le code actif utilise actuellement `config.yaml`.

Les valeurs réelles ne sont pas reproduites dans cette documentation.

### 7.4 Base de données

Une base de données locale ou distante est **Non identifiée dans le code source**. Le projet ne contient aucun ORM, schéma SQL, migration ou mécanisme de persistance locale.

### 7.5 Authentification API

La lecture et la suppression utilisent les identifiants email/mot de passe comme paramètres ou données de formulaire. Aucun mécanisme d'authentification par jeton n'est identifiable.

### 7.6 Cache et synchronisation

Aucun mécanisme de cache applicatif ou de synchronisation asynchrone n'est identifié. Les synchronisations reposent sur les attentes des locators Playwright.

---

## 8. Configuration et environnements

### 8.1 Fichiers de configuration

| Fichier | Rôle |
|---|---|
| `.env` | Adresse, identifiants UI et données de paiement historiques |
| `config/config.yaml` | Informations utilisées actuellement pour le paiement |
| `config/configLoader.ts` | Parse YAML et expose `config` |
| `cucumber.config.js` | Charge les features, steps, hooks et reporters |
| `tsconfig.json` | Règles de compilation/transpilations |
| `.vscode/settings.json` | Navigation entre Gherkin et steps |

### 8.2 Environnement

Un environnement “développement”, “recette” ou “production” n'est pas identifié via des dossiers ou configurations séparés. Les tests sont configurés pour une exécution locale contre les services publics Automation Exercise.

### 8.3 Scripts npm

| Script | Commande | Usage |
|---|---|---|
| `test` | `cucumber-js --config cucumber.config.js` | Exécuter les scenarios sélectionnés par les tags |
| `test:dry` | `cucumber-js --config cucumber.config.js --dry-run --format progress` | Vérifier l'association Gherkin/steps sans exécuter |
| `report` | `node scripts/generate-report.js` | Générer et ouvrir Allure |
| `clean` | `rimraf allure-results allure-report` | Nettoyer les résultats Allure |

### 8.4 Installation

```bash
npm install
npx playwright install chromium
```

### 8.5 Exécution

```bash
npm test
npm run test:dry
npm run report
```

Exemples de filtrage :

```bash
npx cucumber-js --config cucumber.config.js --tags "@connexion"
npx cucumber-js --config cucumber.config.js --tags "@apiCompte and @create"
npx cucumber-js --config cucumber.config.js --tags "@panier"
```

### 8.6 Comportement du tag par défaut

La clé `tags` du profil Cucumber vaut actuellement `@delete`. Par conséquent, `npm test` sélectionne la suppression d'un compte dans la configuration actuelle.

---

## 9. Tests et qualité logicielle

### 9.1 Stratégie de test

Le projet contient principalement des tests end-to-end UI et des tests d'intégration HTTP.

- **E2E navigateur :** fichiers `src/features/ui/*.feature` ;
- **API/integration :** `src/features/api/*.feature` ;
- **Tests unitaires :** Non identifiés dans le projet ;
- **Couverture :** outil ou rapport de couverture Non identifié.

### 9.2 Organisation Gherkin

Les scenarios utilisent :

- `Background` pour l'authentification ou l'ouverture API ;
- `Scenario` pour les parcours uniques ;
- `Scenario Outline` avec `Examples` pour les erreurs de connexion ;
- des tags comme `@connexionValide`, `@AjouterPanier`, `@paiement` ou `@delete`.

### 9.3 Exemples de parcours

**Connexion UI :**

```gherkin
When je saisis l'email
And je saisis le mot de passe
And je clique sur le bouton de connexion
Then je devrais être connecté avec succès
```

**Panier :**

```gherkin
When je survole le premier produit
And je clique sur le bouton Add to card du premier produit
Then un pop-up de confirmation d'ajout devrait s'afficher
```

**API :**

```gherkin
When je cree un compte avec les donnees generees
Then le code de reponse devrait etre 201
And le message de reponse devrait contenir "User created!"
```

### 9.4 Preuves produites

- captures PNG dans `rapports/screenshots/` en cas d'échec ;
- vidéos WebM dans `rapports/video/` ;
- rapport Cucumber JSON ;
- rapport Cucumber HTML ;
- rapports Allure horodatés.

### 9.5 Qualite et lacunes observables

- Aucun linter ni formateur n'est configuré.
- Aucun script de vérification TypeScript global n'est disponible.
- Aucun rapport de couverture n'est identifié.
- La configuration Cucumber actuelle filtre uniquement `@delete`, ce qui peut surprendre au lancement de `npm test`.
- `Before` crée également un contexte vidéo pour les scenarios API, même si cette vidéo n'est probablement pas nécessaire à cette catégorie.
- Certaines erreurs sont affichées avec `console.log` plutôt qu'un mécanisme centralisé.
- Les locators incluent parfois des chemins XML/XPath ou des identifiants de produit fixes.
- `pageFixture.ts` référence des types CheckoutPage/LogoutPage sans les imports directs visibles et utilise plusieurs `@ts-ignore`.
- `configLoader.ts` utilise `as any` pour la structure YAML, ce qui réduit la sécurité de typage.
- Une base URL API contient un espace initial dans `CompteAPI`; ce point mérite une validation runtime.
- Le script `pretest` référence `rimraf allure-result` au singulier alors que les répertoires produisent `allure-results`; cette incohérence est identifiable.

Ces observations sont descriptives et ne supposent pas un échec observé.

---

## 10. Déploiement et execution

### 10.1 Processus de build

Il n'existe pas de build applicatif identifié. Le TypeScript est chargé directement par `ts-node/register` au démarrage de Cucumber.

### 10.2 Dependances d'exécution

- Node.js et npm ;
- packages npm du `package-lock.json` ;
- Chromium installé par Playwright ;
- accès réseau vers les applications Automation Exercise ;
- Allure Commandline disponible pour `npm run report` ;
- variables d'environnement présentes dans `.env`.

### 10.3 Cible d'exécution

L'environnement cible est local : Cucumber utilise Chromium sur la machine exécutante et appelle les services publics distants.

### 10.4 CI/CD

Aucune configuration GitHub Actions, Azure Pipelines, Jenkins, Docker ou autre pipeline n'est identifiable.

Les étapes nécessaires pour intégrer la suite à une CI devraient reposer sur des composants non présents dans le projet, notamment l'installation Node, Chromium, les variables d'environnement et Allure.

---

## 11. Synthese technique

### 11.1 Synthese architecturale

Le projet suit une organisation BDD avec Page Objects. Cucumber décrit les scénarios, les steps les traduisent en actions, les Page Objects isolent les locators Playwright et `CompteAPI` encapsule les opérations HTTP.

Les hooks centralisent la préparation du navigateur, les contextes isolés et les artefacts d'échec. Le dossier `config/` apporte une séparation limitée pour les données de paiement.

### 11.2 Choix techniques principaux

- TypeScript strict, modules CommonJS et transpilation par ts-node ;
- Cucumber pour l'expression métier ;
- Playwright pour les tests navigateur et API ;
- Page Object Model pour l'interface ;
- Allure et Cucumber HTML/JSON pour les rapports ;
- dotenv et YAML pour la configuration.

### 11.3 Points forts

- Séparation claire entre specifications, steps et interactions techniques ;
- Page Objects dédiés aux principaux écrans ;
- Contexte Playwright isolé par scénario ;
- Support des résultats UI et API ;
- Génération de captures, vidéos et rapports ;
- Configuration des tests par tags Cucumber.

### 11.4 Points de vigilance

- Dépendance forte envers les locators du site externe ;
- Absence de base locale pour stabiliser les données ;
- Configuration par tag unique susceptible d'exécuter seulement `@delete` avec `npm test` ;
- Fichiers de données potentiellement contenant des informations sensibles ;
- Absence de linting, formatage, couverture et CI ;
- Couverture limitée de la gestion des erreurs réseau ;
- Types incomplets ou `@ts-ignore` dans certaines fixtures ;
- Exécution visible du navigateur due à `headless: false`.

### 11.5 Zones exigeant une attention pour un nouveau développeur

1. Comprendre l'ordre d'exécution des hooks Cucumber et le partage via `pageFixture`.
2. Vérifier les correspondances exactes entre phrases Gherkin et expressions Cucumber.
3. Maintenir les locators des Page Objects lors d'une évolution du site cible.
4. Distinguer les données UI venant de `.env` et les données de paiement venant de YAML.
5. Utiliser les tags et le profil Cucumber avant toute exécution.
6. Inspecter les artefacts Allure, Cucumber, captures et vidéos après un échec.
