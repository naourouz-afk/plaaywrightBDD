@logout
Feature: logout de l'application
En tant que utilisateur connecté, je souhaite me déconnecter de l'application

  Background:
# Authentification
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    
    @deconnexion 
    Scenario: déconnexion de l'application
    When je clique sur le bouton logout
    Then je devrais être sur la page de déconnexion
    

