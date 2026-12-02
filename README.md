# Se7ti — bêta technique
Guide indépendant pour le Maroc. Ne pas présenter comme service médical officiel ni comme outil de triage.

## Déployer
Sur Netlify : importer ce dépôt GitHub, sélectionner la branche voulue, commande `node scripts/build.mjs`, dossier `dist`. Node 22. Aucun secret ni installation npm requis. En local : `node scripts/build.mjs`, puis servir dist via un serveur HTTP.

## Avant lancement public
- Faire valider les 29 fiches et 6 fiches de secours historiques par un médecin et relire les traductions (darija, arabe, français). Le fichier js/data.js est conservé comme brouillon, exclu du site publié. Les fiches bêta ne contiennent que des titres.
- Confirmer les numéros par région et vérifier les liens; 141 et 15 sont référencés dans sources.html. Ne pas utiliser de numéros étrangers au Maroc.
- Tester sur mobile, clavier, navigation RTL, recherche, liens tel et déploiement; vérifier le nom de domaine et les mentions de l'éditeur.
- Avant de collecter des données de santé, vérifier les obligations locales de protection des données. La bêta ne transmet pas les recherches au serveur.
- Retirer noindex dans HTML, robots.txt et netlify.toml seulement après validation; noindex n'est pas un contrôle d'accès. Utiliser une preview privée ou une protection d'accès si nécessaire.
