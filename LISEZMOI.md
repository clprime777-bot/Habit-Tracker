# Planner Hebdo : appli installable avec synchro

Cette appli s'installe sur le PC (Chrome ou Edge) et sur le téléphone (Chrome), fonctionne hors ligne et synchronise
les données entre les appareils grâce à Firebase (gratuit). Elle est hébergée sur GitHub Pages (gratuit).
Compte une demi-heure pour tout mettre en place la première fois.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | L'appli |
| `firebase-config.js` | **À remplir** avec la configuration de ton projet Firebase |
| `firestore.rules` | Règles de sécurité à coller dans Firebase |
| `sync.bundle.js`, `src/sync.js` | Code de synchro (le bundle est la version compilée de `src/sync.js`) |
| `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/` | Installation, mode hors ligne, icônes, polices |

## 1. Créer le projet Firebase (environ 10 min)

1. Va sur <https://console.firebase.google.com>, clique sur « Ajouter un projet », donne-lui un nom (par exemple `planner`).
   Tu peux désactiver Google Analytics.
2. Dans le projet, clique sur l'icône `</>` (application Web). Donne un surnom, **ne coche pas** Firebase Hosting, puis valide.
   La page affiche un objet `firebaseConfig`.
3. Ouvre `firebase-config.js` et remplace chaque valeur par celles de cet objet (`apiKey`, `authDomain`, `projectId`, etc.).
   Ces valeurs ne sont pas secrètes : la sécurité vient des règles de l'étape 6 et de la connexion.
4. Menu **Build > Authentication > Commencer > Mode de connexion** : active « Google » (choisis ton e-mail d'assistance)
   et/ou « E-mail/Mot de passe ».
5. Menu **Build > Firestore Database > Créer une base de données** : choisis une région en Europe, puis le mode « production ».
6. Dans Firestore, onglet **Règles** : remplace tout par le contenu de `firestore.rules`, puis clique sur « Publier ».
7. Une fois l'appli en ligne (étape 2 plus bas), va dans **Authentication > Paramètres > Domaines autorisés**
   et ajoute `TONPSEUDO.github.io` (ton pseudo GitHub, en minuscules). Sans ça, la connexion Google échoue.

## 2. Mettre l'appli en ligne avec GitHub Pages (environ 5 min)

1. Sur <https://github.com>, crée un dépôt **public**, par exemple `planner`.
2. Clique sur « uploading an existing file » et glisse **le contenu** de ce dossier (pas le dossier lui-même) :
   `index.html`, `sw.js`, `manifest.webmanifest`, `firebase-config.js` (déjà rempli), `sync.bundle.js`, `firestore.rules`,
   `LISEZMOI.md`, ainsi que les dossiers `icons`, `fonts` et `src`. Valide avec « Commit changes ».
3. **Settings > Pages** : « Deploy from a branch », branche `main`, dossier `/ (root)`, puis « Save ».
4. Après une à deux minutes, l'appli est à l'adresse `https://TONPSEUDO.github.io/planner/`.

Le dépôt est public, donc le code et la configuration Firebase sont visibles. Tes tâches, elles, sont protégées : chaque
compte lit et écrit uniquement ses propres données (règles de l'étape 1.6).

## 3. Installer l'appli

- **PC (Chrome ou Edge)** : ouvre l'adresse, puis clique sur l'icône « Installer » dans la barre d'adresse
  (ou sur le bouton « Installer » en haut de l'appli). L'appli s'ouvre dans sa propre fenêtre, tu peux l'épingler à la barre des tâches.
- **Samsung (Chrome)** : ouvre l'adresse, menu ⋮, « Installer l'application » (ou « Ajouter à l'écran d'accueil »).

## 4. Se connecter et reprendre tes données

1. Ouvre l'appli et connecte-toi (Google ou e-mail). Utilise **le même compte** sur le PC et sur le téléphone.
2. Pour reprendre les données du planner Claude : dans ce planner, clique sur « Exporter mes données », puis dans la nouvelle appli
   ouvre **Compte > Importer un fichier > Remplacer mes données**. Fais-le **après** t'être connecté, pour que l'import parte aussi dans le cloud.
3. Vérifie la synchro : ajoute une tâche sur le PC. L'état en haut de l'appli doit indiquer « Synchronisé avec ton compte ».
   La tâche apparaît sur le téléphone en quelques secondes.

## Comment ça se comporte

- Hors ligne, tu peux tout modifier. Les changements partent dès que la connexion revient.
- La synchro garde la dernière modification : si tu modifies les deux appareils hors ligne, le dernier qui se reconnecte écrase l'autre.
- Il n'y a pas de notifications ni d'alarmes.

## Dépannage

| Message ou symptôme | Cause probable |
|---|---|
| « Domaine non autorisé » | Ajoute `TONPSEUDO.github.io` dans Authentication > Paramètres > Domaines autorisés |
| « Cette méthode de connexion n'est pas activée » | Active Google ou E-mail/Mot de passe dans Authentication |
| « Synchro impossible (permission-denied) » | Les règles Firestore ne sont pas publiées (étape 1.6) |
| Le statut dit « Enregistré sur cet appareil » | Tu n'es pas connecté, ou `firebase-config.js` contient encore les valeurs d'exemple |
| Une modification du code n'apparaît pas | Dans `sw.js`, change `planner-v1` en `planner-v2`, publie, puis ferme et rouvre l'appli deux fois |

## Modifier le code de synchro

`sync.bundle.js` est généré à partir de `src/sync.js` :

```
npm install firebase esbuild
npx esbuild src/sync.js --bundle --minify --format=iife --target=es2020 --outfile=sync.bundle.js
```
