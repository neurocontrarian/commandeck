# Préférences

!!! note "Sur Android"
    Cette page décrit l'appli pour ordinateur. Sur le téléphone, l'écran **Réglages** regroupe la
    langue, l'apparence, le thème et la taille des boutons, le délai d'expiration, *Confirmer avant
    d'exécuter*, les catégories affichées, les valeurs de variables enregistrées et les
    sauvegardes. *Cet ordinateur*, *Intégration bureau*, *Autoriser l'accès MCP* et *Licence*
    n'existent que sur ordinateur — l'appli Android s'achète sur Google Play et n'a pas de clé de
    licence.

Ouvrez les Préférences depuis le menu hamburger ou avec `Ctrl+,`.

Les paramètres sont enregistrés immédiatement lorsque vous les modifiez — il n'y a pas de bouton Enregistrer.

---

## Général

![Préférences — Général](../assets/preferences-general.png)

### Langue

Sélectionne la langue de l'interface. Commandeck prend en charge 12 langues :

| Code | Langue |
|------|--------|
| Système | Suivre la locale du bureau (par défaut) |
| en | Anglais |
| fr | Français |
| de | Allemand |
| es | Espagnol |
| it | Italien |
| pt | Portugais |
| ru | Russe |
| ko | Coréen |
| ja | Japonais |
| zh | Chinois (simplifié) |
| ar | Arabe |
| hi | Hindi |

!!! note
    Un changement de langue prend effet après le redémarrage de Commandeck. Une notification toast vous le rappelle.

### Délai d'expiration des commandes

La durée maximale (en secondes) d'attente de la fin d'une commande avant annulation. Par défaut : **30 secondes**.

Augmentez cette valeur pour les commandes censées prendre du temps (copies de grands fichiers, mises à jour système). Diminuez-la pour échouer rapidement sur des machines inaccessibles.

### Disposition de la grille

