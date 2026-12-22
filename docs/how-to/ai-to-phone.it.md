---
description: "La tua IA scrive il comando, Commandeck ti permette di controllarlo ed eseguirlo — sul computer, su un altro PC o sul telefono Android (in fase di test). Niente da copiare, niente parte da solo."
---

# La tua IA invia i comandi a Commandeck

Chiedi alla tua IA come sistemare qualcosa sul NAS o sul server. Ti risponde con un comando. E comincia la fatica: copiarlo, aprire un terminale, collegarsi, incollare, sperare che non si sia tagliato niente. E il mese dopo, quando ti serve di nuovo, è sepolto in una vecchia conversazione.

Con Commandeck, la tua IA **invia il comando direttamente in Commandeck** — subito su questo computer, e in opzione su qualsiasi altro computer o sul tuo telefono Android *(attualmente in test chiuso)* su cui è installato Commandeck. Lo leggi, clicchi o tocchi **Esegui** e vedi il risultato. Se vale la pena tenerlo, un altro clic lo trasforma in un pulsante.

- **Niente parte da solo.** Ogni comando aspetta che tu l'abbia letto e premuto Esegui.
- **I tuoi pulsanti restano tuoi.** Per impostazione predefinita l'IA non può aggiungere, modificare né eliminare i tuoi pulsanti — invia solo proposte da verificare.
- **Niente passa da internet né dai nostri server.** I comandi aspettano in locale su questo computer, oppure in una cartella sul tuo NAS quando sono condivisi tra più dispositivi.
- **L'IA vede un risultato solo se glielo invii tu.** Dopo un'esecuzione, decidi tu se cliccare o toccare *Invia il risultato all'IA*.

È ciò che chiamiamo **[Pulsanti preparati dalla tua IA](../with-your-ai.md)**. Una regola: se non capisci un comando, chiedi alla tua IA di spiegartelo — *legge soltanto o cambia qualcosa?* — prima di premere Esegui.

![Commandeck con un comando in attesa di verifica](../assets/android-preview.png)

---

## Cosa serve

1. **Commandeck Pro sul computer** — Windows, macOS Apple Silicon o Linux. La [prova gratuita di 14 giorni](../pro.md) include tutto.
2. **Un'app di IA installata sullo stesso computer, capace di usare strumenti.** Claude Desktop e Google Antigravity (Gemini) si collegano con un clic (sotto). Per ora è stato provato con Claude Desktop e Claude Code. Le altre app che supportano gli strumenti «MCP», come Cursor, dovrebbero funzionare ma non sono ancora state provate — arriverà. La loro configurazione è nella pagina [Integrazione IA](../pro/mcp.md).
3. **Opzionale — per ricevere i comandi anche su altri dispositivi:**
   - **Un NAS o server di casa sempre acceso**, già aggiunto come macchina in Commandeck (usato come cartella di sincronizzazione condivisa).
   - **Commandeck su un altro computer** (Windows, macOS Apple Silicon o Linux) e/o **Commandeck sul telefono Android** — *attualmente in test chiuso: vedi [Android](../android-beta.md)*.

!!! warning "Un'IA nel browser non può farlo"
    ChatGPT, Gemini o Claude usati **in un browser o come app del telefono** non possono raggiungere Commandeck: girano sul computer di qualcun altro, non sul tuo. Serve un'app di IA installata sul tuo computer.

---

## Passo 1 — Collegare la tua app di IA

