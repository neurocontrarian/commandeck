---
description: "Install Commandeck on Windows, macOS or Linux, step by step — including the Microsoft Store option and the first-launch warnings on Windows and macOS."
---

# Installation

Commandeck runs on **Windows, macOS, and Linux**. The
**[download page](download.md)** always has the newest version for all three — bookmark it.

All **Pro** builds include a **14-day free trial** — no account, no card. The trial
starts automatically on first launch. If you want to reach a NAS, Raspberry Pi or home server over SSH, pick **Pro**.

---

## Windows (10 / 11, 64-bit)

**Easiest option (no security warning):** install Commandeck Pro from the **[Microsoft Store](https://apps.microsoft.com/detail/9N2855D45P0Z)** — Windows installs and updates it automatically, with no SmartScreen prompt.

Or download the standalone installer:

| File | When to use |
|------|-------------|
| `Commandeck-Pro-Windows-x64.exe` | **Pro** installer (SSH, multi-machine, themes, backup). 14-day trial included. |
| `Commandeck-Windows-x64.exe` | **Free** — local commands on this PC only (Start-menu shortcut + uninstaller). |

Run the installer. The standalone `.exe` is **not yet code-signed**, so Windows SmartScreen may warn you on first launch: click **More info → Run anyway**.

---

## macOS (Apple Silicon)

| File | When to use |
|------|-------------|
| `Commandeck-Pro-macOS-AppleSilicon.dmg` | **Pro.** 14-day trial included. |
| `Commandeck-macOS-AppleSilicon.dmg` | **Free** (local commands only). |

Open the `.dmg` and drag **Commandeck** onto the **Applications** folder — let go once the
folder highlights. Then **eject the disk** that appeared on your Desktop: an app launched from
the `.dmg` itself will not work.

> **Intel Macs are not supported yet** — the build is for Apple Silicon (M1 or later).

The app is **not yet code-signed**, so on first launch macOS shows *"Apple could not verify
that Commandeck is free of malware"*. Getting past it takes three steps:

1. Click **OK** — never *Move to Trash*.
2. Open **System Settings → Privacy & Security** and scroll down to *Security*: a line saying
   *"Commandeck was blocked"* offers **Open Anyway**. Click it and confirm with Touch ID or
   your password. That line only appears right after you tried to launch the app.
3. **Launch Commandeck again.** The same warning comes back, but this time with one extra
   button: **Open Anyway**. Click it. This is the last time you will see it.

> On macOS 15 and later, right-clicking the app → *Open* no longer works for unsigned apps.
> System Settings is the only way through.

If the button does not show up, the same thing from Terminal:

```bash
xattr -dr com.apple.quarantine /Applications/Commandeck.app
```

---

## Linux (AppImage)

One file, no installation. Download it, make it executable, and run it. The AppImage is
**self-contained** — everything it needs is bundled inside, so there is nothing else to
install on your system.

| File | When to use |
|------|-------------|
| `Commandeck-Pro-Linux-x86_64.AppImage` | **Pro — Intel/AMD.** 14-day trial included. |
| `Commandeck-Pro-Linux-ARM64.AppImage` | **Pro — ARM64** (Raspberry Pi 4+, ARM server, Apple Silicon VM). 14-day trial included. |
| `Commandeck-Linux-x86_64.AppImage` | **Free — Intel/AMD** (local commands only). |
| `Commandeck-Linux-ARM64.AppImage` | **Free — ARM64** (local commands only). |

Not sure which CPU you have? Run `uname -m` — `x86_64` for Intel/AMD, `aarch64` for ARM.

```bash
chmod +x Commandeck-*.AppImage
./Commandeck-*.AppImage
```

If your distro reports a missing Qt platform plugin on launch, install `libxcb-cursor0`:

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

## Updating

To update, download the latest installer from the [download page](download.md) and
install it over your current version — your buttons and settings are kept. On Windows, the Microsoft Store version updates automatically.
