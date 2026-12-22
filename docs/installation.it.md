---
description: "Installa Commandeck su Windows, macOS o Linux passo dopo passo, inclusa la versione Microsoft Store e gli avvisi del primo avvio."
---

# Installazione

Commandeck funziona su **Windows, macOS e Linux**. La
**[pagina di download](download.md)** ha sempre la versione più recente per tutte e tre:
conviene salvarla tra i preferiti.

Tutte le versioni **Pro** includono una **prova gratuita di 14 giorni**: senza account e
senza carta. La prova parte da sola al primo avvio. Se vuoi gestire un NAS, un Raspberry Pi o un server via SSH, scegli **Pro**.

---

## Windows (10 / 11, 64 bit)

**La via più semplice (nessun avviso di sicurezza):** installa Commandeck Pro dal **[Microsoft Store](https://apps.microsoft.com/detail/9N2855D45P0Z)** — Windows lo installa e lo aggiorna in automatico, senza avviso SmartScreen.

Oppure scarica l'installer diretto:

| File | Quando usarlo |
|------|---------------|
| `Commandeck-Pro-Windows-x64.exe` | Installer **Pro** (SSH, multi-macchina, temi, backup). Prova di 14 giorni inclusa. |
| `Commandeck-Windows-x64.exe` | **Gratis** — solo comandi su questo PC (collegamento nel menu Start e disinstallazione). |

Avvia l'installer. Il file `.exe` diretto **non è ancora firmato digitalmente**, quindi SmartScreen potrebbe
avvisarti: clicca **Ulteriori informazioni → Esegui comunque**.

---

## macOS (Apple Silicon)

| File | Quando usarlo |
|------|---------------|
| `Commandeck-Pro-macOS-AppleSilicon.dmg` | **Pro.** Prova di 14 giorni inclusa. |
| `Commandeck-macOS-AppleSilicon.dmg` | **Gratis** (solo comandi locali). |

Apri il `.dmg` e trascina **Commandeck** sulla cartella **Applicazioni**: rilascia quando la
cartella si evidenzia. Poi **espelli il disco** comparso sulla Scrivania: un'app avviata dal
`.dmg` stesso non funzionerà.

> **I Mac con Intel non sono ancora supportati**: la versione è per Apple Silicon (M1 o
> successivi).

L'app **non è ancora firmata digitalmente**, quindi al primo avvio macOS mostra *«Apple non ha
potuto verificare che Commandeck non contenga malware»*. Servono tre passaggi:

1. Fai clic su **OK**, mai *Sposta nel Cestino*.
2. Apri **Impostazioni di Sistema → Privacy e sicurezza** e scorri fino alla sezione
   *Sicurezza*: una riga *«Commandeck» è stato bloccato* propone **Apri comunque**. Fai clic e
   conferma con Touch ID o la tua password. Quella riga compare solo subito dopo un tentativo
   di avvio.
3. **Riavvia Commandeck.** Lo stesso avviso ricompare, ma stavolta con un pulsante in più:
   **Apri comunque**. Fai clic. È l'ultima volta che lo vedrai.

> Da macOS 15 in poi, il clic destro sull'app → *Apri* non funziona più per un'app non firmata.
> Le Impostazioni di Sistema sono l'unica strada.

Se il pulsante non compare, la stessa cosa dal Terminale:

```bash
xattr -dr com.apple.quarantine /Applications/Commandeck.app
```

---

## Linux (AppImage)

Un solo file, nessuna installazione. Scaricalo, rendilo eseguibile e avvialo. L'AppImage è
**autonomo**: contiene già tutto ciò che serve, quindi non c'è altro da installare sul sistema.

| File | Quando usarlo |
|------|---------------|
| `Commandeck-Pro-Linux-x86_64.AppImage` | **Pro — Intel/AMD.** Prova di 14 giorni inclusa. |
| `Commandeck-Pro-Linux-ARM64.AppImage` | **Pro — ARM64** (Raspberry Pi 4+, server ARM, VM Apple Silicon). Prova di 14 giorni inclusa. |
| `Commandeck-Linux-x86_64.AppImage` | **Gratis — Intel/AMD** (solo locale). |
| `Commandeck-Linux-ARM64.AppImage` | **Gratis — ARM64** (solo locale). |

Non sai che processore hai? Esegui `uname -m`: `x86_64` è Intel/AMD, `aarch64` è ARM.

```bash
chmod +x Commandeck-*.AppImage
./Commandeck-*.AppImage
```

Se all'avvio la tua distribuzione segnala che manca il plugin di piattaforma Qt, installa
`libxcb-cursor0`:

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

## Aggiornare

Per aggiornare, scarica l'installer più recente dalla
[pagina di download](download.md) e
installalo sopra la versione attuale: i tuoi pulsanti e le tue impostazioni restano. Su Windows, la versione Microsoft Store si aggiorna da sola.