Il n'y a pas de réglage « boutons par ligne » — la grille se réorganise automatiquement selon la largeur de la fenêtre. Redimensionnez la fenêtre pour plus ou moins de colonnes (jusqu'à une seule colonne). Pour changer la taille des tuiles, utilisez **Taille des boutons** dans [Apparence des boutons](#apparence-des-boutons).

### Confirmer avant d'exécuter par défaut

Lorsque cette option est activée, la case **Confirmer avant d'exécuter** dans l'éditeur de bouton est pré-cochée pour chaque nouveau bouton créé.

N'affecte pas les boutons existants.

### Cet ordinateur

*Linux et macOS.* Le mot de passe administrateur (sudo) de **votre compte sur cet ordinateur**. Seuls les boutons locaux qui ont besoin des droits administrateur l'utilisent — un *Exécuter en tant que* autre que vous, ou une commande qui échoue faute de droits, que Commandeck relance alors une fois en administrateur. Tapez-le et cliquez sur **Enregistrer** ; **Retirer** le supprime. Il reste dans le trousseau du système, jamais dans un fichier de configuration ni dans une sauvegarde.

Sans lui, ces boutons échouent avec un message qui dit où l'ajouter ; tout le reste marche comme avant. En mode **Ouvrir dans un terminal**, vous tapez toujours le mot de passe dans la fenêtre du terminal.

---

## Apparence des boutons

![Préférences — Apparence des boutons](../assets/preferences-appearance.png)

### Taille des boutons

Définit la taille de toutes les tuiles de boutons globalement.

| Taille | Dimensions de la tuile | Taille de l'icône |
|--------|------------------------|-------------------|
| Petite | 80 × 80 px | 20 px |
| Moyenne | 120 × 120 px | 32 px |
| Grande | 160 × 160 px | 48 px |

### Thème des boutons

!!! tip "Fonctionnalité Pro"
    Les thèmes de boutons nécessitent [Commandeck Pro](../pro.md). Dans la version gratuite, cette option est verrouillée sur **Moderne** (le thème par défaut).

Applique un style visuel à toutes les tuiles de boutons. Consultez [Thèmes](../pro/themes.md) pour une description complète et des captures d'écran de chaque option.

| Thème | Style |
|-------|-------|
| Moderne | Tuiles neutres qui suivent le mode clair/sombre, couleur du bouton sur une pastille derrière l'icône (par défaut) |
| Gras | Tuiles colorées pleines avec un fort contraste |
| Phone | Tuiles plates compactes, évoquant un clavier de téléphone |
| Neon | Fond sombre avec des bordures lumineuses de la couleur d'accent |
| Retro | Style monochrome inspiré du terminal avec des lignes de balayage |

---

## Intégration bureau

![Préférences — Intégration bureau](../assets/preferences-desktop.png)


### Toujours au premier plan

Lorsque cette option est activée, la fenêtre Commandeck flotte au-dessus de toutes les autres fenêtres.

- **Windows, macOS et Linux/X11** — fonctionne d'emblée, sans dépendance supplémentaire.
- **Linux/Wayland** — le protocole Wayland n'autorise pas une application à se forcer au premier plan ; l'option est donc désactivée avec une explication. (La plupart des sessions X11, dont celle par défaut de Linux Mint, ne sont pas concernées.)

!!! tip "Garder Commandeck au premier plan sous Wayland"
    Même lorsque l'option de l'application est désactivée, vous pouvez tout de même épingler la fenêtre : **faites un clic droit sur la barre de titre de la fenêtre et choisissez _Toujours au premier plan_**. C'est le gestionnaire de fenêtres de votre bureau qui le fait, et lui en a le droit. Vous pouvez aussi ouvrir une session **X11 / « Xorg »** à l'écran de connexion, où l'option de Commandeck fonctionne normalement.

Ce paramètre est également accessible depuis le menu hamburger comme raccourci.

### Lancer au démarrage de session

Lorsque cette option est activée, Commandeck démarre automatiquement à la connexion à votre bureau. Cela crée un fichier `.desktop` dans `~/.config/autostart/commandeck.desktop`.

La désactivation supprime le fichier de démarrage automatique.

### Terminal

Certains boutons ouvrent une **fenêtre de terminal** pour des outils interactifs (comme `btop` ou `htop`). Commandeck détecte votre terminal automatiquement, mais si votre distribution en fournit un inhabituel, vous pouvez le choisir ici.

- **Automatique (détection)** — l'option par défaut ; Commandeck utilise le premier terminal installé qu'il reconnaît, et respecte la variable d'environnement `$TERMINAL` si elle est définie.
- **_(un terminal précis)_** — la liste affiche les terminaux trouvés sur votre système. Vous pouvez aussi saisir la commande de n'importe quel autre terminal.

---

## IA *(Pro)*

![Préférences — IA](../assets/preferences-mcp.png)

Tout ce qui concerne les applications d'IA (Claude Desktop, Claude Code, Cursor…) se trouve dans cet onglet. Voir [Intégration IA (MCP)](../pro/mcp.fr.md) pour la mise en place.

### Autoriser l'accès MCP

Active le serveur MCP (Model Context Protocol) intégré. Une application d'IA qui y est connectée peut **lire** vos boutons, machines et packs et **vous envoyer des commandes à vérifier** dans **📥 Commandes reçues**. Désactivé par défaut.

### Autoriser l'exécution par l'IA

Permet à l'IA d'exécuter les boutons sur lesquels vous avez coché *Autoriser l'IA à exécuter ce bouton* (dans l'éditeur de bouton). Désactivé par défaut ; voir [Autoriser l'IA à exécuter des boutons](../pro/mcp.fr.md#allowing-ai-to-run-buttons).

### Modifications directes

**Autoriser l'IA à modifier directement les boutons, machines et packs** — décoché par défaut. Sans cette case, l'IA ne peut rien créer, modifier ni supprimer : elle propose, vous décidez. Avec elle, chaque bouton créé par l'IA demande quand même confirmation avant de s'exécuter. Après l'avoir changée, redémarrez votre application d'IA pour qu'elle en tienne compte.

### Connecter à Claude Desktop

Ajoute Commandeck aux réglages de Claude Desktop en un clic (une copie du fichier précédent est gardée). Ouvrez Claude Desktop une fois avant, puis redémarrez-le après la connexion.

### Connecter à Antigravity (Gemini)

Même chose pour Google Antigravity : ajoute Commandeck à son fichier de réglages (`~/.gemini/config/mcp_config.json`, commun à son application, son IDE et sa ligne de commande) et garde une copie du fichier précédent. Redémarrez Antigravity après la connexion.

---

## Sauvegarde *(Pro)* { #backup }

Des fichiers que vous gardez vous-même : **Exporter…** / **Importer…** pour les **Boutons**, les **Machines** et les **Variables** (valeurs enregistrées). Les mots de passe et les clés SSH ne sont jamais inclus. Un import montre toujours son contenu avant de changer quoi que ce soit.

**Réinitialiser aux boutons par défaut** remet les boutons par défaut ; une copie des vôtres est gardée avant.

Pour relier votre téléphone ou passer des boutons d'un appareil à l'autre, utilisez plutôt l'onglet **Synchro**.

---

## Synchro *(Pro)* { #sync }

Vos appareils se retrouvent dans **un seul dossier partagé** sur l'une de vos machines — idéalement votre NAS ou serveur maison — joint par SSH. Rien ne passe par Internet ni par nos serveurs. L'encadré du haut indique où vous en êtes.

| Quoi | Comment ça voyage |
|---|---|
| Commandes préparées par votre IA (**📥 Commandes reçues**) | Toutes seules, vers chaque appareil qui utilise le même dossier |
| Boutons | Lors du jumelage d'un téléphone (code QR) ou d'un autre ordinateur (code) ; ensuite, seulement à la main : **Envoyer des boutons…** sur un appareil, **Récupérer les boutons** sur l'autre |
| Machines, boutons, valeurs enregistrées, accès au dossier pour un nouvel appareil | Une fois, avec le code QR (téléphone) ou le code de liaison (autre ordinateur) |
| Mots de passe, clés SSH | Jamais |

1. **Dossier partagé** — **Machine qui contient le dossier** : choisissez votre NAS, puis **Tester**. *Désactivé (cet ordinateur seul)* suffit si vous n'utilisez que cet ordinateur : les commandes de votre IA arrivent déjà dans **📥 Commandes reçues** ici. *Cet ordinateur* (Linux et macOS seulement, avancé) est le dossier du compte sous lequel Commandeck tourne, pour un téléphone qui se connecte à cet ordinateur par SSH ; un autre compte du même ordinateur l'atteint comme n'importe quelle machine, avec une fiche machine au nom de ce compte. **Avancé : dossier** contient le nom du dossier — le même sur chaque appareil.
2. **Copier votre configuration vers un autre appareil** — une seule fois par appareil : il reçoit vos machines, vos boutons et l'accès au dossier partagé, sans rien retaper (même réseau). Sous **Envoyer d'ici vers :**, **Un téléphone (code QR)…** pour un téléphone sur le même Wi-Fi ([guide](../how-to/ai-to-phone.md)), ou **Un autre ordinateur (code)…**, qui affiche ici un code ; sur l'autre ordinateur, sous **Recevoir ici la configuration d'un autre ordinateur :**, cliquez sur **Entrer le code affiché sur l'autre ordinateur…**, collez-le, vérifiez ce qui est arrivé, puis **Appliquer** (les machines sans leurs mots de passe, les boutons par le choix d'import habituel, les valeurs enregistrées et le dossier partagé). Collez le code directement sur l'autre ordinateur — jamais dans un message, un courriel ou à une IA : il ouvre aussi votre dossier partagé. Vous pouvez aussi y ajouter la même machine, avec le même compte, et la choisir dans son propre onglet **Synchro**. Sous **Appareils qui ont accès au dossier partagé**, **Afficher les appareils reliés** liste chaque appareil par son nom, avec la date de liaison (un accès plus ancien, créé avant que les appareils soient nommés, s'affiche *Appareil relié le …*) ; retirez un appareil perdu ou vendu.
3. **Échanger des boutons via le dossier partagé** — **Envoyer des boutons…** vous laisse cocher tous les boutons, une catégorie ou quelques-uns ; l'envoi remplace la copie qui attend dans le dossier partagé. **Récupérer les boutons** affiche cette copie avant de l'importer : **Importer et mettre à jour les existants** (le choix par défaut) ajoute les nouveaux boutons et reprend les modifications faites sur l'autre appareil, **Ajouter sans toucher aux existants** ne change rien d'autre, et **Tout remplacer (efface les vôtres)** n'est proposé que pour une copie complète — jamais pour une sélection.

