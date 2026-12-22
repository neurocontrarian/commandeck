# Machines SSH

!!! tip "Fonctionnalité Pro"
    Les machines SSH nécessitent [Commandeck Pro](../pro.md).

Commandeck se connecte aux serveurs distants en SSH. Vous pouvez vous authentifier soit avec une **clé SSH** (recommandé), soit avec un **mot de passe**. Si vous choisissez le mot de passe, celui-ci est conservé dans le trousseau sécurisé de votre système d'exploitation — jamais en clair dans un fichier de configuration, et jamais inclus dans une sauvegarde.

---

## Gestion des machines

Ouvrez **Menu → Gérer les machines** pour voir la liste complète des machines. Depuis cette fenêtre, vous pouvez ajouter, modifier et supprimer des machines.

!!! note "Supprimer une machine sur Android"
    Si certains de vos boutons ne tournent **que** sur cette machine, le téléphone les liste d'abord et vous propose de **les déplacer vers une autre machine** ou de **les supprimer avec elle** — sinon ils n'apparaîtraient plus nulle part sur le téléphone.

![Boîte de dialogue Gérer les machines](../assets/machines-list.png)

!!! note
    L'élément de menu **Gérer les machines** est verrouillé dans la version gratuite.

---

## Détecter les machines sur le réseau

Plutôt que de taper une adresse IP à la main, cliquez sur **Détecter** dans la fenêtre Gérer les machines. Commandeck analyse votre réseau local à la recherche des appareils qui acceptent les connexions SSH (port 22) et liste ceux qu'il trouve.

1. Commandeck remplit automatiquement le **Sous-réseau** de votre réseau (par exemple `192.168.1.`). Si vos machines sont sur une autre plage — un VPN, ou un routeur en `192.168.0.` — modifiez ce champ, puis cliquez sur **Analyser**.
2. Choisissez un appareil dans les résultats et cliquez sur **Ajouter cette machine**. Le formulaire Ajouter une machine s'ouvre avec l'adresse IP et le nom déjà remplis — il ne vous reste qu'à renseigner l'utilisateur SSH et la clé, puis **Tester** et **Enregistrer**.

Les machines déjà ajoutées sont masquées des résultats : seuls les nouveaux appareils sont proposés.

