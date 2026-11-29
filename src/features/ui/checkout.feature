@checkout
Feature: Passer la commande
En tant que utilisateur connecté, je souhaite finaliser ma commande

  Background:
# Authentification
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais être connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

    # Ajout produit au panier
    When je survole le premier produit
    And je clique sur le bouton Add to card du premier produit
    Then un pop-up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je verifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrait voir le produit dans le panier
    And le panier devrait afficher un prix valide

#checkout
    @paiement
    Scenario: parcours de checkout
    # proceed to checkout
    When je clique sur le bouton proceed to checkout
    Then je devrais voir le recap de ma commande
    Then je devrais voir le total de la commande finale

    # place order 
    When je saisis le commantaire "commande de test"
    And je clique sur le bouton place order

    # payment
    Then je devrais etre sur la page de paiement 
    When je saisis les informations de ma carte bancaire
    And je confirme le paiement

    # confirmation de paiement
    Then je devrais voir la confirmation de commande 
    And le message de confirmation devrait contenir "Congratulations"

     When je clique sur le bouton logout
    Then je devrais être sur la page de déconnexion


   

