# Preferenze

!!! note "Su Android"
    Questa pagina descrive l'app per computer. Sul telefono, la schermata **Impostazioni** riunisce
    la lingua, l'aspetto, il tema e la dimensione dei pulsanti, il timeout, *Conferma prima di
    eseguire*, le categorie visibili, i valori delle variabili salvati e i backup. *Questo
    computer*, *Integrazione con il desktop*, *Consenti l'accesso MCP* e *Licenza* esistono solo
    sul computer: l'app Android si acquista su Google Play e non ha una chiave di licenza.

Apri le Preferenze dal menu oppure con `Ctrl+,`.

Le impostazioni vengono salvate appena le cambi: non c'è nessun pulsante di salvataggio.

---

## Generale

![Preferenze — Generale](../assets/preferences-general.png)

### Lingua

Sceglie la lingua dell'interfaccia. Commandeck parla 12 lingue:

| Codice | Lingua |
|--------|--------|
| Sistema | Segue la lingua del tuo desktop (predefinito) |
| en | Inglese |
| fr | Francese |
| de | Tedesco |
| es | Spagnolo |
| it | Italiano |
| pt | Portoghese |
| ru | Russo |
| ko | Coreano |
| ja | Giapponese |
| zh | Cinese (semplificato) |
| ar | Arabo |
| hi | Hindi |

!!! note
    Il cambio di lingua ha effetto al riavvio di Commandeck. Un avviso a comparsa te lo ricorda.

### Tempo massimo di un comando

Il tempo massimo (in secondi) di attesa perché un comando finisca, prima di annullarlo. Predefinito: **30 secondi**.

Alzalo per i comandi che si sa che durano (copie di file grandi, aggiornamenti di sistema). Abbassalo per fallire in fretta con macchine irraggiungibili.

### Disposizione della griglia { #button-grid-layout }