!!! tip "Faire apparaître les noms des appareils"
    Commandeck tente de découvrir le nom de chaque appareil automatiquement, dans cet ordre : DNS inversé, puis **mDNS / Bonjour** (les noms `.local` qu'annoncent les Mac, les Raspberry Pi / avahi et la plupart des NAS), puis **NetBIOS** (Windows et Samba). Les appareils qui ne s'annoncent pas — typiquement les serveurs sans interface et les conteneurs Docker — n'affichent que leur adresse IP.

    Pour obtenir un nom pour ceux-là aussi, votre routeur/DNS doit répondre aux requêtes inversées de votre réseau local. Sur **OPNsense / pfSense avec Unbound**, activez *Register DHCP leases* et *Register DHCP static mappings*. Si un filtre DNS comme **AdGuard Home** ou Pi-hole se trouve devant Unbound, pointez ses *serveurs DNS privés inverses* vers le résolveur Unbound pour que les requêtes `PTR` privées reçoivent une réponse. Vérifiez depuis un terminal avec `getent hosts <ip>` — dès que cela renvoie le nom, relancez le scan et Commandeck l'affichera aussi.

!!! note
    La détection trouve les appareils dont le SSH (port 22) est ouvert. Un appareil protégé par un pare-feu peut ne pas apparaître même s'il exécute SSH.

---

## Boîte de dialogue Ajouter une machine

Cliquez sur **+** dans la boîte de dialogue Machines pour ouvrir le formulaire Ajouter une machine.

![Boîte de dialogue Ajouter une machine](../assets/machine-dialog.png)

### Nom

Un nom d'affichage utilisé uniquement dans Commandeck. Choisissez quelque chose de descriptif — vous verrez ce nom dans les éditeurs de boutons et dans le sélecteur de machine.

Exemples : `Serveur Plex`, `Pi-hole`, `VPS Pro`, `NAS`

### Hôte / IP

L'adresse IP ou le nom d'hôte de la machine distante. Elle doit être accessible depuis votre ordinateur sur le réseau.

Exemples : `192.168.1.50`, `plex.local`, `monserveur.exemple.com`

!!! tip "Hors de chez vous"
    Commandeck joint vos machines sur votre propre réseau. Pour les utiliser d'ailleurs, connectez le téléphone ou l'ordinateur par votre propre VPN (Tailscale, WireGuard…) et mettez dans **Hôte / IP** l'adresse que ce VPN donne à la machine. Avec le VPN aussi actif à la maison, cette seule adresse marche partout.

### Utilisateur SSH

Le nom d'utilisateur pour se connecter sur la machine distante.

Exemples : `pi`, `ubuntu`, `admin`, `votrenom`

### Port

Le port SSH. Par défaut : **22**. Modifiez ce champ uniquement si votre serveur utilise SSH sur un port non standard.

### Authentification

Choisissez comment Commandeck se connecte à cette machine :

- **Clé SSH** *(recommandé)* — utilise un fichier de clé privée (voir [Chemin de la clé SSH](#chemin-de-la-cle-ssh) ci-dessous). Plus rien à saisir ni à stocker une fois configuré.
- **Mot de passe** — se connecter avec un mot de passe que Commandeck conserve dans le trousseau de votre système (voir [Mot de passe SSH](#mot-de-passe-ssh) ci-dessous).

Les clés SSH sont l'option la plus sûre et la plus pratique — une fois configurées, vous ne saisissez plus jamais de mot de passe. L'authentification par mot de passe est prévue pour les serveurs où vous ne pouvez pas installer de clé.

### Chemin de la clé SSH

Le chemin vers le fichier de clé privée utilisé pour l'authentification.

Exemples : `~/.ssh/id_rsa`, `~/.ssh/id_ed25519`, `~/.ssh/cle_monserveur`

Si le champ est vide, Commandeck utilise votre agent SSH ou la clé par défaut (`~/.ssh/id_rsa`).

!!! note
    Les clés avec une phrase de passe nécessitent un `ssh-agent` en cours d'exécution avec la clé chargée. Si la clé est verrouillée, Commandeck affiche un message d'erreur clair — il ne demandera pas la phrase de passe de manière interactive.

### Mot de passe SSH

Utilisé uniquement lorsque **Authentification** est réglé sur **Mot de passe**. Saisissez le mot de passe de connexion de l'utilisateur distant ; Commandeck l'enregistre et l'utilise à chaque connexion à cette machine. Utilisez **Tester** pour vérifier que le mot de passe fonctionne avant d'enregistrer.

!!! info "Où votre mot de passe est stocké"
    Les mots de passe enregistrés résident dans le trousseau sécurisé de votre système d'exploitation — **GNOME Keyring / KWallet** sous Linux, **Trousseau** sous macOS, **Gestionnaire d'identifiants** sous Windows — chiffrés au repos. Ils ne sont **jamais** écrits dans les fichiers de configuration de Commandeck ni **jamais** inclus dans une sauvegarde.

    Si aucun trousseau système n'est disponible (par exemple une machine Linux minimale ou sans interface), Commandeck se rabat sur un fichier local obfusqué (`.secrets`, lisible uniquement par votre compte) et vous avertit que ce n'est pas un chiffrement fort. Dans ce cas, préférez une clé SSH.

### Mot de passe administrateur

Certains boutons ont besoin des droits administrateur sur la machine (redémarrer un service, installer les mises à jour, éteindre). `sudo` demande alors le mot de passe du compte avec lequel Commandeck **se connecte** — ce mot de passe appartient donc à cette fiche machine, jamais à un bouton.

- **Connexion par mot de passe :** laissez cochée **C'est aussi le mot de passe administrateur (sudo)** (c'est le réglage par défaut) — le mot de passe de connexion répond aussi à `sudo`. Décochez seulement si le mot de passe administrateur de ce compte est différent.
- **Connexion par clé SSH :** tapez le mot de passe du compte dans **Mot de passe admin**. C'est facultatif : laissez vide si la machine n'en demande jamais (connexion en `root`, ou `sudo` réglé sans mot de passe).

Il est gardé comme le mot de passe SSH : dans le trousseau du système, jamais dans un fichier de configuration ni dans une sauvegarde. Quand un bouton échoue faute de droits administrateur, Commandeck le relance une fois en administrateur avec ce mot de passe. S'il n'y en a pas, le message d'erreur le dit et nomme cette fiche machine.

!!! tip "Deux comptes sur un même ordinateur"
    Une fiche machine = **une adresse + un compte**. Pour vous connecter au même ordinateur sous deux utilisateurs différents, créez deux fiches (par exemple *Mini (fabien)* et *Mini (claude-ai)*). Pour lancer seulement quelques boutons sous un autre utilisateur, gardez une seule fiche et utilisez plutôt un [« Exécuter en tant que » enregistré](execution-profiles.fr.md) — il utilise le mot de passe administrateur de cette fiche.

### Icône

Une icône visuelle affichée à côté du nom de la machine dans le sélecteur et la liste des machines. Six icônes sont disponibles : bureau, ordinateur portable, serveur, routeur, point d'accès Wi-Fi et un appareil générique.

---

## Configuration des clés SSH { #configuration-des-clés-ssh }

Si vous n'avez pas encore de paire de clés SSH, Commandeck peut en générer une pour vous et copier la clé publique sur le serveur :

1. Cliquez sur **Générer une clé SSH** — Commandeck crée une paire de clés Ed25519 dans `~/.ssh/`
2. Cliquez sur **Copier la clé sur le serveur** — saisissez votre mot de passe une seule fois (il n'est pas stocké). Cela exécute `ssh-copy-id` en interne
3. Les connexions futures utilisent automatiquement la clé, sans mot de passe

!!! note "Sur Android"
    L'appli Android ne crée pas de clé. Créez-la sur votre ordinateur comme ci-dessus, puis, dans
    la fiche de la machine sur le téléphone, collez la clé **privée** ou touchez **Choisir un
    fichier de clé…** — ou connectez-vous plutôt par mot de passe.

---

## Test de la connexion

Cliquez sur **Tester** dans la boîte de dialogue de la machine. Commandeck exécute `echo commandeck-ok` sur l'hôte distant. Un message vert confirme que la connexion fonctionne. En cas d'échec, une phrase claire explique d'abord pourquoi — machine injoignable, connexion refusée ou empreinte de sécurité modifiée (ci-dessous) — avec le message SSH brut en dessous.

Une deuxième ligne parle des **droits administrateur** : oui (connecté en root), oui sans mot de passe, oui avec le mot de passe enregistré, un mot de passe est nécessaire et aucun n'est enregistré, le mot de passe enregistré a été refusé, ce compte n'a pas le droit d'administrer la machine, ou `sudo` n'est pas installé. L'éditeur de bouton se sert de cette réponse pour vous prévenir *avant* qu'un bouton qui demande les droits administrateur n'échoue.

Si vous avez réinstallé un serveur, un Raspberry Pi ou une machine Batocera, le test affiche **Empreinte de sécurité modifiée** avec la nouvelle empreinte SHA-256. Vérifiez que le changement vient bien de vous, puis choisissez **Accepter la nouvelle empreinte** (ou **Garder l'empreinte enregistrée** pour vous arrêter là). Ce choix n'apparaît que dans le test de la machine — un bouton ou une IA ne peut jamais accepter une nouvelle empreinte tout seul. Voir [Sécurité](security.md) pour plus de détails.

Effectuez le test après l'ajout d'une machine et à chaque modification des informations d'identification.

---

## Réveiller une machine (Wake-on-LAN) { #waking-a-machine-wake-on-lan }

Un bouton **Réveiller la machine** allume un ordinateur depuis votre téléphone ou depuis cet ordinateur, sans autre ordinateur entre les deux. Il envoie le « signal de réveil » (un paquet Wake-on-LAN) à la carte réseau de la machine.

1. Dans le BIOS de la machine, activez **Wake-on-LAN** (souvent sous *Power* ou *APM*, sous le nom « Power On By PCI-E »). Sur certaines cartes mères, désactivez aussi **ErP**, sinon la carte réseau n'a plus de courant une fois la machine éteinte.
2. En général, il n'y a rien à faire : quand vous **enregistrez** la machine ou cliquez sur **Test** pendant qu'elle est allumée, Commandeck remplit lui-même son **Adresse de la carte réseau** (une carte Wi-Fi n'est remplie que par Test, qui vous prévient). Sinon, cliquez sur **Trouver**, à côté du champ.
3. Dans l'[Éditeur de bouton](button-editor.md), choisissez **Type › Réveiller la machine (Wake-on-LAN)**, puis la machine.

Le bouton envoie le signal, attend que la machine réponde sur son port SSH et vous dit qu'elle est allumée. Cela ne marche que si votre téléphone ou votre ordinateur est sur le **même réseau** que la machine : le signal ne traverse pas Internet. Une carte **Wi-Fi** ne réveille presque jamais une machine : branchez-la par câble. Un système sans SSH (Windows, par exemple) ne peut pas confirmer qu'il est allumé, même quand il l'est.

**Adresse de diffusion (facultatif)** : laissez-la vide. Remplissez-la seulement si votre réseau n'est pas un réseau domestique habituel (le signal est alors envoyé à cette adresse).

---

## Assigner des machines à un bouton { #assigner-des-machines-à-un-bouton }

Dans l'[Éditeur de bouton](button-editor.md), la section **Machines cibles** affiche vos machines sous forme de boutons bascule. Activez les machines souhaitées.

---

## Le sélecteur de machine { #le-sélecteur-de-machine }

Lorsqu'un bouton a deux cibles ou plus activées, un clic dessus ouvre la boîte de dialogue du sélecteur de machine.

![Sélecteur de machine](../assets/machine-picker.png)

Le sélecteur liste chaque cible activée. Sélectionnez-en une et cliquez sur **Exécuter**. La commande s'exécute uniquement sur la machine sélectionnée.

!!! tip
    Si vous souhaitez exécuter sur toutes les machines à la fois sans choisir, vous pouvez le faire en créant des boutons séparés par machine, ou en utilisant la sélection multiple pour les exécuter en séquence.

---

## Modes de sortie via SSH

Les trois modes d'exécution fonctionnent via SSH :

| Mode | Comportement |
|------|--------------|
| **Silencieux** | Le résultat est affiché sous forme de notification toast |
| **Afficher la sortie** | Le `stdout`/`stderr` distant est affiché dans une boîte de dialogue après la fin de la commande |
| **Ouvrir dans le terminal** | Commandeck génère une commande `ssh -t` et l'ouvre dans votre émulateur de terminal — session interactive complète |

Sur une machine qui se connecte par **mot de passe**, Commandeck fournit lui-même le mot de passe enregistré à `ssh` : la fenêtre de terminal ne le demande pas (Linux et macOS — sous Windows, vous le tapez encore). Un bouton qui utilise `sudo` sur un compte autre que `root` demande toujours le mot de passe administrateur dans la fenêtre.

!!! note "Sur Android"
    Sur Android, **Ouvrir dans le terminal** ouvre une **vue en direct** en lecture seule dans
    l'appli : vous regardez le programme tourner, mais vous ne pouvez rien y taper. Un programme
    qui se pilote au clavier (`ncdu`, un shell) demande un ordinateur.
