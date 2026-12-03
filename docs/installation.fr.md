---
description: "Installer Commandeck sur Windows, macOS ou Linux, étape par étape — y compris via le Microsoft Store et les avertissements affichés au premier lancement."
---

# Installation

Commandeck fonctionne sur **Windows, macOS et Linux**. La
**[page de téléchargement](download.md)** propose toujours la dernière version pour les trois —
ajoutez-la à vos favoris.

Toutes les versions **Pro** incluent un **essai gratuit de 14 jours** — sans compte,
sans carte. L'essai démarre automatiquement au premier lancement. Si vous souhaitez piloter un NAS, un Raspberry Pi ou un serveur en SSH, choisissez **Pro**.

---

## Windows (10 / 11, 64 bits)

**Le plus simple (sans aucun avertissement) :** installez Commandeck Pro depuis le **[Microsoft Store](https://apps.microsoft.com/detail/9N2855D45P0Z)** — Windows l’installe et le met à jour tout seul, sans fenêtre SmartScreen.

Ou téléchargez l'installateur direct :

| Fichier | Quand l'utiliser |
|---------|------------------|
| `Commandeck-Pro-Windows-x64.exe` | Installateur **Pro** (SSH, multi-machines, thèmes, sauvegarde). Essai de 14 jours inclus. |
| `Commandeck-Windows-x64.exe` | **Gratuit** — commandes sur cet ordinateur uniquement (raccourci menu Démarrer + désinstallateur). |

Lancez l'installeur. L'installeur direct `.exe` n'est **pas encore signé numériquement**, donc SmartScreen peut vous avertir au premier lancement :
cliquez sur **Informations complémentaires → Exécuter quand même**.

---

## macOS (Apple Silicon)

| Fichier | Quand l'utiliser |
|---------|------------------|
| `Commandeck-Pro-macOS-AppleSilicon.dmg` | **Pro.** Essai de 14 jours inclus. |
| `Commandeck-macOS-AppleSilicon.dmg` | **Gratuit** (commandes locales uniquement). |

Ouvrez le `.dmg` et glissez **Commandeck** sur le dossier **Applications** — relâchez quand le
dossier se surligne. Puis **éjectez le disque** apparu sur le bureau : une app lancée depuis le
`.dmg` lui-même ne fonctionnera pas.

> **Les Mac Intel ne sont pas encore pris en charge** — la version est pour Apple Silicon (M1 ou plus récent).

L'application n'est **pas encore signée**, donc au premier lancement macOS affiche
*« Apple n'a pas pu vérifier que Commandeck ne contient pas de logiciels malveillants »*.
Il faut trois étapes pour passer :

1. Cliquez **OK** — jamais *Placer dans la corbeille*.
2. Ouvrez **Réglages Système → Confidentialité et sécurité** et descendez jusqu'à la section
   *Sécurité* : une ligne *« Commandeck » a été bloqué* propose **Ouvrir quand même**.
   Cliquez-la et confirmez avec Touch ID ou votre mot de passe. Cette ligne n'apparaît
   qu'après une tentative de lancement.
3. **Relancez Commandeck.** Le même avertissement revient, mais avec un bouton de plus :
   **Ouvrir quand même**. Cliquez-le. C'est la dernière fois que vous le verrez.

> À partir de macOS 15, le clic droit sur l'app → *Ouvrir* ne fonctionne plus pour une app non
> signée. Les Réglages Système sont le seul chemin.

Si le bouton n'apparaît pas, la même chose depuis le Terminal :

```bash
xattr -dr com.apple.quarantine /Applications/Commandeck.app
```

---

## Linux (AppImage)

Un seul fichier, aucune installation. Téléchargez-le, rendez-le exécutable, lancez-le.
L'AppImage est **autonome** : tout est déjà intégré dans le fichier, il n'y a rien d'autre à installer.

| Fichier | Quand l'utiliser |
|---------|------------------|
| `Commandeck-Pro-Linux-x86_64.AppImage` | **Pro — Intel/AMD.** Essai de 14 jours inclus. |
| `Commandeck-Pro-Linux-ARM64.AppImage` | **Pro — ARM64** (Raspberry Pi 4+, serveur ARM, VM Apple Silicon). Essai de 14 jours inclus. |
| `Commandeck-Linux-x86_64.AppImage` | **Gratuit — Intel/AMD** (local uniquement). |
| `Commandeck-Linux-ARM64.AppImage` | **Gratuit — ARM64** (local uniquement). |

Vous ne savez pas quel processeur vous avez ? Lancez `uname -m` — `x86_64` pour
Intel/AMD, `aarch64` pour ARM.

```bash
chmod +x Commandeck-*.AppImage
./Commandeck-*.AppImage
```

Si votre distribution signale un greffon de plateforme Qt manquant au lancement,
installez `libxcb-cursor0` :

=== "Debian / Ubuntu / Linux Mint"

    ```bash
    sudo apt install libxcb-cursor0
    ```

=== "Fedora"

    ```bash
    sudo dnf install xcb-util-cursor
    ```

=== "Arch Linux"

    ```bash
    sudo pacman -S xcb-util-cursor
    ```

---

## Mise à jour

Pour mettre à jour, téléchargez le dernier installateur depuis la
[page de téléchargement](download.md) et
installez-le par-dessus votre version actuelle — vos boutons et réglages sont conservés. Sous Windows, la version du Microsoft Store se met à jour automatiquement.
