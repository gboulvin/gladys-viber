# Viber

Envoyez des notifications et des messages de scène Gladys via un bot Viber (service cloud, envoi uniquement).

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes.
2. Cherchez **Viber** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur : l'intégration apparaît dans la liste.

## Configuration

1. Créez un compte bot sur le [panneau d'administration Viber](https://partners.viber.com/account/create-bot-account) et copiez son **jeton d'authentification**.
2. Dans l'onglet **Configuration**, collez le jeton dans **Jeton du bot**, changez au besoin le **Nom de l'expéditeur**, puis enregistrez.
3. Cliquez sur **Tester la connexion** : le nom du bot et son nombre d'abonnés s'affichent.
4. Dans **Mon compte**, saisissez votre **Identifiant Viber** (celui que Viber attribue à votre compte pour ce bot). Vous devez d'abord vous être abonné au bot dans Viber : un bot ne peut écrire qu'à ses abonnés.

L'intégration envoie seulement des messages : elle ne reçoit pas ce que vous écrivez au bot.

## Utilisation

Une fois votre identifiant renseigné, Gladys vous envoie vos notifications et les réponses du chat dans Viber.

## Scènes et tableaux de bord

- **Action de scène « Envoyer un message Viber »** : envoie un texte à un identifiant Viber. Sorties : `sent` et `message_token`. Les variables de la scène sont utilisables dans le message.
- **Déclencheurs de scène** : aucun, l'intégration ne reçoit pas de messages.
- **Widget « Bot Viber »** : état de la connexion, nom du bot et nombre d'abonnés.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-viber/issues).
