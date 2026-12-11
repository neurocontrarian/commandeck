---
description: "Attiva SSH sul tuo Synology, Raspberry Pi, Proxmox o server di casa e collegalo a Commandeck in cinque minuti, senza aprire il terminale."
---

# Collegare il tuo NAS o server di casa per la prima volta

Per lanciare pulsanti sul tuo NAS, Raspberry Pi o server dal tuo PC Windows o Mac, Commandeck si collega via **SSH**. Non si installa nulla sul server: SSH è già presente, basta attivarlo una volta.

---

## Passo 1 — Attivare SSH sulla macchina

- **NAS Synology:** apri DSM → **Pannello di controllo → Terminale e SNMP** → spunta **Abilita servizio SSH** → **Applica**.
- **Raspberry Pi:** apri **Configurazione Raspberry Pi → Interfacce** → attiva **SSH**.
- **Proxmox / Unraid:** SSH è di solito già attivo.
- **Mini-PC Ubuntu / Debian:** se non risponde ancora, installa `openssh-server` una volta sola (`sudo apt install openssh-server`).

---

## Passo 2 — Trovare l'indirizzo IP

La macchina ha un indirizzo locale sulla tua rete di casa (di solito `192.168.…` o `10.0.…`).

- **In Commandeck:** **Menu ☰ → Gestisci macchine → Rileva** per trovare i dispositivi in automatico.
- **Oppure nel router / pannello del NAS:** su Synology è lo stesso indirizzo che usi nel browser per aprire DSM, senza `:5000`.

---

## Passo 3 — Aggiungere la macchina in Commandeck

1. Apri **Menu ☰ → Gestisci macchine → Aggiungi macchina**.
2. Compila **Nome**, **Host / IP**, **Utente SSH** e inizia con **Password** (salvata nel portachiavi del tuo sistema, mai in chiaro).
3. In **Test connessione**, fai clic su **Test**, poi **Salva**.

![Aggiunta di un server domestico in Commandeck](../assets/machine-dialog.png)

---

## Passo 4 — Installare un pacchetto gratuito e provare un pulsante

Apri **Menu ☰ → Pacchetti di pulsanti**, installa **Home Server Starter** (o Jellyfin, Plex, Immich, Home Assistant) e scegli la tua macchina. Fai clic su **Test Internet**: il tuo telecomando è pronto.

Per passare alle chiavi SSH in seguito, vedi [SSH e multi-macchina](../pro/ssh.md).
