---
description: "Activer le SSH sur votre Synology, Raspberry Pi, Proxmox ou serveur maison et le relier à Commandeck en cinq minutes — sans ouvrir un terminal."
---

# Connecter votre NAS ou serveur maison pour la première fois

Pour lancer des boutons sur votre NAS, Raspberry Pi ou serveur maison depuis votre ordinateur Windows ou Mac, Commandeck se connecte en **SSH**. Rien n’est installé sur votre serveur : le SSH est déjà intégré, il suffit de l’activer une fois.

---

## Étape 1 — Activer le SSH sur votre machine

Selon votre matériel :

- **NAS Synology :** ouvrez DSM → **Panneau de configuration → Terminal et SNMP** → cochez **Activer le service SSH** → **Appliquer**.
- **Raspberry Pi :** ouvrez **Configuration du Raspberry Pi → Interfaces** → activez **SSH** (ou cochez *Activer SSH* dans Raspberry Pi Imager).
- **Proxmox / Unraid :** le SSH est en général déjà actif par défaut.
- **Mini-PC Ubuntu / Debian :** s’il ne répond pas encore, installez `openssh-server` une seule fois (`sudo apt install openssh-server`).

---

## Étape 2 — Trouver son adresse IP

Votre machine a une adresse locale sur votre réseau maison, souvent de la forme `192.168.…` ou `10.0.…`.

- **Directement dans Commandeck :** **Menu ☰ → Gérer les machines → Détecter** pour détecter automatiquement les appareils de votre réseau.
- **Ou dans votre box / tableau de bord du NAS :** regardez la liste des appareils connectés (sur Synology, c’est la même adresse que dans votre navigateur pour ouvrir DSM, sans `:5000`).

---

## Étape 3 — Ajouter la machine dans Commandeck

1. Ouvrez **Menu ☰ → Gérer les machines → Ajouter une machine**.
2. Remplissez :
   - **Nom :** un nom simple (ex. `NAS maison`, `Serveur médias`)
   - **Hôte / IP :** l’adresse trouvée à l’étape 2 (ex. `192.168.1.50`)
   - **Utilisateur SSH :** votre identifiant sur le NAS ou le serveur
   - **Authentification :** commencez par **Mot de passe** (il est enregistré dans le coffre-fort de votre ordinateur — Gestionnaire Windows, Trousseau macOS ou trousseau Linux — jamais dans un fichier en clair).
3. Sous **Tester la connexion**, cliquez sur **Tester**, puis **Enregistrer**.

![Ajout d'un serveur maison dans Commandeck](../assets/machine-dialog.png)

---

## Étape 4 — Installer un pack gratuit et tester un bouton

Ouvrez **Menu ☰ → Packs de boutons**, installez **Home Server Starter** (ou Jellyfin, Plex, Immich, Home Assistant), et choisissez votre nouvelle machine. Cliquez sur **Test Internet** : votre télécommande fonctionne.

**Envie de passer à une clé SSH plus tard ?** Commandeck peut la créer et la copier pour vous en un clic — voir [SSH & multi-machines](../pro/ssh.md).
