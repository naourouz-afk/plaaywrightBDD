@connexion
Feature: Authentification utilisateur
En tant que utilisateur enregistré sur l'application, je souhaite me connecter sur l'application 

Background:
Given je suis sur la page de connexion

  @connexionValide
  Scenario: connexion avec des identifiants valides
    
    When je saisis l'email 
    And je saisis le mot de passe 
    And je clique sur le bouton de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"

  @connexionInvalide
  Scenario Outline: Connexion echouee avec des identifiants invalides
    When je saisis l'email invalide "<mail>"
    And je saisis le mot de passe invalide "<password>"
    And je clique sur le bouton de connexion
    Then je devrais voir le message d'erreur "<erreurAttendu>"

    Examples:
      | mail                     | password  | erreurAttendu                        |
      | salmabenali108@gmail.com | Test      | Your email or password is incorrect! |
      | test@gmail.com           | Test@1234 | Your email or password is incorrect! |
      |                          |           | Veuillez renseigner ce champ.           |
