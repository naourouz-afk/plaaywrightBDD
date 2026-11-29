@produits
Feature: Gestion des produits
En tant que utilisateur je veux pouvoir consulter la liste des produits afin de trouver un article qui m'interesse 

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

  @afficherListe
  Scenario: Afficher la liste des produits
    Then je devrais voir la liste des produits
    Then le nombre de produits affiché devrait etre supérieur à 0

  @rechercheProduit
  Scenario Outline: recherche d'un produit par nom
    When je recherche le produit "<nomProduit>"
    Then je devrais voir un resultat de recherche
    And chaque résultat devrait contenir le mot "<nomProduit>"

    Examples:
      | nomProduit |
      | blue       |

  @afficherProduit
  Scenario: affichage du détail d'un produit
    When je clique sur le premier produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit

     When je clique sur le bouton logout
    Then je devrais être sur la page de déconnexion
