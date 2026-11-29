@panier
Feature: Gestion du panier
En tant que utilisateur je veux pouvoir ajouter des produits à mon panier

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

  @AjouterPanier
  Scenario: ajouter un produit au panier depuis la liste
    When je survole le premier produit
    And je clique sur le bouton Add to card du premier produit
    Then un pop-up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je verifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrait voir le produit dans le panier
    And le panier devrait afficher un prix valide

  @AjouterPanierViewProductBtn
  Scenario: ajouter un produit au panier depuis le bouton view product
    When je clique sur le premier produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit
    When je clique sur le bouton Add to card
    Then un pop-up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je verifie la page panier
    And je devrait voir le produit dans le panier
    And le panier devrait afficher un prix conforme

  @AjouterQuantiteProduit
  Scenario: ajouter un produit au panier avec quantite
    When je clique sur le premier produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit
    When je mets la quantite à 3
    And je clique sur le bouton Add to card
    Then un pop-up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je verifie la page panier
    And le prix total du produit devrait etre egal prix unitaire multiplié par 3
    And mon panier devrait contenir une quantite egal à 3

     When je clique sur le bouton logout
    Then je devrais être sur la page de déconnexion