---

## Catégories

![Préférences — Catégories](../assets/preferences-categories.png)

Liste toutes les catégories qui existent actuellement dans votre configuration de boutons. Chaque ligne possède une option à bascule :

- **Activée** — la catégorie apparaît dans le menu déroulant de catégories de la barre d'en-tête et ses boutons apparaissent dans la grille
- **Désactivée** — la catégorie et ses boutons sont masqués de la grille (mais pas supprimés)

C'est la façon de restaurer une catégorie après l'avoir masquée avec clic droit → **Masquer la catégorie**.

La liste se met à jour automatiquement lorsque vous ajoutez ou supprimez des catégories.

---

## « Exécuter en tant que » enregistrés *(Pro)*

Gérez-les depuis le menu hamburger → **« Exécuter en tant que » enregistrés**. Chacun regroupe :

- **Nom du profil** — un libellé court et descriptif (par ex. `En tant que www-data dans /var/www`)
- **Exécuter en tant que** — l'utilisateur cible : utilisateur courant (sans sudo), root, ou un nom d'utilisateur personnalisé
- **Répertoire de travail** — le répertoire dans lequel effectuer un `cd` avant d'exécuter la commande

Un « Exécuter en tant que » enregistré ne contient **aucun mot de passe** : `sudo` utilise le mot de passe administrateur de la [fiche de la machine](ssh-machines.fr.md#mot-de-passe-administrateur) (ou de [Cet ordinateur](#cet-ordinateur) ci-dessus).

Choisissez-en un sur un bouton dans l'[Éditeur de bouton](button-editor.fr.md#executer-en-tant-que) (**Exécuter en tant que** → **Enregistré : *nom***). Voir [« Exécuter en tant que » enregistrés](execution-profiles.fr.md).

!!! tip "Fonctionnalité Pro"
    Les « Exécuter en tant que » enregistrés nécessitent [Commandeck Pro](../pro.md).

---

## Licence

![Préférences — Licence](../assets/preferences-license.png)

Gère votre licence Commandeck Pro.

!!! note "Édition gratuite"
    Dans l'édition gratuite, cet onglet explique que Pro est un téléchargement séparé avec 14 jours d'essai, et propose **Télécharger Commandeck Pro** (la dernière version Pro pour votre système) ainsi qu'un bouton pour acheter une licence. Une clé ne peut être activée que dans l'édition Pro.

### Activation

1. Achetez une licence sur la [page Commandeck Pro](../pro.md)
2. Collez votre clé de licence dans le champ
3. Cliquez sur **Activer Pro**

Une connexion internet est nécessaire pour l'activation initiale.

### Affichage de la licence active

Lorsqu'une licence valide est active, cette section affiche :

- **Type de licence** — Pro (achat unique)
- **Nombre d'activations** — ex. *1 / 3*
- **Statut** — Active

### Désactivation

Cliquez sur **Désactiver la licence** pour retirer la licence Pro de cet appareil. Les limites de la version gratuite s'appliquent immédiatement.

Rien n'est supprimé. Vos boutons restent — les boutons locaux sont illimités dans la version gratuite. Seules les fonctionnalités Pro se verrouillent jusqu'à la réactivation : les machines SSH cessent de fonctionner (leurs boutons restent mais ne peuvent plus s'exécuter à distance), les thèmes personnalisés reviennent au thème par défaut, et la sauvegarde/restauration ainsi que le serveur MCP deviennent indisponibles.
