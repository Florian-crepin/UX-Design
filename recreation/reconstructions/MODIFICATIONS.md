# Modifications notées par rapport aux croquis

## 1. Catégories (32 → 26, rangées en 5 groupes)

Le menu hamburger affiche les catégories regroupées pour éviter une longue liste de 32 lignes :

| Groupe | Catégories |
|---|---|
| Sélections | Nouveautés & sorties prochaines · Promotions · Coups de cœur |
| Pour qui ? | Jeux enfants · Jeux familiaux · Jeux experts · Jouer à 2 · Jouer en solo |
| Type de jeu | Jeux d'ambiance · Stratégie · Collaboratifs · Rôles cachés · Escape game & enquête · Cartes · Quiz · Jeux de rôle · Figurines · Civilisation & conquête · Casse-têtes & Smart Games · Grands classiques & jeux traditionnels · Puzzles · Jeux d'extérieur & jonglerie |
| Gammes & éditeurs | Lorcana · Croc Jeux édition & partenaires |
| Idées cadeaux | Carte cadeau · Goodies |

**Supprimées :**
- « Catégories de produits » : c'est un titre, pas une catégorie.
- « Non classé » : catégorie interne, sans intérêt pour le client.
- « jeu de plateau » : trop vague, presque tous les jeux en sont. À remplacer par un filtre.
- « L'Étape des Sorciers » : nom incompréhensible pour un nouveau visiteur. Si c'est un événement ou une gamme, le mettre dans *Nos actualités* ou dans *Gammes*.

**Fusionnées :**
- « Coup de Cœur » + « Ne ratez pas ! » → **Coups de cœur** (même rôle).
- « Grands classiques » + « Jeux traditionnels » → une seule catégorie.
- « Jonglerie » + « Jeux d'extérieur » → une seule catégorie.

**Renommées :** « Escape Room (Escape, Enquête) » → « Escape game & enquête » ; casse et orthographe harmonisées.

**À envisager :** des filtres (nombre de joueurs, âge, durée, prix) sur les pages de catégorie. « Jouer à 2 », « Jeux enfants » ou « jeu de plateau » sont des critères plutôt que des catégories.

## 2. Header

- **Icône « C » (contact) ambiguë** sur le croquis. Elle a été remplacée par une bulle de discussion. J'ai aussi ajouté un libellé sous chaque icône (Compte, Panier, Contact), parce que des icônes seules se comprennent mal.
- **Menu compte** : le croquis affiche « Connexion » et « Se déconnecter » en même temps. Sur le vrai site, il faudrait n'afficher que l'un des deux selon que l'utilisateur est connecté ou non.
- **Panier** : le panneau était vide sur le croquis. J'ai ajouté les articles, le total, un bouton « Voir le panier et payer » et un compteur sur l'icône.
- **Un seul panneau ouvert à la fois** : ils se ferment au clic à l'extérieur ou avec la touche Échap.
- **Mobile** : la barre de recherche passe sous le logo et les icônes.

## 3. Page d'accueil

- Le grand « LOGO MAGASIN » est affiché sous forme de **bannière** (logo L'Étape des Sorciers).
- « Élus par vous » : il faut expliquer comment les clients votent, sinon le badge n'a pas de sens.

## 4. Page article

- J'ai ajouté un **fil d'Ariane** (Accueil › Catégorie › Produit), absent du croquis, pour se repérer.
- J'ai ajouté le **stock** et un **sélecteur de quantité** dans le bloc prix.
- J'ai ajouté les **infos clés du jeu** sous le titre : joueurs, durée, âge, type. Ce sont les critères de choix principaux pour un jeu de société.
- J'ai ajouté **la note et le nombre d'avis sous le titre**, avec un lien qui ouvre directement le menu Avis.
- Le **mode de livraison** sur la fiche produit : c'est bien pour informer, mais le choix définitif se fait normalement au paiement.
- **Incohérence entre les croquis** : « Article similaire » d'un côté, « Article recommandé » de l'autre. J'ai gardé « Articles similaires ».
- Avis et FAQ : affichage de 2 éléments par page, avec pagination (‹ 1 2 3 ›) comme sur le croquis.
- Les miniatures de la galerie sont cliquables et changent la grande image.

## 5. Ce qui reste en données d'exemple

Nom du magasin, logo, téléphone, adresse, textes, prix, avis, FAQ et images (sauf Obscurio). Les valeurs sont dans `js/main.js` (objet `STORE`, liste `CATEGORIES`) et en bas de `article.html` (`REVIEWS`, `FAQ`).
