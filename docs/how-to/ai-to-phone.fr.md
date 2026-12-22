---
description: "Votre IA écrit la commande, Commandeck vous laisse la vérifier et l'exécuter — sur votre ordinateur, un autre PC ou votre téléphone Android (en test). Rien à copier, rien ne s'exécute tout seul."
---

# Votre IA envoie les commandes dans Commandeck

Vous demandez à votre IA comment réparer quelque chose sur votre NAS ou votre serveur. Elle répond par une commande. Commence alors la corvée : la copier, ouvrir un terminal, se connecter, coller, espérer que rien n'a été coupé. Et le mois suivant, quand il vous la faut de nouveau, elle est enterrée quelque part dans une vieille conversation.

Avec Commandeck, votre IA **envoie la commande directement dans Commandeck** — tout de suite sur cet ordinateur, et en option sur tout autre ordinateur ou sur votre téléphone Android *(actuellement en test fermé)* où Commandeck est installé. Vous la lisez, cliquez ou touchez **Exécuter**, et voyez le résultat. Si elle vaut la peine d'être gardée, un clic de plus en fait un bouton.

- **Rien ne s'exécute tout seul.** Chaque commande attend que vous l'ayez lue et cliqué ou touché Exécuter.
- **Vos boutons restent à vous.** Par défaut, l'IA ne peut ni ajouter, ni modifier, ni supprimer vos boutons — elle dépose uniquement des propositions à vérifier.
- **Rien ne passe par internet ni par nos serveurs.** Les commandes attendent localement sur cet ordinateur, ou dans un dossier sur votre propre NAS si vous partagez entre plusieurs appareils.
- **L'IA ne voit un résultat que si vous le lui envoyez.** Après une exécution, c'est vous qui décidez de cliquer ou toucher *Envoyer le résultat à l'IA*.

C'est ce que nous appelons les **[Boutons préparés par votre IA](../with-your-ai.md)**. Une règle : si vous ne comprenez pas une commande, demandez à votre IA de l'expliquer — *est-ce qu'elle lit seulement, ou est-ce qu'elle change quelque chose ?* — avant de lancer.

![Commandeck affichant une commande prête à vérifier](../assets/android-preview.png)

---

## Ce qu'il vous faut

1. **Commandeck Pro sur votre ordinateur** — Windows, macOS Apple Silicon ou Linux. L'[essai gratuit de 14 jours](../pro.md) comprend tout.
2. **Une application d'IA installée sur ce même ordinateur, capable d'utiliser des outils.** Claude Desktop et Google Antigravity (Gemini) se branchent en un clic (ci-dessous). Pour l'instant, c'est testé avec Claude Desktop et Claude Code. Les autres applications qui prennent en charge les outils « MCP », comme Cursor, devraient fonctionner aussi mais n'ont pas encore été testées — ça viendra. Leur réglage est sur la page [Intégration IA](../pro/mcp.md).
3. **En option — pour recevoir aussi les commandes sur d'autres appareils :**
   - **Un NAS ou serveur maison qui reste allumé**, déjà ajouté comme machine dans Commandeck (il sert de dossier de synchro partagé).
   - **Commandeck sur un autre ordinateur** (Windows, macOS Apple Silicon ou Linux) et/ou **Commandeck sur votre téléphone Android** — *actuellement en test fermé : voir [Android](../android-beta.md)*.

!!! warning "Une IA dans un navigateur ne peut pas le faire"
    ChatGPT, Gemini ou Claude utilisés **dans un navigateur ou dans une application de téléphone** ne peuvent pas joindre Commandeck : ils tournent sur l'ordinateur de quelqu'un d'autre, pas sur le vôtre. Il faut une application d'IA installée sur votre propre ordinateur.

---

## Étape 1 — Brancher votre application d'IA

