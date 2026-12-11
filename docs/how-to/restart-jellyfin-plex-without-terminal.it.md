---
title: Riavviare Jellyfin o Plex su Linux o Docker (o in 1 clic)
description: "Riavvia Jellyfin o Plex su Ubuntu, Linux (systemctl) o Docker: i comandi esatti in cima, più come trasformarli in un pulsante con un clic e conferma."
---

# Riavviare Jellyfin o Plex su Linux o Docker (o in 1 clic)

Il tuo server multimediale ha smesso di rispondere a metà film oppure non rileva più i file nuovi, e il rimedio abituale è riavviare il servizio. Ecco i comandi esatti per **Ubuntu / Linux** e **Docker**, seguiti da come trasformarli in un pulsante con un clic per non doverli cercare di nuovo.

## I comandi di riavvio (Ubuntu / Linux e Docker)

Sulla maggior parte dei server domestici il comando di riavvio è uno di questi:

| Server | Comando |
|--------|---------|
| **Jellyfin (Ubuntu / Linux — `systemd`)** | `sudo systemctl restart jellyfin` |
| **Plex (Ubuntu / Linux — `systemd`)** | `sudo systemctl restart plexmediaserver` |
| **Jellyfin (Docker)** | `docker restart jellyfin` |
| **Plex (Docker)** | `docker restart plex` |

Se hai messo su il server con l'aiuto di un assistente IA, questo è il comando che ti ha dato. Stanco di cercarlo di nuovo in una vecchia chat tre mesi dopo? Commandeck (Windows, Mac e Linux) trasforma quel comando in un pulsante da premere una volta, con il risultato in una finestra.

![Griglia di Commandeck con i pulsanti rossi «Riavvia Jellyfin» e «Riavvia Plex» accanto a Scansione libreria, Log di Jellyfin e Spazio su disco](../assets/howto-restart-media.png)

!!! tip "Esiste già un insieme pronto per Jellyfin"
    Questa pagina crea un pulsante a mano, che è il modo giusto per imparare. Se usi Jellyfin
    e vuoi gli altri tredici — perché si blocca, che cosa riempie il disco, quale log
    leggere — installa il pacchetto:
    [Tenere in forma Jellyfin senza imparare Docker](../use-cases/jellyfin.md).

---

## Creare il pulsante

Clic destro sulla griglia → **Nuovo pulsante** (oppure premi `Ctrl+N`) e compila:

| Campo | Valore |
|-------|--------|
| Etichetta | `Riavvia Jellyfin` |
| Comando | `sudo systemctl restart jellyfin` |
| Modalità di esecuzione | `Silenzioso` |
| Chiedi conferma prima di eseguire | **Attivo** |
| Colore | `#e01b24` (rosso: segnala «questo riavvia qualcosa») |
| Suggerimento | `Riavvia il server multimediale Jellyfin` |

**Chiedi conferma prima di eseguire** è la rete di sicurezza: mostra un «sei sicuro?» così non riavvii mai il server per sbaglio mentre qualcuno sta guardando qualcosa.

Per un server che gira **su questo stesso computer** è tutto qui. Premi il pulsante, confermi, fatto.

---

## Eseguirlo su un'altra macchina (il tuo NAS o mini-PC)

Quasi tutti tengono Jellyfin o Plex su una macchina a parte — un NAS, un Raspberry Pi, un mini-PC — e non sul portatile di tutti i giorni. Commandeck può raggiungere quella macchina via SSH ed eseguire lì il pulsante, così riavvii il tuo server multimediale **dalla scrivania a cui sei davvero seduto**.

Aggiungi il server una volta (indirizzo e nome utente) e punti il pulsante su di lui. Da quel momento è lo stesso clic singolo.

!!! tip "Questa parte è Pro"
    Controllare un'altra macchina via SSH è una funzione di [Commandeck Pro](../pro.md): **29 $ una volta sola, tuo per sempre, con 14 giorni di prova gratuita e senza carta**. La versione gratuita esegue i pulsanti sul tuo computer. Vedi [Macchine SSH](../reference/ssh-machines.md) per configurarlo.

---

## Perché è meglio che aprire un terminale

- **Niente da ricordare.** Il comando esatto vive nel pulsante, non nella tua testa né in una vecchia chat con un'IA.
- **Nessun errore di battitura su un comando delicato.** Fai clic; non riscrivi `systemctl` alle undici di sera.
- **Una richiesta di conferma** evita i riavvii accidentali.
- **Privato per costruzione.** Commandeck non ha account, né cloud, né telemetria. Il comando va direttamente dal tuo computer al tuo server e da nessun'altra parte.

Una volta creato il pulsante, la prossima volta che Jellyfin fa i capricci risolvi con un clic: senza terminale e senza cercare nulla.

---

**Correlato:** stai preparando un server intero? La guida [Gestione di un server domestico](../use-cases/home-server.md) accompagna passo passo l'SSH e una griglia completa. Nuovo di Commandeck? Comincia dalla [Guida per principianti](../use-cases/beginner.md).
