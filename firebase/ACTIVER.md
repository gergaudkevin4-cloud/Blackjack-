# Activer le en ligne (classement + amis)

**Fait le 19 déc. 2026** : projet `fortune-foundry-e995a`, base `(default)` en édition Standard à `europe-west9` (Paris),
connexion anonyme active (nettoyage automatique désactivé), règles publiées. Il reste seulement à refaire l'étape 4
quand `firestore.rules` change. Pour gérer la base ou les règles, il faut le rôle **Propriétaire** du projet
(Éditeur ne suffit pas pour Firestore).
Règles republiées le 19 déc. 2026 avec la fiche `net/{uid}` (jeu à plusieurs en direct : Blackjack entre amis, Quatre en ligne).
**Règles republiées le 23 déc. 2026 à 19 h 05** (défi, table ouverte et poker testés sur le vrai serveur) : la fiche `net/{uid}` gagne deux champs, `to` (à qui je m'adresse : mon hôte,
mes invités, l'ami que je défie) et `o` (l'heure de ma table si elle est ouverte à tous, sinon 0). C'est ce qui permet les défis
en direct partout dans le jeu et les tables ouvertes aux inconnus. Le classement gagne `du` (duels gagnés en ligne).
Les anciennes versions du jeu continuent de marcher avec ces règles. Et le nouveau jeu marche avec les anciennes règles,
mais seulement entre amis (pas d'adversaire au hasard).
Quotas de l'offre gratuite (Spark) : 20 000 écritures et 50 000 lectures par jour. Un duel à deux écrit environ 20 fois par
minute (chaque coup, plus un battement toutes les 15 s), soit une centaine de duels de 10 minutes par jour. Au-delà, il faut
passer à l'offre Blaze (à l'usage : quelques dizaines de centimes pour 1 000 duels).
Pas d'index à créer : les deux recherches (`to` contient mon identifiant, `o` récent) utilisent les index automatiques.

Gratuit (offre Spark de Firebase). Environ 10 minutes.

1. Sur https://console.firebase.google.com : **Ajouter un projet** (ex. `fortune-foundry`), Google Analytics inutile.
2. **Authentication › Méthode de connexion** : activer **Anonyme**.
3. **Firestore Database › Créer une base** : édition **Standard**, ID laissé à `(default)`, mode production,
   une région en Europe (définitive).
4. **Firestore › Règles** : coller tout le fichier `firebase/firestore.rules`, puis **Publier**.
   (À refaire à chaque changement de ce fichier.)
5. **Paramètres du projet › Vos applications › Web (</>)** : créer une appli web, copier l'objet `firebaseConfig`
   et le coller dans `index.html` à la place de `const FB_CONF=null;` :
   `const FB_CONF={apiKey:'…',authDomain:'…',projectId:'…',appId:'…'};`
6. Pousser sur `main` (la version web se met à jour) et reconstruire l'appli Android.

La clé `apiKey` n'est pas un secret : ce sont les règles Firestore qui protègent les données.
