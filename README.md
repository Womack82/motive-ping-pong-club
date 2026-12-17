# tennis-table-tournament

https://womack82.github.io/tennis-table-tournament/

Une app web pour organiser un tournoi de ping-pong, pensée pour le téléphone. Tout tient dans un seul fichier, `index.html` : pas d'installation, pas de serveur.

## Fonctions

- **Inscription des joueurs** : on peut en ajouter plusieurs d'un coup en séparant les noms par des virgules.
- **Deux formules** :
  - élimination directe : si le nombre de joueurs ne remplit pas le tableau, certains sont exemptés du premier tour ;
  - poule où tout le monde se rencontre, avec un classement (départage : victoires, différence de sets, sets gagnés).
- **Matchs au meilleur de 1, 3, 5 ou 7 sets**, avec tirage au sort de l'ordre en option.
- **Saisie des scores** avec des boutons + et −. Le gagnant passe tout seul au tour suivant. Si on corrige un score, les tours suivants se mettent à jour.
- **Copier les résultats** pour les coller dans un groupe de messages.

## Utilisation

Ouvre l'adresse ci-dessus, ou `index.html` dans un navigateur. Le site est publié avec GitHub Pages depuis la branche `main`, dossier racine.

Les données sont enregistrées dans le navigateur (`localStorage`) de l'appareil où on les entre. Elles ne sont pas partagées entre plusieurs téléphones.
