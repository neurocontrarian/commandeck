---
description: "Boutons préparés par votre IA : l'appli d'IA de votre ordinateur envoie chaque commande dans Commandeck — sur cet ordinateur, un autre PC ou votre téléphone Android (en test). Vous la lisez et cliquez sur Exécuter. Rien ne tourne sans vous."
---

# Boutons préparés par votre IA

**Votre IA prépare la commande. Vous appuyez sur le bouton.**

Vous demandez déjà à une IA comment régler un souci sur votre NAS ou votre serveur maison. Jusqu'ici, sa réponse était le début d'une corvée : copier la commande, ouvrir un terminal, se connecter, coller, croiser les doigts. Avec Commandeck, l'appli d'IA de votre ordinateur **envoie la commande directement dans Commandeck** — sur cet ordinateur, sur un autre ordinateur ou sur votre téléphone Android *(actuellement en test fermé)*. Vous la lisez, cliquez ou touchez **Exécuter**, et voyez le résultat. Elle vaut la peine d'être gardée ? Un clic de plus en fait un bouton que vous retrouverez le mois prochain.

- **Sur cet ordinateur :** fonctionne tout de suite, sans aucun dossier de synchro à régler — les commandes attendent dans **📥 Commandes reçues** (avec un bandeau ambré en haut de la fenêtre).
- **Sur un autre ordinateur ou votre téléphone Android *(en test)* :** choisissez un dossier sur votre propre NAS dans **Préférences → Synchro**, et les mêmes commandes apparaissent sur chaque appareil où Commandeck est installé.

![Commandeck affichant une commande préparée par votre IA](assets/android-preview.png)

---

## Comment ça marche

1. **Vous demandez** à l'appli d'IA de votre ordinateur, avec vos mots : *« Avec Commandeck, envoie-moi une commande qui montre l'espace libre sur mon NAS. »*
2. **Elle prépare la commande** et la dépose dans votre boîte Commandeck — localement sur cet ordinateur, ou dans un dossier de votre propre NAS si vous partagez avec d'autres appareils — avec une phrase simple qui explique ce qu'elle fait.
3. **Commandeck l'affiche** dans **📥 Commandes reçues** (sur votre ordinateur, un autre PC ou votre téléphone Android) : le nom, l'explication, un badge qui dit si elle **lit seulement** ou **change quelque chose**, un avertissement explicite si elle tourne en **administrateur (`root`)** ou sous un autre compte, la commande exacte (repliée — un clic pour l'ouvrir) et la machine où elle s'exécutera. Une tâche longue peut durer jusqu'à 10 minutes si l'IA demande plus de temps, et un long script arrive en étapes numérotées sur une seule carte, lancées dans l'ordre d'un clic, avec arrêt à la première étape en échec.
4. **Vous décidez** : **Exécuter**, **Garder comme bouton** (enregistré avec confirmation activée — et si l'IA a corrigé un bouton que vous aviez déjà gardé, le garder met ce bouton à jour sur place au lieu de créer un doublon) ou **Supprimer**.
5. **Bloqué ?** Sur l'écran de résultat, cliquez ou touchez **Envoyer le résultat à l'IA** et demandez-lui de le lire. Elle peut expliquer une erreur et vous envoyer l'étape suivante.

---

## Vous gardez la main

- **Rien ne tourne sans vous.** Chaque commande attend que vous l'ayez lue et cliqué ou touché Exécuter. L'IA ne peut pas enchaîner des commandes seule, la nuit, pendant votre absence.
- **Vos boutons restent à vous.** Par défaut, votre IA ne peut ni ajouter, ni modifier, ni supprimer aucun bouton, machine ou pack — elle lit seulement votre configuration et dépose des propositions dans **📥 Commandes reçues**. *(Les modifications directes sont désactivées par défaut et activables dans **Préférences → IA**.)*
- **L'IA n'atteint jamais vos machines.** Les commandes attendent sur votre ordinateur ou dans un dossier de votre NAS ; seul Commandeck se connecte à vos machines en SSH. Pas de cloud, aucun serveur à nous entre les deux.
- **Vous choisissez ce qu'elle voit.** Un résultat ne repart vers l'IA que si vous cliquez ou touchez *Envoyer le résultat à l'IA*.

!!! warning "N'exécutez pas ce que vous ne comprenez pas"
    Cliquer ou toucher Exécuter sur une commande que vous ne comprenez pas, c'est le même risque que de laisser l'IA la lancer. Avant de lancer, demandez à votre IA : *« Explique cette commande avec des mots simples. Est-ce qu'elle lit seulement, ou est-ce qu'elle change quelque chose ? »* Si la réponse vous inquiète, supprimez-la.

---

## Ce qu'il vous faut

- **Commandeck Pro sur votre ordinateur** (Windows, macOS Apple Silicon ou Linux) — l'[essai gratuit de 14 jours](pro.md) comprend tout.
- **Une appli d'IA installée sur cet ordinateur et capable d'utiliser des outils**, comme Claude Desktop ou Google Antigravity (Gemini) — toutes deux se branchent en un clic dans **Préférences → IA**. Testé pour l'instant avec Claude Desktop et Claude Code ; les autres applis d'IA compatibles avec les outils « MCP » n'ont pas encore été testées — ça viendra. Une IA utilisée dans un navigateur ou comme appli de téléphone ne peut pas le faire.
- **En option — pour recevoir aussi les commandes sur d'autres appareils :** un NAS ou serveur maison toujours allumé (pour le dossier de synchro partagé), plus Commandeck sur vos autres ordinateurs ou sur votre **téléphone Android** — *actuellement en test fermé : voir [Android](android-beta.md) pour y participer*.

**Mise en place :** [Votre IA envoie les commandes dans Commandeck](how-to/ai-to-phone.md) — un clic sur votre ordinateur, plus la mise en place optionnelle multi-appareils / téléphone.

---

## De bonnes premières demandes

> Avec Commandeck, envoie-moi une commande qui montre quel disque est presque plein sur mon NAS.

> Jellyfin est lent ce soir. Avec Commandeck, envoie-moi une commande qui montre ce qui occupe le processeur de mon NAS.

> Avec Commandeck, envoie-moi une commande qui liste les conteneurs arrêtés.

**Voir aussi :** [Intégration IA (MCP)](pro/mcp.md) liste tout ce que votre IA peut faire dans Commandeck, y compris les options facultatives d'édition directe et d'exécution dans **Préférences → IA**.