- **Claude Desktop :** ouvrez-le au moins une fois avant (il crée son fichier de réglages au premier lancement). Dans Commandeck : **menu ☰ → Préférences → onglet IA** → **Connecter à Claude Desktop**, puis **quittez complètement Claude Desktop** (sous Windows : clic droit sur son icône près de l'horloge → Quitter) et rouvrez-le.
- **Google Antigravity (Gemini) :** dans Commandeck : **menu ☰ → Préférences → onglet IA** → **Connecter à Antigravity (Gemini)**, puis redémarrez Antigravity (ou redémarrez Commandeck dans la liste des serveurs MCP).

Dans les deux cas, vos autres outils ne sont pas touchés : Commandeck ajoute seulement une entrée nommée *commandeck* dans le fichier de réglages de l'application, et garde une copie de l'ancien fichier à côté (`.bak`).

Vous utilisez une autre application d'IA ? Suivez plutôt la page [Intégration IA](../pro/mcp.md).

!!! tip "Vous utilisez Commandeck uniquement sur cet ordinateur ? C'est déjà prêt"
    Sans dossier de synchro configuré, les commandes attendent localement sur cet ordinateur et apparaissent aussitôt dans **📥 Commandes reçues** (bouton en haut de la fenêtre, **menu ☰ → Commandes reçues**, ou bandeau ambré). Passez directement à **À l'usage** ci-dessous — les étapes 2 et 3 ne servent que si vous voulez aussi recevoir les commandes sur d'autres appareils.

---

## Étape 2 *(en option)* — Partager avec d'autres ordinateurs ou un téléphone

Pour recevoir les mêmes commandes préparées par votre IA sur un autre ordinateur (Windows, Mac, Linux) ou sur votre téléphone Android, choisissez un dossier de synchro partagé sur votre NAS :

Sur votre ordinateur : **menu ☰ → Préférences → onglet Synchro** → **Machine qui contient le dossier** : choisissez votre NAS, puis cliquez sur **Tester**.

Ce dossier sur votre NAS est le point de rendez-vous : votre IA y dépose les commandes, et chaque installation de Commandeck reliée à ce même dossier les récupère (sur le réseau de la maison, ou via votre propre VPN quand vous êtes ailleurs).

- **Sur un autre ordinateur :** copiez votre configuration d'un coup avec **Un autre ordinateur (code)…** sur le premier ordinateur et **Entrer le code affiché sur l'autre ordinateur…** sur le second (dans **Préférences → Synchro**), ou ajoutez le même NAS à la main et choisissez-le dans **Préférences → Synchro**.
- **Sur un téléphone Android *(en test)* :** poursuivez avec l'étape 3 ci-dessous.

---

## Étape 3 *(en option — Android, en test)* — Relier votre téléphone (un code QR)

1. Sur votre ordinateur : **menu ☰ → Préférences → onglet Synchro** → **Un téléphone (code QR)…** Un code QR s'affiche.
2. Sur votre téléphone (même Wi-Fi) : **⚙ Réglages → Synchro → Scanner le code**.
3. Vérifiez ce qui arrive — vos machines, vos boutons, le dossier de synchro — et touchez **Continuer**.
4. Ouvrez chaque nouvelle machine sur le téléphone pour y ajouter son mot de passe ou sa clé SSH : ils ne voyagent jamais dans un code.

Le téléphone indique alors **Relié à** votre NAS, et un bouton **↻** apparaît en haut de vos boutons.

!!! tip "Windows pose une question sur le réseau ?"
    La première fois, Windows peut demander si Commandeck a le droit d'utiliser le réseau. Autorisez-le sur les **réseaux privés**, sinon le téléphone ne peut pas joindre le code.

---

## À l'usage

**Demandez à votre IA**, avec vos mots :

> Avec Commandeck, envoie-moi une commande qui montre l'espace libre sur mon NAS.

**Ouvrez Commandes reçues :**

- **Sur votre ordinateur :** cliquez sur le bouton **📥** en haut à droite, sur le bandeau ambré **1 commande reçue — à vérifier**, ou sur **menu ☰ → Commandes reçues**.
- **Sur votre téléphone Android *(en test)* :** touchez **↻** ou le bandeau ambré **1 commande reçue — à vérifier**.

Chaque commande montre son nom, l'explication de l'IA, un badge qui dit si elle **lit seulement** ou **change quelque chose**, un avertissement explicite si elle tourne en **administrateur (`root`)** ou avec un autre compte, un badge **⏱ Peut durer jusqu'à N min** quand l'IA a prévu un délai plus long (jusqu'à 10 min), la commande exacte (repliée sous **▸ La commande · N lignes** — touchez ou cliquez pour l'ouvrir, car certains scripts sont longs) et la machine où elle s'exécutera. La plus récente est en haut.

Pour chacune, choisissez :

| Bouton | Ce qu'il fait |
|--------|---------------|
| **Exécuter** | L'exécute tout de suite et montre le résultat. La commande reste dans la liste. |
| **Garder comme bouton** | L'ajoute à vos boutons pour la prochaine fois (avec confirmation activée). Si l'IA a corrigé un bouton que vous aviez déjà gardé, la carte annonce *La garder remplace votre bouton « X » (même place, toujours sur ...).* et le met à jour sur place au lieu de créer un doublon. *(Sur un autre appareil — votre téléphone ou un autre ordinateur — cela fonctionne uniquement pour les boutons copiés avec Synchro ; sinon la carte annonce un nouveau bouton.)* |
| **Supprimer** | La retire. |

**Les longs scripts arrivent en étapes.** Une commande est limitée à 8 000 caractères (certains serveurs SSH refusent plus long). Quand votre IA a besoin de plus, elle envoie le script en étapes numérotées, regroupées sur **une seule carte** : chaque étape avec son explication, et un seul bouton **Exécuter les N étapes** qui les exécute dans l'ordre et **s'arrête à la première étape en échec**. Tant qu'une étape manque, la carte l'indique et ne peut pas être lancée. *(Bureau 2.5.8 et plus ; Android 1.0.45 et plus.)*

**Sur l'écran de résultat :**

- **Envoyer le résultat à l'IA** renvoie ce que vous voyez à votre IA. Demandez-lui ensuite : *« Lis le résultat que je viens de t'envoyer. »* Elle peut expliquer une erreur ou proposer l'étape suivante — et l'envoyer elle aussi dans Commandeck.
- Le même **Envoyer le résultat à l'IA** apparaît aussi sur le résultat de vos propres boutons, pas seulement sur les commandes envoyées par l'IA. Demandez-lui : *« Lis le résultat de mon bouton Disque. »*
- Si une commande atteint sa limite de temps, le haut de l'écran affiche **⏱ Arrêtée après N s : la limite de temps est atteinte. Ce qu'elle a affiché jusque-là est ci-dessous.** — vous gardez la sortie partielle et pouvez l'envoyer à votre IA.
- Sur Android, **A− / A+** ajuste la taille du texte, **Garder les colonnes / Couper les lignes** bascule les tableaux larges entre défilement horizontal et retour à la ligne.
- **Relancer** exécute la même commande une fois de plus sur la même machine et affiche le nouveau résultat dans la même fenêtre (téléphone et ordinateur).

!!! tip "Partager vos boutons gardés avec vos autres appareils"
    Dès que vous gardez ou améliorez des boutons sur un appareil, ouvrez **Préférences → Synchro** (ou **⚙ Réglages → Synchro** sur Android) et utilisez **Envoyer des boutons…** pour déposer toute une catégorie ou une sélection de boutons dans le dossier partagé, puis **Récupérer les boutons** sur l'autre appareil (vous les voyez avant qu'ils soient importés).

---

## Si vous perdez votre téléphone

Le code QR a donné à votre téléphone une clé du dossier de synchro sur votre NAS. Traitez-la comme le mot de passe de ce compte : si le téléphone est perdu ou vendu, retirez-lui l'accès.

Sur votre ordinateur : **menu ☰ → Préférences → Synchro → Afficher les appareils reliés**, puis retirez celui que vous n'utilisez plus.

---

**À voir aussi :** [Intégration IA (MCP)](../pro/mcp.md) liste tout ce que votre IA peut faire dans Commandeck. [SSH et multi-machines](../pro/ssh.md) explique comment ajouter votre NAS comme machine.
