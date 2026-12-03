---
description: "La tua IA scrive il comando, il tuo telefono lo esegue. Commandeck porta sul telefono ogni comando proposto dalla tua IA: lo leggi e tocchi Esegui. Niente da copiare, niente parte da solo."
---

# La tua IA invia i comandi al tuo telefono

Chiedi alla tua IA come sistemare qualcosa sul NAS. Ti risponde con un comando. E comincia la fatica: copiarlo, aprire un terminale, collegarsi al server, incollare, sperare che non si sia tagliato niente. E il mese dopo, quando ti serve di nuovo, è sepolto in una vecchia conversazione.

Con Commandeck, l'IA **invia il comando direttamente al tuo telefono**. Lo leggi, tocchi **Esegui** e vedi il risultato. Se vale la pena tenerlo, un tocco lo trasforma in un pulsante.

- **Niente parte da solo.** Ogni comando aspetta che tu l'abbia letto e abbia toccato Esegui.
- **Niente passa da internet né dai nostri server.** I comandi viaggiano attraverso una cartella sul tuo NAS o server.
- **L'IA vede un risultato solo se glielo invii tu.** Dopo un'esecuzione, decidi tu se toccare *Invia il risultato all'IA*.


È ciò che chiamiamo **[Pulsanti preparati dalla tua IA](../with-your-ai.md)**. Una regola: se non capisci un comando, chiedi alla tua IA di spiegartelo — *legge soltanto o cambia qualcosa?* — prima di toccare Esegui.

!!! tip "Non hai un telefono Android? Controllali sul computer"
    Dalla versione 2.5.4 gli stessi comandi aspettano anche in Commandeck **sul tuo computer**: compare una striscia ambra in cima alla finestra (*1 comando ricevuto — da verificare*), oppure apri **menu ☰ → Comandi ricevuti**. Leggi il comando e cosa dice l'IA che fa, scegli la macchina, poi **Esegui**, **Tieni come pulsante** o **Elimina**; dopo l'esecuzione, **Invia il risultato all'IA** se vuoi che veda l'output. Niente da configurare: senza cartella di sincronizzazione, aspettano su questo computer (versione 2.5.6 o successiva). Per impostazione predefinita la tua IA non può aggiungere né modificare pulsanti da sola: sei tu a tenere quelli che vuoi; per permetterglielo, spunta **Consenti all'IA di modificare direttamente pulsanti, macchine e pacchetti** in **Preferenze → IA**. Vedi [Integrazione IA (MCP)](../pro/mcp.md).

![Commandeck su Android con un comando in attesa di verifica](../assets/android-preview.png)

---

## Cosa serve

1. **Commandeck Pro sul computer** — Windows, Mac o Linux. La [prova gratuita di 14 giorni](../pro.md) include tutto.
2. **Commandeck sul telefono Android** — vedi [Android](../android-beta.md).
3. **Un'app di IA installata sullo stesso computer, capace di usare strumenti.** Claude Desktop si collega con un clic (sotto). Per ora è stato provato con Claude Desktop e Claude Code. Le altre app che supportano gli strumenti «MCP», come Cursor, dovrebbero funzionare ma non sono ancora state provate — arriverà. La loro configurazione è nella pagina [Integrazione IA](../pro/mcp.md).
4. **Un NAS o un server di casa sempre acceso**, già aggiunto come macchina in Commandeck. È lì che i comandi aspettano il telefono.

!!! warning "Un'IA nel browser non può farlo"
    ChatGPT, Gemini o Claude usati **in un browser o come app del telefono** non possono raggiungere Commandeck: girano sul computer di qualcun altro, non sul tuo. Serve un'app di IA installata sul tuo computer.

Il telefono e il NAS devono essere sulla stessa rete — il Wi-Fi di casa, o la tua VPN quando sei fuori.

---

## Passo 1 — Scegliere dove aspettano i comandi

