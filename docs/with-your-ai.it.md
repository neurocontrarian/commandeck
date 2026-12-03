---
description: "Pulsanti preparati dalla tua IA: l'app di IA del computer invia ogni comando al tuo telefono, lo leggi e tocchi Esegui. Niente parte senza di te, e l'IA non raggiunge mai le tue macchine."
---

# Pulsanti preparati dalla tua IA

**La tua IA prepara il comando. Tu premi il pulsante.**

Chiedi già a un'IA come sistemare le cose sul tuo NAS o server di casa. Finora la sua risposta era l'inizio di una seccatura: copiare il comando, aprire un terminale, collegarsi, incollare e sperare. Con Commandeck, l'app di IA del tuo computer **invia il comando direttamente al tuo telefono**. Lo leggi, tocchi **Esegui** e vedi il risultato. Vale la pena tenerlo? Un tocco in più e diventa un pulsante che ritroverai il mese prossimo.

Dà il meglio quando la macchina è altrove: il NAS in cantina, il PC multimediale sotto la TV, il Raspberry Pi in garage. Il telefono diventa il telecomando, e l'IA prepara cosa metterci.

!!! tip "Non hai un telefono Android? Controllali sul computer"
    Dalla versione 2.5.4 gli stessi comandi aspettano anche in Commandeck **sul tuo computer**: compare una striscia ambra in cima alla finestra (*1 comando ricevuto — da verificare*), oppure apri **menu ☰ → Comandi ricevuti**. Leggi il comando e cosa dice l'IA che fa, scegli la macchina, poi **Esegui**, **Tieni come pulsante** o **Elimina**; dopo l'esecuzione, **Invia il risultato all'IA** se vuoi che veda l'output. Niente da configurare: senza cartella di sincronizzazione, aspettano su questo computer (versione 2.5.6 o successiva). Per impostazione predefinita la tua IA non può aggiungere né modificare pulsanti da sola: sei tu a tenere quelli che vuoi; per permetterglielo, spunta **Consenti all'IA di modificare direttamente pulsanti, macchine e pacchetti** in **Preferenze → IA**. Vedi [Integrazione IA (MCP)](pro/mcp.md).

![Commandeck su Android con un comando preparato dalla tua IA](assets/android-preview.png)

---

## Come funziona

1. **Chiedi** all'app di IA del computer, con parole tue: *«Con Commandeck, manda sul mio telefono un comando che mostri quanto spazio resta sul mio NAS.»*
2. **Prepara il comando** e lo lascia in una cartella del tuo NAS, con una frase che spiega cosa fa.
3. **Il telefono lo mostra** in *Comandi ricevuti*: il nome, la spiegazione, se **legge soltanto** o **cambia qualcosa**, il comando esatto e la macchina su cui girerà.
4. **Decidi tu**: **Esegui**, **Tieni come pulsante** o **Elimina**.
5. **Bloccato?** Nella schermata del risultato, tocca **Invia il risultato all'IA** e chiedile di leggerlo. Può spiegare un errore e mandarti il passo successivo.

---

## Il controllo resta a te

- **Niente parte senza di te.** Ogni comando aspetta che tu l'abbia letto e toccato Esegui. L'IA non può concatenare comandi da sola, di notte, mentre sei via.
- **L'IA non raggiunge mai le tue macchine.** Scrive in una cartella del tuo NAS; solo il telefono si collega alle tue macchine. Niente cloud, nessun nostro server in mezzo.
- **Scegli tu cosa vede.** Un risultato torna all'IA solo se tocchi *Invia il risultato all'IA*.

!!! warning "Non eseguire ciò che non capisci"
    Toccare Esegui su un comando che non capisci è lo stesso rischio che lasciarlo eseguire all'IA. Prima di toccare, chiedi alla tua IA: *«Spiegami questo comando con parole semplici. Legge soltanto o cambia qualcosa?»* Se la risposta ti preoccupa, eliminalo.

---

## Cosa ti serve

- **Commandeck Pro sul computer** (Windows, Mac o Linux) — la [prova gratuita di 14 giorni](pro.md) include tutto.
- **Commandeck sul telefono Android** — in fase di test: vedi [Android](android-beta.md) per partecipare.
- **Un'app di IA installata su quel computer, capace di usare strumenti**, come Claude Desktop (si collega con un clic). Provato per ora con Claude Desktop e Claude Code; le altre app di IA che supportano gli strumenti «MCP» non sono ancora state provate — arriverà. Un'IA usata nel browser o come app del telefono non può farlo.
- **Un NAS o server di casa sempre acceso**, aggiunto come macchina in Commandeck.

**Configurazione:** [La tua IA invia i comandi al telefono](how-to/ai-to-phone.md) — tre passi, una decina di minuti.

---

## Buone prime richieste

> Con Commandeck, manda sul mio telefono un comando che mostri quale disco è quasi pieno.

> Jellyfin è lento stasera. Con Commandeck, mandami un comando che mostri cosa occupa il processore del mio NAS.

> Con Commandeck, mandami un comando che elenchi i container fermi.

**Vedi anche:** [Integrazione IA (MCP)](pro/mcp.md) elenca tutto ciò che la tua IA può fare in Commandeck, compreso creare pulsanti direttamente sul computer.
