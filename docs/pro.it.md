---
description: "Commandeck Pro raggiunge i tuoi server via SSH, esegue un pulsante su più macchine insieme e aggiunge temi e backup. 29 $ una volta, per sempre. Prova di 14 giorni."
---

# Commandeck Pro

Commandeck esiste in due edizioni: **Gratis** (solo esecuzione locale) e **Pro** (tutte le funzioni, con SSH e integrazione IA).

## Gratis a confronto con Pro { #free-vs-pro }

| | Gratis | Pro |
|--|--------|-----|
| Esecuzione locale dei comandi | Illimitata | Illimitata |
| Pulsanti personalizzati | Illimitati | Illimitati |
| Pulsanti predefiniti | Visibili, eseguibili, modificabili, eliminabili | Uguale |
| Variabili di comando (`{{…}}`) e valori salvati | ✓ | ✓ |
| Macchine SSH | — | Illimitate |
| Pulsanti multi-macchina | — | ✓ |
| Selezione multipla e azioni di gruppo | — | ✓ |
| Temi dei pulsanti (Bold, Phone, Neon, Retro…) | — | ✓ |
| Tema CSS su misura | — | ✓ |
| «Esegui come» salvati | — | ✓ |
| Backup e ripristino della configurazione | — | ✓ |
| Server MCP (integrazione IA) | — | ✓ |
| Sincronizzazione tra dispositivi — i comandi della tua IA sul telefono o su un altro PC (📥 Comandi ricevuti), collegamento di telefono (codice QR) o altro computer (codice), scambio selettivo di pulsanti | — | ✓ |
| Esecuzione dei pulsanti da parte dell'IA | — | ✓ |

!!! note
    Gratis e Pro sono **download distinti**, non lo stesso programma sbloccato da una licenza. La versione gratuita non contiene funzioni Pro.

!!! note "E su Android?"
    L'app Android si acquista a parte, su Google Play. Via SSH fa tutto quello della colonna Pro
    tranne la selezione multipla, il CSS personalizzato e l'integrazione IA (MCP), e non esegue
    mai comandi sul telefono stesso. Confronto completo:
    [Che cosa fa di diverso l'app Android?](faq.md#android-vs-computer)

## Prezzo

**29 $, acquisto unico. Si compra una volta ed è tuo per sempre.** Nessun abbonamento e nessun rinnovo: la versione che compri continua a funzionare a vita, con la nostra [politica di rimborso di 14 giorni](legal/refund.md). Una futura versione maggiore (Commandeck 3) sarebbe un acquisto a parte; tutto ciò che hai comprato resta tuo.

[Acquista una licenza →](https://neurocontrarian.lemonsqueezy.com/checkout/buy/9c16845a-8ab6-4a36-b8da-9874d9d64f33){ .md-button .md-button--primary }

## Prova gratuita di 14 giorni { #14-day-free-trial }

La versione Pro include una **prova di 14 giorni** che parte da sola al primo avvio. Nessuna chiave, nessun pagamento e nessuna email da lasciare: tutte le funzioni Pro sono subito disponibili.

Per tutta la prova, una barra nella finestra conta i giorni che mancano. Dopo il quattordicesimo giorno le funzioni Pro diventano di sola lettura (in grigio): i tuoi pulsanti, le tue macchine e le tue impostazioni **non vengono mai cancellati**.

Per continuare a usare Pro, attiva una licenza da **Preferenze → Licenza**.

## Attivare la licenza

1. Apri le **Preferenze** (`Ctrl+,`)
2. Scendi fino alla sezione **Licenza**
3. Scrivi l'indirizzo email usato per l'acquisto
4. Incolla la tua chiave di licenza
5. Premi **Attiva Pro**

La connessione a internet serve solo per l'attivazione iniziale. Dopo, Commandeck funziona benissimo offline: l'uso quotidiano non ha bisogno di rete. Quando capita di essere online, ricontrolla la licenza ogni tanto in secondo piano; quando sei offline, resta semplicemente attiva.

## Disattivare

Per togliere la licenza da un dispositivo: **Preferenze → Licenza → Disattiva la licenza**.

Così liberi un posto di attivazione e puoi usare la stessa chiave su un altro dispositivo. La tua licenza Pro consente fino a **3 attivazioni contemporanee su computer** (Linux, macOS, Windows) che usi personalmente; vedi [Licenza e dispositivi](pro/license-devices.md) per i dettagli.

!!! note "Android è un prodotto a parte"
    La licenza desktop copre **solo il desktop** (Linux, macOS, Windows). L'app Android è un prodotto separato, disponibile su Google Play con la propria fatturazione, e non è coperta dalla chiave desktop.

I limiti della versione gratuita valgono subito dopo la disattivazione. I tuoi pulsanti non vengono cancellati; le funzioni Pro tornano appena riattivi.

## «Esegui come» salvati *(Pro)*

Salva condizioni di esecuzione riutilizzabili (un utente di destinazione e una cartella di lavoro) con un solo nome.

Assegna un profilo a qualsiasi pulsante: quando parte, il comando viene eseguito con l'utente indicato nella cartella indicata, con la password di amministratore fornita dalla scheda della macchina, scritta una volta per macchina (senza che nessun terminale la chieda).

I profili valgono sia per l'esecuzione locale sia per quella remota (SSH), inclusa la modalità **Apri nel terminale**.

Gestiscili dal menu → **«Esegui come» salvati**.

---

## Backup e ripristino *(Pro)*

Esporta e importa tutta la tua configurazione dalle **Preferenze**:

- **Backup dei pulsanti**: esporta i tuoi pulsanti in un file `.cdbackup` (solo i pulsanti)
- **Backup delle macchine**: esporta le definizioni delle macchine SSH in un file `.cdmachines` (le chiavi private SSH non sono mai incluse)
- **Backup delle variabili**: esporta i valori di comando salvati in un file `.cdvariables`

Il ripristino sta nella stessa sezione delle Preferenze. Importando i pulsanti, questi si fondono con quelli predefiniti già presenti: i predefiniti aggiunti di recente non vanno mai persi.

---

## Integrazione con l'IA *(Pro)*

Il server MCP permette ad assistenti IA come Claude, Cursor o Open WebUI di leggere la tua configurazione e inviarti comandi da verificare in **📥 Comandi ricevuti** — sul computer, su un altro PC o sul telefono Android *(in fase di test)* — con opzioni facoltative per modificare o eseguire pulsanti direttamente. Vedi [Pulsanti preparati dalla tua IA](with-your-ai.md) e [Integrazione IA (MCP)](pro/mcp.md).
