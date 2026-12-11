# Sicurezza e come funziona

🔰 **In parole semplici:** Commandeck esegue soltanto i comandi che *tu* scrivi e premi, sui tuoi computer. Non conserva mai le tue password in chiaro, non apre mai la tua macchina alla rete durante l'uso normale e ti chiede conferma per tutto ciò che hai segnato come importante.

## Perché fidarsi di questo progetto?

- **Gira sul tuo computer, non nel cloud.** Non c'è nessun account da creare né alcun server di un'azienda che custodisce i tuoi dati. Tutto ciò che Commandeck sa resta sulla tua macchina.
- **Acquisto unico.** Paghi una volta e la versione che hai installato continua a funzionare. Non c'è nessun abbonamento da disdire né alcun server che un giorno possa spegnersi lasciandoti a piedi.
- **Nessuna telemetria, mai.** L'app non ha statistiche né account, e non manda i tuoi dati da nessuna parte: ciò che accade sulla tua macchina resta sulla tua macchina. (Il sito web conta i clic sui suoi pulsanti di download, senza cookie; vedi l'[informativa sulla privacy](../legal/privacy.md).)
- **Disponibile in 11 lingue**, e ognuna è mantenuta come parte vera dell'applicazione, non come un'aggiunta dell'ultimo momento.

## I tuoi comandi, visibili e modificabili

Ogni pulsante mostra il suo comando in chiaro nell'[editor dei pulsanti](button-editor.md). Non c'è nulla di nascosto o mascherato: quello che vedi è esattamente ciò che parte quando premi. Commandeck non cambia mai i tuoi comandi alle tue spalle; l'unica cosa che a volte aggiunge è la cartella o l'account utente che scegli tu stesso in un profilo.

## Autenticazione SSH

Quando colleghi Commandeck a un altro computer (Pro), ti identifichi con una **chiave SSH** (consigliata) o con una **password**. In entrambi i casi, la tua password non viene mai scritta su disco in una forma leggibile da chiunque.

- Una password salvata finisce nel deposito sicuro già presente nel tuo sistema: lo stesso forziere protetto che il sistema operativo usa per le proprie password (Portachiavi su macOS, Gestione credenziali su Windows, GNOME Keyring o KWallet su Linux). **Non viene mai copiata in un backup.**
- Su qualche raro sistema privo di quel deposito sicuro, Commandeck ripiega su un file locale cifrato che solo il tuo account può aprire, e ti avverte chiaramente che quella protezione è più debole.
- **La prima volta che ti colleghi a una macchina nuova**, Commandeck ricorda la sua impronta di identità, nello stesso file usato dal classico strumento `ssh` (quando vi copi la tua chiave SSH, Commandeck ti mostra prima quell'impronta e ti chiede di confermarla). **Se poi l'impronta cambia**, Commandeck rifiuta di collegarsi e lo spiega chiaramente. Puoi accettare la nuova solo dalla scheda di quella macchina (**Test**), dopo aver visto le due impronte: mai da un pulsante, dalla cartella di sincronizzazione o da un'IA. Accettala solo se hai reinstallato o riscritto quella macchina.
- Se la tua chiave SSH è protetta da una frase di accesso, Commandeck te lo dice chiaramente quando qualcosa va sbloccato, invece di fallire in silenzio.

## Password di amministratore (sudo)

Alcuni comandi hanno bisogno di una password di amministratore (sudo). `sudo` chiede sempre la password dell'account con cui Commandeck è **connesso**: per questo quella password si salva nella [scheda della macchina](ssh-machines.md#password-di-amministratore), o in [Preferenze › Questo computer](preferences.md#questo-computer) per i pulsanti locali, mai su un pulsante né in un profilo. Viene trattata esattamente come una password SSH: finisce nel deposito sicuro del tuo sistema e **non viene mai scritta nei tuoi file di configurazione né nei backup**; lì risulta soltanto che una password esiste. Su un sistema senza deposito sicuro si ripiega su un file cifrato legato a quel computer preciso, con un avviso chiaro.

Quando un comando ne ha bisogno, Commandeck la passa a `sudo` dal suo input, **mai su una riga di comando**, dove altri account del server potrebbero leggerla, e il comando parte con l'input vuoto, così non può mai leggere una password che `sudo` non ha usato. Commandeck non la chiede mai sullo schermo.

## Conferma per singolo pulsante

Qualsiasi pulsante può avere attivo **Chiedi conferma prima di eseguire** (editor dei pulsanti → Comportamento). Con quello acceso, Commandeck ti mostra il comando esatto e aspetta il tuo consenso prima di fare qualsiasi cosa: una buona idea per riavvii, cancellazioni e tutto ciò che richiede una password di amministratore.

## Accesso dell'IA / MCP (Pro)

Commandeck può collegarsi a un assistente IA perché ti aiuti a leggere e organizzare i tuoi pulsanti. È del tutto facoltativo e resta **spento finché non lo accendi tu**. Diversi blocchi indipendenti ti lasciano il comando:

- L'assistente può vedere o modificare i tuoi pulsanti solo dopo che hai attivato *Consenti l'accesso MCP* nelle Preferenze.
- Prima di poter eseguire un pulsante al posto tuo devono essere attivi **tre** permessi distinti: un interruttore generale, uno per singolo pulsante e — per le cose delicate — una conferma finale. Se ne manca anche uno solo, non parte nulla.
- Se l'assistente cambia ciò che un pulsante esegue (il comando, l'account con cui gira o le sue macchine), quel pulsante **perde** il permesso di essere eseguito dall'assistente, finché non lo rispunti tu.
- Ogni azione dell'assistente viene scritta in un registro sul tuo computer, con l'ora, il pulsante, il risultato e la durata, così puoi sempre vedere esattamente che cosa è successo.
- Quando lo avvia un assistente da scrivania, la connessione resta interamente dentro il tuo computer e non apre nessuna porta di rete. (Un componente facoltativo, per un preciso strumento web, apre invece una connessione locale: se lo usi, tienilo dentro la rete di casa, dietro il firewall.)

## Da che cosa ti protegge Commandeck

Commandeck è uno **strumento personale da scrivania**. Dà per scontato che chi è seduto davanti al computer abbia il permesso di eseguire comandi sulle proprie macchine.

Le sue protezioni servono a evitare *incidenti* e sorprese: eseguire la cosa sbagliata per errore, lasciare che una password salvata finisca in un backup o in una cartella sincronizzata, o un assistente IA che agisce senza il tuo consenso. È a questo che servono le conferme, il deposito sicuro delle password e i blocchi dell'IA.

Quello che **non** cerca di fare è proteggere il tuo computer da qualcuno che si è già impossessato del tuo account o che è seduto davanti alla tua macchina sbloccata. Nessuna applicazione da scrivania può farlo: a quel punto quella persona potrebbe comunque eseguire quei comandi da sé. Tenere al sicuro il computer e l'account (blocco dello schermo, una password di accesso solida) è la base su cui Commandeck si appoggia.
