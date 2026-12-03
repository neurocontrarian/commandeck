---
description: "Votre IA écrit la commande, votre téléphone l'exécute. Commandeck dépose chaque commande proposée par votre IA sur votre téléphone : vous la lisez et touchez Exécuter. Rien à copier, rien ne s'exécute tout seul."
---

# Votre IA envoie les commandes sur votre téléphone

Vous demandez à votre IA comment réparer quelque chose sur votre NAS. Elle répond par une commande. Commence alors la corvée : la copier, ouvrir un terminal, se connecter au serveur, coller, espérer que rien n'a été coupé. Et le mois suivant, quand il vous la faut de nouveau, elle est enterrée quelque part dans une vieille conversation.

Avec Commandeck, l'IA **envoie la commande directement sur votre téléphone**. Vous la lisez, touchez **Exécuter**, et voyez le résultat. Si elle vaut la peine d'être gardée, une touche en fait un bouton.

- **Rien ne s'exécute tout seul.** Chaque commande attend que vous l'ayez lue et touché Exécuter.
- **Rien ne passe par internet ni par nos serveurs.** Les commandes transitent par un dossier sur votre propre NAS ou serveur.
- **L'IA ne voit un résultat que si vous le lui envoyez.** Après une exécution, c'est vous qui décidez de toucher *Envoyer le résultat à l'IA*.


C'est ce que nous appelons les **[Boutons préparés par votre IA](../with-your-ai.md)**. Une règle : si vous ne comprenez pas une commande, demandez à votre IA de l'expliquer — *est-ce qu'elle lit seulement, ou est-ce qu'elle change quelque chose ?* — avant de toucher Exécuter.

!!! tip "Pas de téléphone Android ? Vérifiez-les sur l'ordinateur"
    Depuis la version 2.5.4, les mêmes commandes attendent aussi dans Commandeck **sur votre ordinateur** : un bandeau ambré apparaît en haut de la fenêtre (*1 commande reçue — à vérifier*), ou ouvrez **menu ☰ → Commandes reçues**. Vous lisez la commande et ce que l'IA dit qu'elle fait, vous choisissez la machine, puis **Exécuter**, **Garder comme bouton** ou **Supprimer** — et après l'exécution, **Envoyer le résultat à l'IA** si vous voulez qu'elle voie la sortie. Rien à régler : sans dossier de synchro, elles attendent sur cet ordinateur (version 2.5.6 ou plus). Par défaut, votre IA ne peut ni ajouter ni modifier de boutons elle-même — c'est vous qui gardez ceux que vous voulez ; pour l'y autoriser, cochez **Autoriser l'IA à modifier directement les boutons, machines et packs** dans **Préférences → IA**. Voir [Intégration IA (MCP)](../pro/mcp.md).

![Commandeck sur Android affichant une commande prête à vérifier](../assets/android-preview.png)

---

## Ce qu'il vous faut

1. **Commandeck Pro sur votre ordinateur** — Windows, Mac ou Linux. L'[essai gratuit de 14 jours](../pro.md) comprend tout.
2. **Commandeck sur votre téléphone Android** — voir [Android](../android-beta.md).
3. **Une application d'IA installée sur ce même ordinateur, capable d'utiliser des outils.** Claude Desktop se branche en un clic (ci-dessous). Pour l'instant, c'est testé avec Claude Desktop et Claude Code. Les autres applications qui prennent en charge les outils « MCP », comme Cursor, devraient fonctionner aussi mais n'ont pas encore été testées — ça viendra. Leur réglage est sur la page [Intégration IA](../pro/mcp.md).
4. **Un NAS ou un serveur maison qui reste allumé**, déjà ajouté comme machine dans Commandeck. C'est là que les commandes attendent votre téléphone.

!!! warning "Une IA dans un navigateur ne peut pas le faire"
    ChatGPT, Gemini ou Claude utilisés **dans un navigateur ou dans une application de téléphone** ne peuvent pas joindre Commandeck : ils tournent sur l'ordinateur de quelqu'un d'autre, pas sur le vôtre. Il faut une application d'IA installée sur votre propre ordinateur.

Votre téléphone et votre NAS doivent être sur le même réseau — le Wi-Fi de la maison, ou votre propre VPN quand vous êtes ailleurs.

