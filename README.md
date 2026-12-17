# tennis-table-tournament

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

Les données sont enregistrées dans le navigateur (`localStorage`) de l'appareil où on les entre. Elles ne sont pas partagées entre plusieurs téléphones.