Sul computer: **menu ☰ → Preferenze → scheda Sincronizzazione** → **Macchina**: scegli il tuo NAS. Lascia **Cartella** com'è.

Quella cartella sul NAS è il punto d'incontro: l'IA ci lascia i comandi, il telefono li ritira.

## Passo 2 — Collegare Claude Desktop

Apri Claude Desktop almeno una volta prima (crea il suo file delle impostazioni al primo avvio). Poi, sul computer: **menu ☰ → Preferenze → scheda IA** → **Collega a Claude Desktop**.

Poi **chiudi completamente Claude Desktop** (su Windows: clic destro sulla sua icona vicino all'orologio → Esci) e riaprilo. Commandeck ora compare tra i suoi strumenti. Gli altri strumenti di Claude Desktop restano come sono: Commandeck aggiunge solo una voce chiamata *commandeck* al file delle impostazioni di Claude Desktop, e tiene accanto una copia del file precedente (`.bak`).

Usi un'altra app di IA? Segui la pagina [Integrazione IA](../pro/mcp.md), poi torna al passo 3.

## Passo 3 — Collegare il telefono (un codice QR)

1. Sul computer: **menu ☰ → Preferenze → scheda Backup** → **Invia al mio telefono…** Compare un codice QR.
2. Sul telefono (stesso Wi-Fi): **⚙ Impostazioni → Sincronizzazione → Scansiona il codice**.
3. Controlla cosa arriva — le tue macchine, i tuoi pulsanti, la cartella di sincronizzazione — e tocca **Continua**.
4. Apri ogni nuova macchina sul telefono per aggiungere la sua password o chiave SSH: non viaggiano mai in un codice.

Il telefono indica allora **Collegato a** il tuo NAS, e un pulsante **↻** compare sopra i tuoi pulsanti.

!!! tip "Windows chiede qualcosa sulla rete?"
    La prima volta, Windows può chiedere se Commandeck può usare la rete. Consentilo sulle **reti private**, altrimenti il telefono non raggiunge il codice.

---

## Come si usa

**Chiedi alla tua IA**, con parole tue:

> Con Commandeck, invia al mio telefono un comando che mostri quanto spazio resta sul mio NAS.

**Sul telefono**, tocca **↻** (o la striscia arancione **1 comando ricevuto — da verificare**). Ogni comando mostra il nome, la spiegazione dell'IA, un'etichetta che dice se **legge soltanto** o **cambia qualcosa**, il comando esatto e la macchina su cui verrà eseguito. Il più recente è in alto.

Per ognuno, scegli:

| Pulsante | Cosa fa |
|----------|---------|
| **Esegui** | Lo esegue subito e mostra il risultato. Il comando resta nell'elenco. |
| **Tieni come pulsante** | Lo aggiunge ai tuoi pulsanti per la prossima volta. Chiederà conferma prima di partire. |
| **Elimina** | Lo toglie. |

**Nella schermata del risultato:**

- **Esegui di nuovo** riesegue lo stesso comando, sulla stessa macchina.
- **Invia il risultato all'IA** rimanda alla tua IA quello che vedi. Poi chiedile: *«Leggi il risultato che ti ho appena inviato.»* Può spiegare un errore o proporre il passo successivo — e inviare anche quello al telefono.

---

## Se perdi il telefono

Il codice QR ha dato al telefono una chiave della cartella di sincronizzazione sul NAS. Trattala come la password di quell'account: se il telefono viene perso o venduto, togligli l'accesso.

Sul computer: **menu ☰ → Preferenze → Sincronizzazione → Mostra telefoni collegati**, poi togli quello che non usi più.

---

**Vedi anche:** [Integrazione IA (MCP)](../pro/mcp.md) elenca tutto ciò che la tua IA può fare in Commandeck. [SSH e multi-macchina](../pro/ssh.md) spiega come aggiungere il NAS come macchina.
