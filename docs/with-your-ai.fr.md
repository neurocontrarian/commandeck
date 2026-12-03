---
description: "Boutons préparés par votre IA : l'appli d'IA de votre ordinateur envoie chaque commande sur votre téléphone, vous la lisez et touchez Exécuter. Rien ne tourne sans vous, et l'IA n'atteint jamais vos machines."
---

# Boutons préparés par votre IA

**Votre IA prépare la commande. Vous appuyez sur le bouton.**

Vous demandez déjà à une IA comment régler un souci sur votre NAS ou votre serveur maison. Jusqu'ici, sa réponse était le début d'une corvée : copier la commande, ouvrir un terminal, se connecter, coller, croiser les doigts. Avec Commandeck, l'appli d'IA de votre ordinateur **envoie la commande directement sur votre téléphone**. Vous la lisez, touchez **Exécuter** et voyez le résultat. Elle vaut la peine d'être gardée ? Une touche de plus en fait un bouton que vous retrouverez le mois prochain.

C'est là qu'elle brille : quand la machine est ailleurs. Le NAS au sous-sol, le PC multimédia sous la télé, le Raspberry Pi au garage. Votre téléphone devient la télécommande, et l'IA prépare ce qu'on y met.

!!! tip "Pas de téléphone Android ? Vérifiez-les sur l'ordinateur"
    Depuis la version 2.5.4, les mêmes commandes attendent aussi dans Commandeck **sur votre ordinateur** : un bandeau ambré apparaît en haut de la fenêtre (*1 commande reçue — à vérifier*), ou ouvrez **menu ☰ → Commandes reçues**. Vous lisez la commande et ce que l'IA dit qu'elle fait, vous choisissez la machine, puis **Exécuter**, **Garder comme bouton** ou **Supprimer** — et après l'exécution, **Envoyer le résultat à l'IA** si vous voulez qu'elle voie la sortie. Rien à régler : sans dossier de synchro, elles attendent sur cet ordinateur (version 2.5.6 ou plus). Par défaut, votre IA ne peut ni ajouter ni modifier de boutons elle-même — c'est vous qui gardez ceux que vous voulez ; pour l'y autoriser, cochez **Autoriser l'IA à modifier directement les boutons, machines et packs** dans **Préférences → IA**. Voir [Intégration IA (MCP)](pro/mcp.md).

![Commandeck sur Android affichant une commande préparée par votre IA](assets/android-preview.png)

---

## Comment ça marche

1. **Vous demandez** à l'appli d'IA de votre ordinateur, avec vos mots : *« Avec Commandeck, envoie sur mon téléphone une commande qui montre l'espace libre sur mon NAS. »*
2. **Elle prépare la commande** et la dépose dans un dossier de votre propre NAS, avec une phrase qui explique ce qu'elle fait.
3. **Votre téléphone l'affiche** dans *Commandes reçues* : le nom, l'explication, s'il **lit seulement** ou **change quelque chose**, la commande exacte et la machine où elle tournera.
4. **Vous décidez** : **Exécuter**, **Garder comme bouton** ou **Supprimer**.
5. **Bloqué ?** Sur l'écran de résultat, touchez **Envoyer le résultat à l'IA** et demandez-lui de le lire. Elle peut expliquer une erreur et vous envoyer l'étape suivante.

---

## Vous gardez la main

- **Rien ne tourne sans vous.** Chaque commande attend que vous l'ayez lue et touché Exécuter. L'IA ne peut pas enchaîner des commandes seule, la nuit, pendant votre absence.
- **L'IA n'atteint jamais vos machines.** Elle écrit dans un dossier de votre NAS ; seul votre téléphone se connecte à vos machines. Pas de cloud, aucun serveur à nous entre les deux.
- **Vous choisissez ce qu'elle voit.** Un résultat ne repart vers l'IA que si vous touchez *Envoyer le résultat à l'IA*.

!!! warning "N'exécutez pas ce que vous ne comprenez pas"
    Toucher Exécuter sur une commande que vous ne comprenez pas, c'est le même risque que de laisser l'IA la lancer. Avant de toucher, demandez à votre IA : *« Explique cette commande avec des mots simples. Est-ce qu'elle lit seulement, ou est-ce qu'elle change quelque chose ? »* Si la réponse vous inquiète, supprimez-la.

---

## Ce qu'il vous faut

- **Commandeck Pro sur votre ordinateur** (Windows, Mac ou Linux) — l'[essai gratuit de 14 jours](pro.md) comprend tout.
- **Commandeck sur votre téléphone Android** — en phase de test : voir [Android](android-beta.md) pour y participer.
- **Une appli d'IA installée sur cet ordinateur et capable d'utiliser des outils**, comme Claude Desktop (connexion en un clic). Testé pour l'instant avec Claude Desktop et Claude Code ; les autres applis d'IA compatibles avec les outils « MCP » n'ont pas encore été testées — ça viendra. Une IA utilisée dans un navigateur ou comme appli de téléphone ne peut pas le faire.
- **Un NAS ou un serveur maison toujours allumé**, ajouté comme machine dans Commandeck.

**Mise en place :** [Votre IA envoie les commandes sur votre téléphone](how-to/ai-to-phone.md) — trois étapes, une dizaine de minutes.

---

## De bonnes premières demandes

> Avec Commandeck, envoie sur mon téléphone une commande qui montre quel disque est presque plein.

> Jellyfin est lent ce soir. Avec Commandeck, envoie-moi une commande qui montre ce qui occupe le processeur de mon NAS.

> Avec Commandeck, envoie-moi une commande qui liste les conteneurs arrêtés.

**Voir aussi :** [Intégration IA (MCP)](pro/mcp.md) liste tout ce que votre IA peut faire dans Commandeck, y compris créer des boutons directement sur votre ordinateur.