Non esiste nessuna impostazione «pulsanti per riga»: la griglia si ridispone da sola secondo la larghezza della finestra. Ridimensiona la finestra per avere più o meno colonne (fino a una sola). Per cambiare la dimensione delle caselle, usa **Dimensione dei pulsanti** in [Aspetto dei pulsanti](#button-appearance).

### Chiedi conferma prima di eseguire, come impostazione predefinita

Quando è attivo, la casella **Chiedi conferma prima di eseguire** dell'editor dei pulsanti risulta già spuntata su ogni nuovo pulsante che crei.

Non tocca i pulsanti già esistenti.

### Questo computer

*Linux e macOS.* La password di amministratore (sudo) del **tuo account su questo computer**. La usano solo i pulsanti locali che richiedono i permessi di amministratore: un *Esegui come* diverso da te, o un comando che fallisce per mancanza di permessi e che Commandeck riesegue allora una volta come amministratore. Scrivila e premi **Salva**; **Rimuovi** la cancella. Resta nel portachiavi del sistema, mai in un file di configurazione né in un backup.

Senza di essa, quei pulsanti falliscono con un messaggio che dice dove aggiungerla; tutto il resto funziona come prima. In modalità **Apri nel terminale** continui a scrivere la password nella finestra del terminale.

---

## Aspetto dei pulsanti { #button-appearance }

![Preferenze — Aspetto dei pulsanti](../assets/preferences-appearance.png)

### Dimensione dei pulsanti

Fissa la dimensione di tutte le caselle insieme.

| Dimensione | Misure della casella | Dimensione dell'icona |
|------------|----------------------|-----------------------|
| Piccola | 80 × 80 px | 20 px |
| Media | 120 × 120 px | 32 px |
| Grande | 160 × 160 px | 48 px |

### Tema dei pulsanti

!!! tip "Funzione Pro"
    I temi dei pulsanti richiedono [Commandeck Pro](../pro.md). Nella versione gratuita resta fisso su **Moderno** (il tema predefinito).

Applica uno stile visivo a tutte le caselle. Vedi [Temi](../pro/themes.md) per una descrizione completa e le immagini di ogni opzione.

| Tema | Stile |
|------|-------|
| Moderno | Caselle neutre che seguono la modalità chiara/scura, colore del pulsante su una pastiglia dietro l'icona (predefinito) |
| Bold | Caselle a tinta piena con molto contrasto |
| Phone | Caselle compatte e piatte, con un'aria da tastierino telefonico |
| Neon | Sfondo scuro con bordi luminosi colorati |
| Retro | Monocromatico ispirato ai vecchi terminali, con righe di scansione |

---

## Integrazione con il desktop

![Preferenze — Integrazione con il desktop](../assets/preferences-desktop.png)

### Sempre in primo piano

Quando è attivo, la finestra di Commandeck galleggia sopra tutte le altre.

- **Windows, macOS e Linux/X11**: funziona subito, senza dipendenze aggiuntive.
- **Linux/Wayland**: il protocollo Wayland non permette a un'applicazione di mettersi in primo piano da sola, quindi l'opzione compare disattivata con la sua spiegazione. (La maggior parte delle sessioni X11, compresa quella predefinita di Linux Mint, non è interessata.)

!!! tip "Tenere Commandeck in primo piano su Wayland"
    Anche quando l'opzione dell'applicazione è disattivata, puoi comunque fissare la finestra: **clic destro sulla barra del titolo della finestra e scegli _Sempre in primo piano_**. Lo offre il gestore delle finestre del tuo desktop, che ha il permesso di farlo. In alternativa, accedi a una sessione **X11 / «Xorg»** dalla schermata di login, dove l'opzione di Commandeck funziona normalmente.

Questa impostazione è anche nel menu, come interruttore rapido.

### Avvia all'accesso

Quando è attivo, Commandeck parte da solo quando accedi al tuo desktop. Questo scrive un file `.desktop` in `~/.config/autostart/commandeck.desktop`.

Disattivandolo, quel file viene rimosso.

### Terminale

Alcuni pulsanti aprono una **finestra di terminale** per strumenti interattivi (come `btop` o `htop`). Commandeck rileva il tuo terminale da solo, ma se la tua distribuzione ne porta uno insolito puoi sceglierlo qui.

- **Automatico (rileva)**: l'impostazione predefinita; Commandeck usa il primo terminale installato che riconosce e rispetta la variabile d'ambiente `$TERMINAL` se è impostata.
- **_(un terminale preciso)_**: l'elenco mostra i terminali trovati installati sul tuo sistema. Puoi anche scrivere il comando di un altro qualsiasi.

---

## IA *(Pro)*

![Preferenze — IA](../assets/preferences-mcp.png)

Tutto ciò che riguarda le app di IA (Claude Desktop, Claude Code, Cursor…) si trova in questa scheda. Vedi [Integrazione IA (MCP)](../pro/mcp.md) per la configurazione.

### Consenti l'accesso MCP

Attiva il server MCP (Model Context Protocol) integrato. Un'app di IA collegata può **leggere** pulsanti, macchine e pacchetti e **inviarti comandi da verificare** in **📥 Comandi ricevuti**. Disattivato per impostazione predefinita.

### Consenti l'esecuzione da parte dell'IA

Permette all'IA di eseguire i pulsanti su cui hai spuntato *Consenti all'IA di eseguire questo pulsante* (nell'editor dei pulsanti). Disattivato per impostazione predefinita; vedi [Consentire all'IA di eseguire i pulsanti](../pro/mcp.md#allowing-ai-to-run-buttons).

### Modifiche dirette

**Consenti all'IA di modificare direttamente pulsanti, macchine e pacchetti**: non spuntata per impostazione predefinita. Senza, l'IA non può creare, modificare né eliminare nulla: propone e tu decidi. Con la spunta, ogni pulsante creato dall'IA chiede comunque conferma prima di partire. Dopo averla cambiata, riavvia la tua app di IA perché ne tenga conto.

### Collega a Claude Desktop

Aggiunge Commandeck alle impostazioni di Claude Desktop con un clic (viene conservata una copia del file precedente). Apri Claude Desktop una volta prima, poi riavvialo dopo il collegamento.

### Collega ad Antigravity (Gemini)

Stessa cosa per Google Antigravity: aggiunge Commandeck al suo file delle impostazioni (`~/.gemini/config/mcp_config.json`, comune alla sua app, al suo IDE e alla sua riga di comando) e conserva una copia del file precedente. Riavvia Antigravity dopo il collegamento.

---

## Backup *(Pro)* { #backup }

File che conservi tu: **Esporta…** / **Importa…** per **Pulsanti**, **Macchine** e **Variabili** (valori salvati). Password e chiavi SSH non sono mai incluse. Un'importazione mostra sempre il contenuto prima di cambiare qualcosa.

**Ripristina i pulsanti predefiniti** riporta i pulsanti di fabbrica; prima viene conservata una copia dei tuoi.

Per collegare il telefono o passare pulsanti tra dispositivi, usa invece la scheda **Sincronizzazione**.

---

## Sincronizzazione *(Pro)* { #sync }

I tuoi dispositivi si incontrano in **un'unica cartella condivisa** su una delle tue macchine — idealmente il tuo NAS o server di casa — raggiunta via SSH. Nulla passa da Internet o dai nostri server. Il riquadro in alto mostra a che punto sei.

| Cosa | Come viaggia |
|---|---|
| Comandi preparati dalla tua IA (**📥 Comandi ricevuti**) | Da soli, verso ogni dispositivo che usa la stessa cartella |
| Pulsanti | Quando colleghi un telefono (codice QR) o un altro computer (codice); poi solo a mano: **Invia pulsanti…** su un dispositivo, **Ricevi pulsanti** sull'altro |
| Macchine, pulsanti, valori salvati, accesso alla cartella per un nuovo dispositivo | Una volta, con il codice QR (telefono) o il codice di collegamento (altro computer) |
| Password, chiavi SSH | Mai |

1. **Cartella condivisa** — **Macchina che contiene la cartella**: scegli il tuo NAS, poi **Test**. *Disattivata (solo questo computer)* basta se usi solo questo computer: i comandi della tua IA arrivano già qui in **📥 Comandi ricevuti**. *Questo computer* (solo Linux e macOS, avanzato) è la cartella dell'account con cui gira Commandeck, per un telefono che si collega a questo computer via SSH; un altro account dello stesso computer la raggiunge come qualsiasi macchina, con una scheda macchina a nome di quell'account. **Avanzate: cartella** contiene il nome della cartella, uguale su ogni dispositivo.
2. **Copia la configurazione su un altro dispositivo** — una sola volta per dispositivo: riceve le tue macchine, i tuoi pulsanti e l'accesso alla cartella condivisa, senza riscrivere nulla (stessa rete). In **Invia da qui a:**, **Telefono (codice QR)…** per un telefono sulla stessa Wi-Fi ([guida](../how-to/ai-to-phone.md)), oppure **Altro computer (codice)…**, che mostra qui un codice; sull'altro computer, in **Ricevi qui la configurazione di un altro computer:**, clicca **Inserisci il codice mostrato sull'altro computer…**, incollalo, controlla cosa è arrivato, poi **Applica** (le macchine senza password, i pulsanti con la consueta scelta di importazione, i valori salvati e la cartella condivisa). Incolla il codice direttamente sull'altro computer, mai in un messaggio, un'email o a un'IA: apre anche la tua cartella condivisa. Puoi anche aggiungere lì la stessa macchina, con lo stesso account, e sceglierla nella sua scheda **Sincronizzazione**. In **Dispositivi con accesso alla cartella condivisa**, **Mostra dispositivi collegati** elenca ogni dispositivo per nome, con la data di collegamento (un accesso più vecchio, creato prima che i dispositivi avessero un nome, appare come *Dispositivo collegato il …*); rimuovi quello perso o venduto.
3. **Scambia pulsanti tramite la cartella condivisa** — **Invia pulsanti…** ti fa selezionare tutti i pulsanti, una categoria o solo alcuni; l'invio sostituisce la copia in attesa nella cartella condivisa. **Ricevi pulsanti** mostra quella copia prima di importarla: **Importa e aggiorna gli esistenti** (la scelta predefinita) aggiunge i pulsanti nuovi e applica le modifiche fatte sull'altro dispositivo, **Aggiungi senza toccare gli esistenti** non cambia nient'altro, e **Sostituisci tutto (cancella i tuoi)** è proposto solo per una copia completa, mai per una selezione.

---

## Categorie

![Preferenze — Categorie](../assets/preferences-categories.png)

Elenca tutte le categorie esistenti in questo momento nella tua configurazione dei pulsanti. Ogni riga ha un interruttore:

- **Attiva**: la categoria compare nel menu della barra in alto e i suoi pulsanti si vedono nella griglia
- **Disattivata**: la categoria e i suoi pulsanti spariscono dalla griglia (ma non vengono cancellati)

È il modo di far tornare una categoria dopo averla nascosta con clic destro → **Nascondi la categoria**.

L'elenco si aggiorna da solo man mano che aggiungi o togli categorie.

---

## «Esegui come» salvati *(Pro)*

Gestiscili dal menu → **«Esegui come» salvati**. Ognuno mette insieme:

- **Nome del profilo**: un'etichetta breve e descrittiva (per esempio `Come www-data in /var/www`)
- **Esegui come**: l'utente di destinazione: il tuo utente attuale (senza sudo), root oppure un nome utente preciso
- **Cartella di lavoro**: la cartella in cui entrare con `cd` prima di eseguire il comando

Un «Esegui come» salvato **non contiene nessuna password**: `sudo` usa la password di amministratore della [scheda della macchina](ssh-machines.md#password-di-amministratore) (o di [Questo computer](#questo-computer), più sopra).

Scegline uno su un pulsante nell'[editor dei pulsanti](button-editor.md#esegui-come) (**Esegui come** → **Salvato: *nome***). Vedi [«Esegui come» salvati](execution-profiles.md).

!!! tip "Funzione Pro"
    I «Esegui come» salvati richiedono [Commandeck Pro](../pro.md).

---

## Licenza

![Preferenze — Licenza](../assets/preferences-license.png)

Gestisce la tua licenza di Commandeck Pro.

!!! note "Edizione gratuita"
    Nell'edizione gratuita questa scheda spiega che Pro è un download separato con 14 giorni di prova, e offre **Scarica Commandeck Pro** (la versione Pro più recente per il tuo sistema) e un pulsante per acquistare una licenza. Una chiave si può attivare solo nell'edizione Pro.

### Attivare

1. Acquista una licenza dalla [pagina di Commandeck Pro](../pro.md)
2. Incolla la tua chiave di licenza nel campo
3. Premi **Attiva Pro**

Per l'attivazione iniziale serve una connessione a internet.

### Dati della licenza attiva

Quando c'è una licenza valida attiva, questa sezione mostra:

- **Tipo di licenza**: Pro (acquisto unico)
- **Numero di attivazioni**: per esempio *1 / 3*
- **Stato**: attiva

### Disattivare

Premi **Disattiva la licenza** per togliere la licenza Pro da questo dispositivo. I limiti della versione gratuita valgono subito.

Non viene cancellato nulla. I tuoi pulsanti restano: quelli locali sono illimitati nella versione gratuita. Si bloccano solo le funzioni esclusive di Pro: le macchine SSH smettono di funzionare (i loro pulsanti restano ma non possono partire da remoto), i temi personalizzati tornano a quello predefinito, e backup, ripristino e server MCP non sono più disponibili.
