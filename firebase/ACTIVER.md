# Activer le en ligne (classement + amis)

**Fait le 19 déc. 2026** : projet `fortune-foundry-e995a`, base `(default)` en édition Standard à `europe-west9` (Paris),
connexion anonyme active (nettoyage automatique désactivé), règles publiées. Il reste seulement à refaire l'étape 4
quand `firestore.rules` change. Pour gérer la base ou les règles, il faut le rôle **Propriétaire** du projet
(Éditeur ne suffit pas pour Firestore).
Règles republiées le 19 déc. 2026 avec la fiche `net/{uid}` (jeu à plusieurs en direct : Blackjack entre amis, Quatre en ligne).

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
