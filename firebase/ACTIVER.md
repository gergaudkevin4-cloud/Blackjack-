# Activer le en ligne (classement + amis)

Gratuit (offre Spark de Firebase). Environ 10 minutes.

1. Sur https://console.firebase.google.com : **Ajouter un projet** (ex. `fortune-foundry`), Google Analytics inutile.
2. **Authentication › Méthode de connexion** : activer **Anonyme**.
3. **Firestore Database › Créer une base** : mode production, région `europe-west`.
4. **Firestore › Règles** : coller tout le fichier `firebase/firestore.rules`, puis **Publier**.
   (À refaire à chaque changement de ce fichier.)
5. **Paramètres du projet › Vos applications › Web (</>)** : créer une appli web, copier l'objet `firebaseConfig`
   et le coller dans `index.html` à la place de `const FB_CONF=null;` :
   `const FB_CONF={apiKey:'…',authDomain:'…',projectId:'…',appId:'…'};`
6. Pousser sur `main` (la version web se met à jour) et reconstruire l'appli Android.

La clé `apiKey` n'est pas un secret : ce sont les règles Firestore qui protègent les données.
