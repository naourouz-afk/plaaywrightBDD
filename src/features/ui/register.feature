@inscription
Feature: Inscription utilisateur
  En tant que nouvel utilisateur, je souhaite créer un compte

  Scenario: Créer un compte avec des données aléatoires
    Given je suis sur la page d'inscription
    When je saisis le nom généré
    And je saisis l'adresse email dynamique
    And je clique sur le bouton d'inscription
    Then je suis redirigé vers la page "https://www.automationexercise.com/signup"
    And le formulaire des informations du compte est affiché
    And le nom et l'adresse email du compte sont préremplis
    When je renseigne des informations de compte aléatoires
    And je clique sur le bouton "Create Account"
    Then je suis redirigé vers la page "https://www.automationexercise.com/account_created"
    And je devrais voir la confirmation "Account Created!"
