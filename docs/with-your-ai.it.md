---
description: "Pulsanti preparati dalla tua IA: l'app di IA del computer invia ogni comando a Commandeck — su questo computer, su un altro PC o sul tuo telefono Android (in fase di test). Lo leggi e premi Esegui. Niente parte senza di te."
---

# Pulsanti preparati dalla tua IA

**La tua IA prepara il comando. Tu premi il pulsante.**

Chiedi già a un'IA come sistemare le cose sul tuo NAS o server di casa. Finora la sua risposta era l'inizio di una seccatura: copiare il comando, aprire un terminale, collegarsi, incollare e sperare. Con Commandeck, l'app di IA del tuo computer **invia il comando direttamente in Commandeck** — su questo computer, su un altro computer o sul tuo telefono Android *(attualmente in test chiuso)*. Lo leggi, clicchi o tocchi **Esegui** e vedi il risultato. Vale la pena tenerlo? Un altro clic e diventa un pulsante che ritroverai il mese prossimo.

- **Su questo computer:** funziona subito, senza nessuna cartella di sincronizzazione da configurare — i comandi aspettano in **📥 Comandi ricevuti** (con una striscia ambra in cima alla finestra).
- **Su un altro computer o sul tuo telefono Android *(in fase di test)*:** scegli una cartella sul tuo NAS in **Preferenze → Sincronizzazione**, e gli stessi comandi compaiono su ogni dispositivo in cui è installato Commandeck.

![Commandeck con un comando preparato dalla tua IA](assets/android-preview.png)

---

## Come funziona

1. **Chiedi** all'app di IA del computer, con parole tue: *«Con Commandeck, mandami un comando che mostri quanto spazio resta sul mio NAS.»*
2. **Prepara il comando** e lo lascia nella tua casella di Commandeck — in locale su questo computer, oppure in una cartella del tuo NAS se lo condividi con altri dispositivi — insieme a una frase semplice che spiega cosa fa.
3. **Commandeck lo mostra** in **📥 Comandi ricevuti** (sul tuo computer, su un altro PC o sul telefono Android): il nome, la spiegazione, un'etichetta che indica se **legge soltanto** o **cambia qualcosa**, un avviso esplicito se gira come **amministratore (`root`)** o con un altro account, il comando esatto (ripiegato — un clic per aprirlo) e la macchina su cui girerà. Un'operazione lunga può durare fino a 10 minuti se l'IA chiede più tempo, e uno script lungo arriva in passaggi numerati su una sola scheda, eseguiti in ordine con un clic e fermati al primo passaggio che fallisce.
4. **Decidi tu**: **Esegui**, **Tieni come pulsante** (salvato con conferma attiva — e se l'IA ha corretto un pulsante che avevi già tenuto, tenerlo aggiorna quel pulsante sul posto invece di creare un doppione) o **Elimina**.
5. **Bloccato?** Nella schermata del risultato, clicca o tocca **Invia il risultato all'IA** e chiedile di leggerlo. Può spiegare un errore e mandarti il passo successivo.

---

## Il controllo resta a te

- **Niente parte senza di te.** Ogni comando aspetta che tu l'abbia letto e premuto Esegui. L'IA non può concatenare comandi da sola, di notte, mentre sei via.
- **I tuoi pulsanti restano tuoi.** Per impostazione predefinita l'IA non può aggiungere, modificare né eliminare pulsanti, macchine o pacchetti — legge solo la tua configurazione e invia proposte in **📥 Comandi ricevuti**. *(Le modifiche dirette sono disattivate per default e attivabili in **Preferenze → IA**.)*
- **L'IA non raggiunge mai le tue macchine.** I comandi aspettano sul tuo computer o in una cartella del tuo NAS; solo Commandeck si collega alle tue macchine via SSH. Niente cloud, nessun nostro server in mezzo.
- **Scegli tu cosa vede.** Un risultato torna all'IA solo quando clicchi o tocchi *Invia il risultato all'IA*.

!!! warning "Non eseguire ciò che non capisci"
    Premere Esegui su un comando che non capisci è lo stesso rischio che lasciarlo eseguire all'IA. Prima di avviarlo, chiedi alla tua IA: *«Spiegami questo comando con parole semplici. Legge soltanto o cambia qualcosa?»* Se la risposta ti preoccupa, eliminalo.

---

## Cosa ti serve

- **Commandeck Pro sul computer** (Windows, macOS Apple Silicon o Linux) — la [prova gratuita di 14 giorni](pro.md) include tutto.
- **Un'app di IA installata su quel computer, capace di usare strumenti**, come Claude Desktop o Google Antigravity (Gemini) — entrambe si collegano con un clic in **Preferenze → IA**. Provato per ora con Claude Desktop e Claude Code; le altre app di IA che supportano gli strumenti «MCP» non sono ancora state provate — arriverà. Un'IA usata nel browser o come app del telefono non può farlo.
- **Opzionale — per ricevere i comandi anche su altri dispositivi:** un NAS o server di casa sempre acceso (per la cartella di sincronizzazione condivisa), più Commandeck sugli altri computer o sul tuo **telefono Android** — *attualmente in test chiuso: vedi [Android](android-beta.md) per partecipare*.

**Configurazione:** [La tua IA invia i comandi a Commandeck](how-to/ai-to-phone.md) — un clic sul computer, più la configurazione opzionale multi-dispositivo / telefono.

---

## Buone prime richieste

> Con Commandeck, mandami un comando che mostri quale disco è quasi pieno sul mio NAS.

> Jellyfin è lento stasera. Con Commandeck, mandami un comando che mostri cosa occupa il processore del mio NAS.

> Con Commandeck, mandami un comando che elenchi i container fermi.

**Vedi anche:** [Integrazione IA (MCP)](pro/mcp.md) elenca tutto ciò che la tua IA può fare in Commandeck, comprese le opzioni facoltative per modifiche dirette ed esecuzione in **Preferenze → IA**.
