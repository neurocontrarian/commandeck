---
description: "Commandeck Pro atteint vos serveurs en SSH, lance un bouton sur plusieurs machines à la fois, et ajoute thèmes et sauvegarde. 29 $ une fois, pour de bon. Essai de 14 jours."
---

# Commandeck Pro

Commandeck existe en deux versions : **Gratuite** (exécution locale uniquement) et **Pro** (avec SSH et intégration IA).

## Gratuit vs Pro { #free-vs-pro }

| | Gratuit | Pro |
|--|---------|-----|
| Exécution locale | Illimitée | Illimitée |
| Boutons personnalisés | Illimités | Illimités |
| Boutons par défaut | Visibles, exécutables, modifiables, supprimables | Idem |
| Variables de commande (`{{…}}`) + valeurs sauvegardées | ✓ | ✓ |
| Machines SSH | — | Illimitées |
| Boutons multi-machines | — | ✓ |
| Sélection multiple + actions de groupe | — | ✓ |
| Thèmes de boutons (Bold, Phone, Neon, Retro…) | — | ✓ |
| Thème CSS personnalisé | — | ✓ |
| « Exécuter en tant que » enregistrés | — | ✓ |
| Sauvegarde / restauration de la config | — | ✓ |
| Serveur MCP (intégration IA) | — | ✓ |
| Synchro entre appareils — les commandes de votre IA sur votre téléphone ou un autre PC (📥 Commandes reçues), liaison téléphone (code QR) ou autre ordinateur (code), échange sélectif de boutons | — | ✓ |
| Exécution de boutons par l'IA | — | ✓ |

!!! note
    Les versions Gratuite et Pro sont des **téléchargements séparés**, pas le même fichier débloqué par une clé. La version Gratuite ne contient aucune fonction Pro.

!!! note "Et sur Android ?"
    L'appli Android s'achète à part, sur Google Play. En SSH, elle fait tout ce que propose la
    colonne Pro, sauf la sélection multiple, le CSS personnalisé et l'intégration IA (MCP), et
    elle n'exécute jamais de commande sur le téléphone lui-même. Comparaison complète :
    [Qu'est-ce que l'appli Android fait différemment ?](faq.md#android-vs-computer)

## Tarif

**29 $ — achat unique. Payez une fois, c'est à vous pour toujours.** Pas d'abonnement, pas de renouvellement — la version achetée fonctionne à vie, avec notre [politique de remboursement de 14 jours](legal/refund.md). Une future version majeure (Commandeck 3) serait un achat séparé ; tout ce que vous avez acheté reste à vous.

[Obtenir une licence →](https://neurocontrarian.lemonsqueezy.com/checkout/buy/9c16845a-8ab6-4a36-b8da-9874d9d64f33){ .md-button .md-button--primary }

## Essai gratuit de 14 jours

La version Pro inclut un **essai automatique de 14 jours** qui démarre au premier lancement. Pas de clé de licence, pas de paiement, pas de saisie d'email — toutes les fonctionnalités Pro sont disponibles immédiatement.

Pendant tout l'essai, un bandeau dans la fenêtre compte les jours restants. Après le 14ᵉ jour, les fonctionnalités Pro deviennent en lecture seule (grisées) — vos boutons, machines et préférences ne sont **jamais supprimés**.

Pour continuer à utiliser Pro, activez une licence depuis **Préférences → Licence**.

## Activer votre licence

1. Ouvrez les **Préférences** (`Ctrl+,`)
2. Faites défiler jusqu'à la section **Licence**
3. Saisissez l'adresse email utilisée pour l'achat
4. Collez votre clé de licence
5. Cliquez sur **Activer Pro**

Une connexion internet n'est nécessaire que pour l'activation initiale. Ensuite, Commandeck fonctionne entièrement hors ligne — aucune connexion n'est requise pour l'usage quotidien. Lorsque vous êtes connecté, il revérifie occasionnellement votre licence en arrière-plan ; hors ligne, elle reste simplement active.

## Désactivation

Pour retirer la licence d'un appareil : **Préférences → Licence → Désactiver la licence**.

Cela libère un emplacement d'activation pour utiliser la même clé sur un autre appareil. Votre licence Pro autorise jusqu'à **3 activations simultanées sur des appareils desktop** (Linux, macOS, Windows) que vous utilisez personnellement — voir [Licence & Appareils](pro/license-devices.fr.md) pour plus de détails.

!!! note "Android est un produit séparé"
    La licence desktop couvre **uniquement le desktop** (Linux, macOS, Windows). L'application Android est un produit distinct disponible sur Google Play avec sa propre facturation — elle n'est pas couverte par la clé de licence desktop.

Les limites de la version Gratuite s'appliquent immédiatement après la désactivation. Vos boutons ne sont pas supprimés ; les fonctionnalités Pro sont restaurées lors de la réactivation.

## « Exécuter en tant que » enregistrés *(Pro)*

Enregistrez des conditions d'exécution réutilisables — un utilisateur cible et un répertoire de travail — sous un seul nom.

Assignez un profil à n'importe quel bouton — lors de l'exécution, la commande s'exécute sous l'utilisateur spécifié dans le répertoire spécifié, avec le mot de passe administrateur fourni par la fiche de la machine, tapé une fois par machine (aucune invite dans le terminal).

Les profils fonctionnent en exécution locale et distante (SSH), y compris en mode **Ouvrir dans le terminal**.

Gérez-les depuis le menu hamburger → **« Exécuter en tant que » enregistrés**.

---

## Sauvegarde et restauration *(Pro)*

Exportez et importez votre configuration complète depuis les **Préférences** :

- **Sauvegarde des boutons** — exporte vos boutons dans un fichier `.cdbackup` (boutons uniquement)
- **Sauvegarde des machines** — exporte les définitions des machines SSH dans un fichier `.cdmachines` (les clés privées SSH ne sont jamais incluses)
- **Sauvegarde des variables** — exporte vos valeurs de commande enregistrées dans un fichier `.cdvariables`

Restaurez depuis la même section des Préférences. L'importation des boutons fusionne avec les boutons par défaut existants — les nouveaux boutons par défaut ajoutés ultérieurement ne sont jamais perdus.

---

## Intégration IA *(Pro)*

Le serveur MCP permet aux assistants IA comme Claude, Cursor ou Open WebUI de lire votre configuration et de vous envoyer des commandes à vérifier dans **📥 Commandes reçues** — sur votre ordinateur, un autre PC ou votre téléphone Android *(en test)* — avec des options facultatives pour modifier ou exécuter des boutons directement. Voir [Boutons préparés par votre IA](with-your-ai.md) et [Intégration IA (MCP)](pro/mcp.fr.md).
