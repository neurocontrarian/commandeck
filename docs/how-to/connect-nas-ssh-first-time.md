---
description: "Turn on SSH on your Synology, Raspberry Pi, Proxmox or Linux home server and connect it to Commandeck in five minutes — no terminal required."
---

# Connect Your NAS or Home Server for the First Time

To run buttons on your NAS, Raspberry Pi or home server from your Windows or Mac computer, Commandeck connects over **SSH**. Nothing gets installed on your server — SSH is already built in, you just turn it on once.

---

## Step 1 — Turn on SSH on your machine

Pick your setup:

- **Synology NAS:** open DSM → **Control Panel → Terminal & SNMP** → tick **Enable SSH service** → **Apply**.
- **Raspberry Pi:** open **Raspberry Pi Configuration → Interfaces** → turn on **SSH** (or tick *Enable SSH* in Raspberry Pi Imager).
- **Proxmox / Unraid:** SSH is usually already on by default.
- **Ubuntu / Debian mini-PC:** if it isn't on yet, install `openssh-server` once (`sudo apt install openssh-server`).

---

## Step 2 — Find its IP address

Your machine has a local address on your home network, usually starting with `192.168.…` or `10.0.…`.

- **In Commandeck:** open **Menu ☰ → Manage Machines → Detect** to spot machines on your Wi-Fi/LAN automatically.
- **Or in your router / NAS dashboard:** check the list of connected devices (for a Synology, it's the same address you type in your browser to open DSM, without `:5000`).

---

## Step 3 — Add the machine in Commandeck

1. Open **Menu ☰ → Manage Machines → Add Machine**.
2. Fill in:
   - **Name:** anything clear (e.g. `Home NAS`, `Media Box`)
   - **Host / IP:** the address from Step 2 (e.g. `192.168.1.50`)
   - **SSH User:** the login name of your NAS or server
   - **Authentication:** start with **Password** (your password is saved in your computer's own vault — Windows Credential Manager, macOS Keychain or Linux keyring — never in a plain file).
3. Under **Test Connection**, click **Test**, then **Save**.

![Adding a home server in Commandeck](../assets/machine-dialog.png)

---

## Step 4 — Install a free pack and try one button

Open **Menu ☰ → Button Packs**, install **Home Server Starter** (or Jellyfin, Plex, Immich, Home Assistant), and pick your new machine when prompted. Click **Internet check** — your remote is live.

**Need to switch from password to an SSH key later?** Commandeck can create and copy the key for you in one click — see [SSH & Multi-machine](../pro/ssh.md).
