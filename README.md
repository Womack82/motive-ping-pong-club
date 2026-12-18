# Motive Ping Pong Club

https://womack82.github.io/tennis-table-tournament/

Une app web pour organiser un tournoi de ping-pong, pensée pour le téléphone. Tout tient dans un seul fichier, `index.html` : pas d'installation, pas de serveur.

## Fonctions

- **Inscription des joueurs** : on peut en ajouter plusieurs d'un coup en séparant les noms par des virgules.
- **Trois formules** :
  - élimination directe : si le nombre de joueurs ne remplit pas le tableau, les mieux placés sont exemptés du premier tour ;
  - poule où tout le monde se rencontre, avec un classement (départage : victoires, différence de sets, sets gagnés) ;
  - poules puis élimination (à partir de 6 joueurs) : on choisit le nombre de poules et de qualifiés par poule. Quand tous les matchs de poule sont joués, le tableau final se crée tout seul. Les 1ers de poule sont têtes de série, et deux joueurs d'une même poule ne se rencontrent pas au premier tour.
- **Matchs au meilleur de 1, 3, 5 ou 7 sets**, avec tirage au sort de l'ordre en option.
- **Saisie des scores** avec des boutons + et −. Le gagnant passe tout seul au tour suivant. Si on corrige un score, les tours suivants se mettent à jour.
- **Joueurs enregistrés** : l'onglet « Joueurs » garde la liste des joueurs, chacun avec une raquette de la couleur de son choix, et affiche ses tournois, victoires et titres. Dans un tournoi, on ajoute un joueur enregistré d'un appui (ou tous d'un coup) ; un nom tapé à la main rejoint aussi la liste.
- **Plusieurs tournois** : l'accueil liste les tournois en cours, en préparation et terminés. On peut en mener plusieurs en même temps et revoir les anciens. Un nouveau tournoi reprend les joueurs et la formule du précédent.
- **Récompenses de fin de tournoi** : une récompense différente par joueur, tirée des faits du tournoi (le trophée, la finale perdue, la sensation, le rouleau compresseur, le mur, nerfs d'acier, en feu, le balai, le marathon, pas de chance, jamais abattu ; sinon la plus belle victoire de chacun), plus quelques faits du tournoi. Les textes ne citent que des chiffres réels.
- **Copier les résultats** (récompenses comprises) pour les coller dans un groupe de messages.

## Utilisation

Ouvre l'adresse ci-dessus, ou `index.html` dans un navigateur. Le site est publié avec GitHub Pages depuis la branche `main`, dossier racine.

## Deux modes

- **Mode local** (tant que `firebase-config.js` vaut `null`) : les données restent dans le navigateur (`localStorage`) du téléphone où on les entre, sans connexion ni partage. Avec `?local` dans l'adresse, on force ce mode.
- **Mode partagé** (Firebase) : tournois, joueurs et scores communs à tous et mis à jour en direct, sans connexion obligatoire (chaque appareil démarre en anonyme, tout seul). **Tout le monde** peut entrer les scores des parties. Chacun peut **se connecter avec Google ou un courriel et un mot de passe** pour créer son **profil** (ou reprendre son nom déjà dans la liste avec « C’est moi ») et choisir la couleur de sa raquette. Le **mode admin** (créer, régler, supprimer les tournois, gérer les joueurs) s'active sur un appareil en tapant une fois le **code du club**. Plusieurs personnes peuvent entrer des scores en même temps sur des tables différentes : chaque enregistrement rejoue la modification sur la dernière version du tournoi (transaction Firestore), donc aucun score n'en écrase un autre.

## Passer en mode partagé (une fois)

1. **Projet Firebase** : https://console.firebase.google.com → Ajouter un projet (sans Analytics). Un projet à part de Poky Pouky, pour ne pas mélanger les joueurs.
2. **Authentication** → Commencer → Méthode de connexion → activer **Anonyme**, **Google** et **Adresse e-mail/Mot de passe**. Puis Authentication → Paramètres → **Domaines autorisés** → ajouter `womack82.github.io`.
3. **Firestore Database** → Créer (mode production, région `northamerica-northeast1`).
4. **Règles** : Firestore → Règles → coller le contenu de `firestore.rules` → Publier.
   (Ou automatiquement : secret GitHub `FIREBASE_SERVICE_ACCOUNT`, comme pour Poky Pouky ; le workflow `Règles Firestore` les déploie à chaque changement.)
5. **Code du club** : Firestore → Données → Commencer une collection `config`, document `acces`, un champ `code` (string) = le code admin. Choisir un code long et difficile à deviner.
   Il ne se lit ni ne s'écrit depuis l'app. **Le changer retire le mode admin à tous les appareils** (il faudra retaper le nouveau code).
6. **Application Web** : Paramètres du projet → Vos applications → `</>` → copier l'objet `firebaseConfig` dans `firebase-config.js` à la place de `null` (`window.FIREBASE_CONFIG = { … };`). Cette config est publique par conception : la sécurité vient des règles.
7. Push sur `main` : GitHub Pages sert la nouvelle version. En bas de l'accueil, **Mode admin** → taper le code. Une fois admin, l'app propose d'**envoyer dans l'espace partagé** les tournois et joueurs déjà enregistrés sur ce téléphone.

## Modèle Firestore

- `config/acces` = {code: "…"} : le code du club (console seulement, illisible depuis l'app)
- `admins/<uid>` = {code, le} : un appareil en mode admin ; valable tant que son code est celui de `config/acces`
- `joueurs/<id>` = {n: nom, c: couleur de la raquette, uid: compte du joueur s'il a pris son profil} ; un profil créé par le joueur a pour id son uid
- `tournois/<id>` = le tournoi entier : réglages, joueurs (`rid` = id dans `joueurs`), matchs et scores, `par` et `le` (dernière modification). Les poules sont stockées en `[{ids: […]}]` (Firestore refuse les listes dans une liste).