- **Claude Desktop:** aprilo almeno una volta prima (crea il suo file delle impostazioni al primo avvio). In Commandeck: **menu ☰ → Preferenze → scheda IA** → **Collega a Claude Desktop**, poi **chiudi completamente Claude Desktop** (su Windows: clic destro sulla sua icona vicino all'orologio → Esci) e riaprilo.
- **Google Antigravity (Gemini):** in Commandeck: **menu ☰ → Preferenze → scheda IA** → **Collega ad Antigravity (Gemini)**, poi riavvia Antigravity (oppure riavvia Commandeck nell'elenco dei server MCP).

In entrambi i casi gli altri strumenti restano come sono: Commandeck aggiunge solo una voce chiamata *commandeck* al file delle impostazioni dell'app, e tiene accanto una copia del file precedente (`.bak`).

Usi un'altra app di IA? Segui la pagina [Integrazione IA](../pro/mcp.md).

!!! tip "Usi Commandeck solo su questo computer? Hai già finito"
    Senza una cartella di sincronizzazione configurata, i comandi aspettano in locale su questo computer e compaiono subito in **📥 Comandi ricevuti** (pulsante nella barra in alto, **menu ☰ → Comandi ricevuti**, o la striscia ambra). Vai subito a **Come si usa** qui sotto — i passi 2 e 3 servono solo se vuoi ricevere i comandi anche su altri dispositivi.

---

## Passo 2 *(opzionale)* — Condividere con altri computer o un telefono

Per ricevere gli stessi comandi preparati dalla tua IA su un altro computer (Windows, Mac, Linux) o sul telefono Android, scegli una cartella di sincronizzazione condivisa sul tuo NAS:

Sul computer: **menu ☰ → Preferenze → scheda Sincronizzazione** → **Macchina che contiene la cartella**: scegli il tuo NAS, poi fai clic su **Test**.

Quella cartella sul NAS è il punto d'incontro: la tua IA ci lascia i comandi, e ogni installazione di Commandeck collegata a quella stessa cartella li ritira (sulla rete di casa, o tramite la tua VPN quando sei fuori).

- **Su un altro computer:** copia la configurazione in un colpo solo con **Altro computer (codice)…** sul primo computer e **Inserisci il codice mostrato sull'altro computer…** sul secondo (in **Preferenze → Sincronizzazione**), oppure aggiungi lo stesso NAS a mano e sceglilo in **Preferenze → Sincronizzazione**.
- **Su un telefono Android *(in fase di test)*:** continua con il passo 3 qui sotto.

---

## Passo 3 *(opzionale — Android, in fase di test)* — Collegare il telefono (un codice QR)

1. Sul computer: **menu ☰ → Preferenze → scheda Sincronizzazione** → **Telefono (codice QR)…** Compare un codice QR.
2. Sul telefono (stesso Wi-Fi): **⚙ Impostazioni → Sincronizzazione → Scansiona il codice**.
3. Controlla cosa arriva — le tue macchine, i tuoi pulsanti, la cartella di sincronizzazione — e tocca **Continua**.
4. Apri ogni nuova macchina sul telefono per aggiungere la sua password o chiave SSH: non viaggiano mai in un codice.

Il telefono indica allora **Collegato a** il tuo NAS, e un pulsante **↻** compare sopra i tuoi pulsanti.

!!! tip "Windows chiede qualcosa sulla rete?"
    La prima volta, Windows può chiedere se Commandeck può usare la rete. Consentilo sulle **reti private**, altrimenti il telefono non raggiunge il codice.

---

## Come si usa

**Chiedi alla tua IA**, con parole tue:

> Con Commandeck, mandami un comando che mostri quanto spazio resta sul mio NAS.

**Apri Comandi ricevuti:**

- **Sul computer:** clicca il pulsante **📥** in alto a destra, la striscia ambra **1 comando ricevuto — da verificare**, oppure **menu ☰ → Comandi ricevuti**.
- **Sul telefono Android *(in fase di test)*:** tocca **↻** o la striscia ambra **1 comando ricevuto — da verificare**.

Ogni comando mostra il nome, la spiegazione dell'IA, un'etichetta che dice se **legge soltanto** o **cambia qualcosa**, un avviso esplicito se gira come **amministratore (`root`)** o con un altro account, un'etichetta **⏱ Può durare fino a N min** quando l'IA ha chiesto più tempo (fino a 10 min), il comando esatto (ripiegato sotto **▸ Il comando · N righe** — tocca o fai clic per aprirlo, perché alcuni script sono lunghi) e la macchina su cui verrà eseguito. Il più recente è in alto.

Per ognuno, scegli:

| Pulsante | Cosa fa |
|----------|---------|
| **Esegui** | Lo esegue subito e mostra il risultato. Il comando resta nell'elenco. |
| **Tieni come pulsante** | Lo aggiunge ai tuoi pulsanti per la prossima volta (con conferma attiva). Se l'IA ha corretto un pulsante che avevi già tenuto, la scheda avvisa *Tenerlo sostituisce il tuo pulsante «X» (stesso posto, sempre su ...).* e lo aggiorna sul posto invece di creare un doppione. *(Su un altro dispositivo — il telefono o un altro computer — funziona solo per i pulsanti copiati tramite Sincronizzazione; altrimenti la scheda annuncia un nuovo pulsante.)* |
| **Elimina** | Lo toglie. |

**Gli script lunghi arrivano a passaggi.** Un comando è limitato a 8000 caratteri (alcuni server SSH rifiutano di più). Quando la tua IA ha bisogno di più, invia lo script in passaggi numerati che compaiono su **una sola scheda**: ogni passaggio con la sua spiegazione, e un solo pulsante **Esegui tutti i N passaggi** che li esegue in ordine e **si ferma al primo passaggio che fallisce**. Finché manca un passaggio, la scheda lo indica e non si può avviare. *(Desktop 2.5.8 o successivo; Android 1.0.45 o successivo.)*

**Nella schermata del risultato:**

- **Invia il risultato all'IA** rimanda alla tua IA quello che vedi. Poi chiedile: *«Leggi il risultato che ti ho appena inviato.»* Può spiegare un errore o proporre il passo successivo — e inviare anche quello a Commandeck.
- Lo stesso **Invia il risultato all'IA** compare anche sul risultato dei tuoi pulsanti, non solo sui comandi inviati dall'IA. Chiedile: *«Leggi il risultato del mio pulsante Disco.»*
- Se un comando raggiunge il limite di tempo, in alto compare **⏱ Interrotto dopo N s: è stato raggiunto il limite di tempo. Quello che ha mostrato fino ad allora è qui sotto.** — mantieni l'output parziale e puoi inviarlo alla tua IA.
- Su Android, **A− / A+** regola la dimensione del testo, **Mantieni le colonne / Manda a capo** alterna le tabelle larghe tra scorrimento orizzontale e a capo automatico.
- **Esegui di nuovo** riesegue lo stesso comando una volta in più sulla stessa macchina e mostra il nuovo risultato nella stessa finestra (telefono e computer).

!!! tip "Condividi i pulsanti tenuti con gli altri tuoi dispositivi"
    Ogni volta che tieni o migliori pulsanti su un dispositivo, apri **Preferenze → Sincronizzazione** (o **⚙ Impostazioni → Sincronizzazione** su Android) e usa **Invia pulsanti…** per lasciare un'intera categoria o una selezione di pulsanti nella cartella condivisa, poi usa **Ricevi pulsanti** sull'altro dispositivo (li vedi prima di importarli).

---

## Se perdi il telefono

Il codice QR ha dato al telefono una chiave della cartella di sincronizzazione sul NAS. Trattala come la password di quell'account: se il telefono viene perso o venduto, togligli l'accesso.

Sul computer: **menu ☰ → Preferenze → Sincronizzazione → Mostra dispositivi collegati**, poi togli quello che non usi più.

---

**Vedi anche:** [Integrazione IA (MCP)](../pro/mcp.md) elenca tutto ciò che la tua IA può fare in Commandeck. [SSH e multi-macchina](../pro/ssh.md) spiega come aggiungere il NAS come macchina.
