# Plan du portfolio de Benjeddou Israa

## Objectif

Créer un portfolio professionnel, dynamique et responsive, en français, qui présente le profil de Benjeddou Israa et facilite la prise de contact par des recruteurs et des clients.

## Architecture proposée

- **Frontend :** React, TypeScript et Vite ; navigation par sections, animations légères, mise en page responsive et formulaire de contact.
- **Backend :** API REST Python avec Flask, servant le contenu du portfolio et enregistrant les messages de contact.
- **Base de données :** MySQL, lancée localement avec Docker Compose ; SQLAlchemy pour l’accès aux données.
- **Périmètre :** exécution locale uniquement ; pas de compte utilisateur, d’administration ni de déploiement cloud.

## Contenu et fonctionnalités

- Sections : Accueil, À propos, Compétences, Expériences, Projet, Formations et Contact.
- Contenu de profil chargé depuis l’API ; expériences et formations initialisées avec les informations fournies.
- Le PFE GONSER GROUP peut être mis en avant comme projet, clairement identifié comme PFE. Aucun autre projet ne sera inventé.
- Le formulaire valide les champs et enregistre chaque demande dans la base ; l’interface affiche les états de chargement, de succès et d’erreur.
- Liens de contact par email et téléphone, avec la localisation indiquée « La Petite Ariana, Tunisie ».
- Design professionnel avec une identité visuelle distinctive, typographie soignée, cartes de contenu et animations discrètes, en respectant l’accessibilité et la lisibilité.

## Garde-fous sur le contenu

- Interface française uniquement.
- Ne pas inventer d’adresse postale, de projet distinct, de technologies, de titres ni de dates.
- Afficher le téléphone exactement sous la forme `28089413`.
- Utiliser l’adresse email fournie.

## Validation proposée

Vérifier le démarrage du frontend, le démarrage de l’API et de MySQL, le chargement du contenu depuis l’API et l’enregistrement d’un message de contact.

**Statut : approuvé par l’utilisateur ; génération autorisée.**