---

## Étape 1 — Choisir où les commandes attendent

Sur votre ordinateur : **menu ☰ → Préférences → onglet Synchro** → **Machine** : choisissez votre NAS. Laissez le **Dossier** tel quel.

Ce dossier sur votre NAS est le point de rendez-vous : l'IA y dépose les commandes, votre téléphone les y prend.

## Étape 2 — Brancher Claude Desktop

Ouvrez Claude Desktop au moins une fois avant (il crée son fichier de réglages au premier lancement). Puis, sur votre ordinateur : **menu ☰ → Préférences → onglet IA** → **Connecter à Claude Desktop**.

Puis **quittez complètement Claude Desktop** (sous Windows : clic droit sur son icône près de l'horloge → Quitter) et rouvrez-le. Commandeck apparaît maintenant dans sa liste d'outils. Vos autres outils dans Claude Desktop ne sont pas touchés : Commandeck ajoute seulement une entrée nommée *commandeck* dans le fichier de réglages de Claude Desktop, et garde une copie de l'ancien fichier à côté (`.bak`).

Vous utilisez une autre application d'IA ? Suivez plutôt la page [Intégration IA](../pro/mcp.md), puis revenez à l'étape 3.

## Étape 3 — Relier votre téléphone (un code QR)

1. Sur votre ordinateur : **menu ☰ → Préférences → onglet Sauvegarde** → **Envoyer vers mon téléphone…** Un code QR s'affiche.
2. Sur votre téléphone (même Wi-Fi) : **⚙ Réglages → Synchro → Scanner le code**.
3. Vérifiez ce qui arrive — vos machines, vos boutons, le dossier de synchro — et touchez **Continuer**.
4. Ouvrez chaque nouvelle machine sur le téléphone pour y ajouter son mot de passe ou sa clé SSH : ils ne voyagent jamais dans un code.

Le téléphone indique alors **Relié à** votre NAS, et un bouton **↻** apparaît en haut de vos boutons.

!!! tip "Windows pose une question sur le réseau ?"
    La première fois, Windows peut demander si Commandeck a le droit d'utiliser le réseau. Autorisez-le sur les **réseaux privés**, sinon le téléphone ne peut pas joindre le code.

---

## À l'usage

**Demandez à votre IA**, avec vos mots :

> Avec Commandeck, envoie sur mon téléphone une commande qui montre l'espace libre sur mon NAS.

**Sur votre téléphone**, touchez **↻** (ou la bande orange **1 commande reçue — à vérifier**). Chaque commande montre son nom, l'explication de l'IA, un badge qui dit si elle **lit seulement** ou **change quelque chose**, la commande exacte et la machine où elle s'exécutera. La plus récente est en haut.

Pour chacune, choisissez :

| Bouton | Ce qu'il fait |
|--------|---------------|
| **Exécuter** | L'exécute tout de suite et montre le résultat. La commande reste dans la liste. |
| **Garder comme bouton** | L'ajoute à vos boutons pour la prochaine fois. Elle demandera confirmation avant de s'exécuter. |
| **Supprimer** | La retire. |

**Sur l'écran de résultat :**

- **Relancer** exécute la même commande une fois de plus, sur la même machine.
- **Envoyer le résultat à l'IA** renvoie ce que vous voyez à votre IA. Demandez-lui ensuite : *« Lis le résultat que je viens de t'envoyer. »* Elle peut expliquer une erreur ou proposer l'étape suivante — et l'envoyer elle aussi sur votre téléphone.

---

## Si vous perdez votre téléphone

Le code QR a donné à votre téléphone une clé du dossier de synchro sur votre NAS. Traitez-la comme le mot de passe de ce compte : si le téléphone est perdu ou vendu, retirez-lui l'accès.

Sur votre ordinateur : **menu ☰ → Préférences → Synchro → Afficher les téléphones reliés**, puis retirez celui que vous n'utilisez plus.

---

**À voir aussi :** [Intégration IA (MCP)](../pro/mcp.md) liste tout ce que votre IA peut faire dans Commandeck. [SSH et multi-machines](../pro/ssh.md) explique comment ajouter votre NAS comme machine.
