# Intégration IA (MCP)

!!! tip "Vous utilisez Claude Desktop ? Un clic suffit"
    Ouvrez d'abord Claude Desktop une fois (il crée son fichier de réglages au premier lancement), puis **☰ menu → Préférences → IA → Connecter à Claude Desktop**, puis quittez et rouvrez Claude Desktop. L'accès MCP est activé et la connexion écrite pour vous — sautez les étapes 1 à 3 ci-dessous. Vous voulez que votre IA envoie des commandes à vérifier dans Commandeck (sur votre ordinateur, un autre PC ou votre téléphone Android en test) ? Voir [Boutons préparés par votre IA](../with-your-ai.md). Vous utilisez Google Antigravity (Gemini) ? Même chose avec **Connecter à Antigravity (Gemini)**.

!!! note "Sur ordinateur seulement"
    Le serveur MCP fait partie de l'appli pour ordinateur (Linux, macOS, Windows). L'appli
    Android ne l'inclut pas.

!!! warning "Expérimental"
    L'intégration IA est expérimentale. La prise en charge des outils et leur comportement varient selon les modèles et les clients. Les résultats ne sont pas garantis — vérifiez toujours ce que l'IA propose, crée ou modifie.

Commandeck inclut un serveur MCP (Model Context Protocol). Une fois configuré, votre assistant IA peut lire votre configuration et envoyer des commandes à vérifier dans **📥 Commandes reçues** — sur votre ordinateur, un autre PC ou votre téléphone Android *(en test)* — sans copier-coller.

> *« Avec Commandeck, envoie-moi une commande pour redémarrer Nginx sur mon serveur »*

*(Vous voulez que l'IA crée ou modifie des boutons directement dans la grille ? Activez **Modifications directes** dans **Préférences → IA**.)*

!!! info "Nécessite Commandeck 2.0.17 ou plus récent (Pro)"
    MCP est une fonctionnalité **Pro**. Les instructions ci-dessous lancent le serveur directement depuis l'application Commandeck avec `--mcp-server` — disponible à partir de la **2.0.17**. Vérifiez votre version dans **Menu ☰ → À propos**.

## Étape 1 — Activer l'accès MCP dans Commandeck

MCP est **désactivé par défaut**. Activez-le une seule fois :

**Préférences → IA → Autoriser l'accès MCP**

![Préférences — interrupteur d'accès MCP](../assets/preferences-mcp.png)

## Étape 2 — Trouver votre commande MCP Commandeck

Le serveur MCP est intégré à l'application Commandeck — vous le lancez en exécutant l'app avec l'option `--mcp-server`. La commande exacte dépend de votre mode d'installation. Trouvez la vôtre ci-dessous ; vous la brancherez dans votre client IA à l'étape 3.

=== "Linux (AppImage)"

    C'est l'installation la plus courante. Utilisez l'AppImage **Pro** (MCP est une fonctionnalité Pro), et assurez-vous qu'elle est exécutable (`chmod +x` une fois) :

    ```bash
    /chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage --mcp-server
    ```

    Utilisez *votre* nom de fichier et chemin réels (le téléchargement inclut la version et l'architecture). Astuce : glissez l'AppImage dans un terminal pour obtenir son chemin complet.

=== "macOS"

    La commande se trouve à l'intérieur du paquet `.app` :

    ```bash
    /Applications/Commandeck.app/Contents/MacOS/Commandeck --mcp-server
    ```

=== "Windows"

    Utilisez le chemin où vous avez installé Commandeck (entre guillemets s'il contient des espaces) :

    ```powershell
    "C:\Program Files\Commandeck\Commandeck.exe" --mcp-server
    ```

!!! tip "Testez-la une fois"
    Lancée directement, la commande doit simplement attendre une saisie (elle dialogue en JSON-RPC via stdin/stdout) — c'est bon signe. Faites `Ctrl+C` pour quitter. Si elle affiche *« the MCP server requires Commandeck Pro »*, c'est que vous utilisez la version gratuite.

Dans la suite de cette page, **`<votre commande Commandeck>`** désigne l'exécutable de cette étape (par ex. le chemin de l'AppImage) et **`--mcp-server`** est son argument.

## Étape 3 — Configurer votre client IA

Choisissez votre outil ci-dessous. La configuration est effectuée une seule fois ; ensuite, tout fonctionne automatiquement.

=== "Claude Desktop"

    **Emplacement du fichier de configuration :**

    | Système | Chemin |
    |---------|--------|
    | Linux | `~/.config/Claude/claude_desktop_config.json` |
    | macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
    | Windows | `%APPDATA%\Claude\claude_desktop_config.json` |
    | Windows (Claude Desktop installé depuis le Microsoft Store) | `%LOCALAPPDATA%\Claude-Data\claude_…\claude_desktop_config.json` |

    Vous ne savez pas quel fichier lit votre Claude Desktop ? Ouvrez-le depuis Claude Desktop lui-même : **Settings → Desktop app → Extensions → Edit config**.

    Ajoutez ceci dans le fichier (créez-le s'il n'existe pas), avec votre commande de l'étape 2 :

    ```json
    {
      "mcpServers": {
        "commandeck": {
          "command": "/chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage",
          "args": ["--mcp-server"]
        }
      }
    }
    ```

    Sous macOS, `command` serait `/Applications/Commandeck.app/Contents/MacOS/Commandeck` ; sous Windows, le chemin complet vers `Commandeck.exe`. Redémarrez Claude Desktop — Commandeck apparaît comme un outil connecté.

=== "Claude Code"

    Exécutez ceci une fois dans un terminal (remplacez par votre commande) :

    ```bash
    claude mcp add commandeck /chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage --mcp-server
    ```

    Pour vérifier : `claude mcp list`

=== "Antigravity (Gemini)"

    En un clic : **☰ menu → Préférences → IA → Connecter à Antigravity (Gemini)**, puis quittez et rouvrez Antigravity (ou redémarrez Commandeck dans sa liste de serveurs MCP). Le même fichier sert à l'application, à l'IDE et à la ligne de commande `agy` d'Antigravity.

    À la main, modifiez `~/.gemini/config/mcp_config.json` (sous Windows : `%USERPROFILE%\.gemini\config\mcp_config.json`). Antigravity l'a peut-être créé vide — c'est normal :

    ```json
    {
      "mcpServers": {
        "commandeck": {
          "command": "/chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage",
          "args": ["--mcp-server"]
        }
      }
    }
    ```
    Si vous avez désactivé Commandeck depuis Antigravity, son entrée porte `"disabled": true` et les Préférences l'affichent comme non connecté : le bouton le réactive.

    **Gemini CLI** (le programme `gemini` en terminal, distinct) lit plutôt `~/.gemini/settings.json`, avec le même bloc `mcpServers`.

=== "Cursor"

    Modifiez `~/.cursor/mcp_config.json` :

    ```json
    {
      "mcpServers": {
        "commandeck": {
          "command": "/chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage",
          "args": ["--mcp-server"]
        }
      }
    }
    ```

    Redémarrez Cursor.

=== "Windsurf"

    Modifiez `~/.codeium/windsurf/mcp_config.json` :

    ```json
    {
      "mcpServers": {
        "commandeck": {
          "command": "/chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage",
          "args": ["--mcp-server"]
        }
      }
    }
    ```

    Redémarrez Windsurf.

=== "Continue.dev"

    Ajoutez dans `.continue/config.yaml` dans votre projet :

    ```yaml
    mcpServers:
      - name: commandeck
        command: /chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage
        args:
          - --mcp-server
    ```

    Les outils MCP ne sont disponibles qu'en **mode Agent**.

=== "Open WebUI (llama.cpp / Ollama)"

    Open WebUI se connecte aux outils via HTTP, pas stdio. Utilisez [mcpo](https://github.com/open-webui/mcpo) (le proxy officiel Open WebUI) pour faire le pont avec Commandeck.

    !!! warning "Lancez mcpo sous le même utilisateur que celui qui fait tourner Commandeck"
        Le serveur lit les boutons de **celui qui le lance**. Chaque utilisateur Linux/macOS a sa propre config Commandeck (`~/.config/commandeck`). Si vous lancez mcpo sous un autre utilisateur que celui avec lequel vous utilisez Commandeck, l'IA verra le *mauvais* jeu de boutons (ou un jeu vide). Lancez mcpo depuis un terminal connecté en tant que votre utilisateur de bureau habituel.

    **Étape 1 — Installer mcpo (une seule fois) :**

    ```bash
    pipx install mcpo
    # pas de pipx ? un environnement virtuel marche aussi proprement :
    #   python3 -m venv ~/.mcpo-venv && ~/.mcpo-venv/bin/pip install mcpo
    # (le simple `pip install mcpo` échoue souvent sous Linux : « externally-managed-environment »)
    ```

    **Étape 2 — Trouver l'IP locale de la machine qui fait tourner Commandeck (uniquement si Open WebUI est sur une autre machine) :**

    ```bash
    hostname -I | awk '{print $1}'
    ```

    Notez cette IP — vous en aurez besoin à l'étape 4.

    **Étape 3 — Lancer le proxy (garder ce terminal ouvert) :**

    ```bash
    mcpo --port 8000 -- /chemin/complet/vers/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage --mcp-server
    ```

    Vous devriez voir : `Uvicorn running on http://0.0.0.0:8000`

    !!! tip "Évitez les coupures du copier-coller"
        Gardez la commande sur **une seule ligne**. Si une commande sur plusieurs lignes se colle en morceaux cassés, enregistrez-la plutôt dans un petit script — créez `start-mcpo.sh` contenant la ligne ci-dessus, puis lancez `bash start-mcpo.sh`.

    **Étape 4 — Ajouter le serveur d'outils dans Open WebUI :**

    Allez dans **Admin Panel → Settings → Tools** (anciennes versions : *Integrations → Manage tool servers*) → **`+`** et remplissez :

    | Champ | Valeur |
    |-------|--------|
    | Type | **OpenAPI** |
    | Name | `commandeck` |
    | URL | `http://<ip-de-l-étape-2>:8000` |
    | Auth | None |

    !!! warning "Utilisez l'IP de la machine, pas localhost"
        Si Open WebUI tourne sur une autre machine (ex : un serveur), `localhost` pointerait vers ce serveur — pas vers la machine où mcpo tourne. Utilisez l'IP de l'étape 2. Depuis la machine Open WebUI, vous pouvez vérifier le chemin avec : `curl http://<cette-ip>:8000/openapi.json` (doit renvoyer du JSON). Sinon, ouvrez le port 8000 dans le pare-feu de la machine qui fait tourner mcpo.

    **Étape 5 — Activer l'outil dans un chat :**

    Démarrez un nouveau chat, cliquez sur l'icône **`+`** (outils) près du champ de saisie, et activez **commandeck**.

    !!! tip
        Cela fonctionne avec n'importe quel backend supporté par Open WebUI — llama.cpp, Ollama, API compatibles OpenAI, etc. La couche outils est indépendante du modèle. La prise en charge du tool-calling varie selon le modèle — les modèles instruction-tuned fonctionnent généralement mieux ; les petits modèles locaux ont souvent besoin du [prompt système](#prompt-systeme-recommande) ci-dessous pour appeler les outils de façon fiable.

    ---

    **Quand redémarrer mcpo**

    mcpo lance le serveur MCP Commandeck comme sous-processus au démarrage et lit sa liste d'outils **une seule fois**. Redémarrez mcpo chaque fois que vous :

    - **Activez ou désactivez Autoriser l'accès MCP** dans les Préférences (si vous lancez mcpo avant de l'activer, il voit zéro outil)
    - Mettez Commandeck à jour vers une nouvelle version

    Pour redémarrer : `Ctrl+C` dans le terminal mcpo et relancez l'étape 3 — ou, avec le service systemd ci-dessous, `systemctl --user restart mcpo-commandeck`.

    ---

    **Étape 6 — (Optionnel) Rendre mcpo persistant au redémarrage**

    Créez un service systemd utilisateur pour que mcpo démarre automatiquement à la connexion (lancez ceci **en tant que votre utilisateur de bureau habituel**) :

    ```bash
    mkdir -p ~/.config/systemd/user
    cat > ~/.config/systemd/user/mcpo-commandeck.service << 'EOF'
    [Unit]
    Description=mcpo proxy pour le serveur MCP Commandeck

    [Service]
    ExecStart=%h/.local/bin/mcpo --port 8000 -- %h/Apps/Commandeck-Pro-2.0.17-Linux-x86_64.AppImage --mcp-server
    Restart=on-failure
    RestartSec=5

    [Install]
    WantedBy=default.target
    EOF

    systemctl --user daemon-reload
    systemctl --user enable --now mcpo-commandeck
    ```

    Commandes utiles :

    ```bash
    systemctl --user status mcpo-commandeck    # vérifier l'état
    systemctl --user restart mcpo-commandeck   # redémarrer après activation MCP / mise à jour
    systemctl --user stop mcpo-commandeck      # arrêter
    journalctl --user -u mcpo-commandeck -f    # logs en direct
    ```

    !!! note
        Ajustez les chemins dans `ExecStart` : pointez vers *votre* AppImage, et lancez `which mcpo` pour trouver le chemin de mcpo s'il n'est pas `~/.local/bin/mcpo` (ex : dans un venv).

---

## Prompt système recommandé

Collez le prompt ci-dessous dans le champ de prompt système de votre client IA. Il prépare le
modèle à appeler `help` en premier, à suivre les workflows de recherche corrects, et à
décomposer les commandes shell complexes en composants Commandeck plutôt que de les coller telles quelles.

```
You are an assistant for Commandeck, a desktop application on Linux, macOS or Windows. Commandeck
lets the user run commands by clicking buttons, like a remote control. You can read the user's
buttons, machines and profiles, and propose commands with push_inbox_command: the user reviews
them in Commands received and keeps the useful ones as buttons. Create, modify or delete things
only if those tools are available to you (the user has allowed direct edits).

Rules:
- Before doing anything, call the help tool to read the instructions.
- When the user explicitly names a button, use get_button(name="X") directly. When you don't
  know the exact name, use list_buttons.
- Never call get_button before create_button.
- For buttons: a duplicate means SAME NAME, not same command. If no button has the exact same
  name, create it without asking.
- For machines: a duplicate means SAME HOST address. Always call list_machines and check by
  host before creating.
- For profiles: a duplicate means same name. Call list_profiles before creating.
- When asked to change a property, always apply the change. Never decide the current value is
  already acceptable.
- In multi-step requests, if a required resource exists, use it and proceed.
- When you need a machine ID or profile ID, always look it up first.
- Write each command in the right shell for its target: PowerShell or cmd for a Windows machine,
  bash/sh for Linux or macOS. Set the button's os field to match. Check each machine's os with
  list_machines; for a local button (no machine) use this computer's OS. Never give a Windows
  machine a bash command, or a Linux/macOS machine a PowerShell command.
- The user can install ready-made button packs from the gallery: call list_packs to see what is
  available and what has updates. Installing or removing one needs direct edits; otherwise tell
  the user which pack to install from the Button Packs gallery.

When a user asks you to add or refactor a shell command, decompose it before creating a button:
1. `cd /some/path` → Execution Profile working_dir (strip from command)
2. `sudo -u user` wrapper → run_as_user on the profile or button's run_as field
   (strip the wrapper, keep the inner command)
3. Opens an interactive shell (bash, zsh, exec bash) → execution_mode = "terminal"
4. Produces output the user wants to read → execution_mode = "output"; fire-and-forget → "silent"
5. What remains after stripping context wrappers is the command field.

Example: `sudo -u www-data bash -c 'cd /var/www/myapp && git pull'`
→ Create Profile: name="Web Deploy", run_as_user="www-data", working_dir="/var/www/myapp"
→ Create button: command="git pull", execution_mode="output", assign that profile
```

=== "Open WebUI"

    Dans Open WebUI, allez dans **Admin Panel → Settings → System prompt** et collez le prompt
    ci-dessus (ou dans le champ de prompt système des paramètres du modèle dans le chat).

=== "Claude Desktop"

    Claude Desktop n'expose pas de champ de prompt système. La description du tool `help` est
    suffisamment explicite pour Claude — aucun prompt supplémentaire n'est nécessaire.

=== "Autres clients"

    Collez le prompt dans le champ de prompt système ou d'instructions que votre client expose
    avant le début de la conversation.

---

## Ce que votre IA peut faire

!!! info "Par défaut : votre IA lit et propose — elle ne modifie rien (version 2.5.6 ou plus)"
    D'origine, votre IA peut **lire** vos boutons, machines et packs, et **vous envoyer des commandes à vérifier** dans **📥 Commandes reçues** (`push_inbox_command`). Elle **ne peut rien créer, modifier ni supprimer** : les outils marqués *modifications directes* ci-dessous lui sont cachés. C'est vous qui décidez ce qui devient un bouton, d'un clic sur **Garder comme bouton**.

    Vous voulez que votre IA modifie elle-même votre configuration ? Cochez **Autoriser l'IA à modifier directement les boutons, machines et packs** dans **menu ☰ → Préférences → IA**, puis redémarrez votre application d'IA pour qu'elle voie les nouveaux outils. Même alors, chaque bouton qu'elle crée **demande confirmation avant de s'exécuter**, et changer ce qu'un bouton exécute le fait redemander.

    Pas de dossier de synchro ? Les commandes attendent dans un dossier de cet ordinateur et apparaissent dans Commandes reçues ; choisissez votre NAS dans **Préférences → Synchro** pour les voir aussi sur le téléphone.

**Boutons**

| Outil | Description |
|-------|-------------|
| `help` | Retourner le guide complet des workflows — à appeler en premier |
| `list_buttons` | Lister tous les boutons, avec filtre optionnel par catégorie |
| `get_button` | Obtenir les détails d'un bouton par son nom ou son identifiant |
| `create_button` | *(modifications directes)* Créer un nouveau bouton (nom, commande, catégorie, couleur, icône, execution_mode, profil, machines…) |
| `update_button` | *(modifications directes)* Modifier n'importe quel champ d'un bouton — appelez d'abord `get_button` pour obtenir l'ID. Changer sa commande, son utilisateur, son profil ou ses machines lui retire *Autoriser l'IA à lancer ce bouton*, jusqu'à ce que vous le recochiez |
| `execute_button` | Exécuter la commande d'un bouton et renvoyer sa sortie (désactivé par défaut — voir [Autoriser l'IA à exécuter](#allowing-ai-to-run-buttons)) |
| `delete_button` | *(modifications directes)* Supprimer un bouton par son ID |

**Catégories**

| Outil | Description |
|-------|-------------|
| `list_categories` | Lister tous les noms de catégories |

**Machines SSH** *(fonctionnalité Pro)*

| Outil | Description |
|-------|-------------|
| `list_machines` | Lister les machines SSH configurées (nom, hôte, utilisateur, port — sans clés privées) |
| `create_machine` | *(modifications directes)* Ajouter une nouvelle machine SSH |
| `update_machine` | *(modifications directes)* Renommer ou reconfigurer une machine SSH — appelez d'abord `list_machines` pour obtenir l'ID |
| `delete_machine` | *(modifications directes)* Supprimer une machine SSH par son ID |

**« Exécuter en tant que » enregistrés (profils)** *(fonctionnalité Pro)*

| Outil | Description |
|-------|-------------|
| `list_profiles` | Lister tous les « Exécuter en tant que » enregistrés (profils) |
| `get_profile` | Obtenir les détails d'un profil par son nom ou son identifiant |
| `create_profile` | *(modifications directes)* Créer un profil réutilisable (run_as_user, répertoire de travail) |
| `update_profile` | *(modifications directes)* Modifier un profil existant — appelez d'abord `get_profile` pour obtenir l'ID |
| `delete_profile` | *(modifications directes)* Supprimer un profil par son ID |

**Packs de boutons** — ensembles de boutons prêts à l'emploi, depuis la galerie publique

| Outil | Description |
|-------|-------------|
| `list_packs` | Lister les packs de la galerie, avec les indicateurs `installed` et `update_available` |
| `install_pack` | *(modifications directes)* Installer un pack sur des machines (uniquement les packs à signature vérifiée) |
| `update_pack` | *(modifications directes)* Mettre à jour un pack installé en conservant vos modifications, cibles et positions |
| `uninstall_pack` | *(modifications directes)* Retirer tous les boutons d'un pack |
| `export_pack` | *(modifications directes)* Exporter des boutons choisis vers un fichier `.cdpack` partageable |

**Variables**

| Outil | Description |
|-------|-------------|
| `list_variable_values` | Lister vos valeurs enregistrées pour les `{{variables}}` de commande |

**Boîte de réception — envoyer une commande à vérifier, sur tout appareil où Commandeck est installé** *(fonction Pro)*

| Outil | Description |
|------|-------------|
| `push_inbox_command` | Envoyer une commande proposée dans **📥 Commandes reçues** — sur votre ordinateur (bouton de la barre d'outils, bandeau ambré ou **menu ☰ → Commandes reçues**, v2.5.4+), sur un autre PC ou sur votre téléphone Android *(en test)* : vous la lisez là, puis vous l'exécutez, la gardez comme bouton ou la supprimez. Rien ne s'exécute tout seul. Une commande est limitée à 8 000 caractères ; un script plus long est envoyé en étapes (`group`, `step`, `steps`) affichées sur une seule carte et lancées dans l'ordre, avec arrêt à la première en échec (v2.5.8+). La commande reste repliée jusqu'à ce qu'on l'ouvre. Une tâche lente peut recevoir jusqu'à 10 minutes (`timeout` ; la carte indique alors combien de temps elle peut durer). Pour corriger un bouton déjà gardé, l'IA le désigne par son identifiant (`replaces`) : garder la nouvelle version met ce bouton à jour sur place — même emplacement, mêmes machines, demande à nouveau avant de s'exécuter — au lieu d'ajouter un doublon ; la carte indique quel bouton elle remplace |
| `list_inbox_commands` | Lister les commandes en attente — un résumé court ; le texte complet sur demande |
| `clear_inbox_command` | Supprimer une commande en attente |
| `list_inbox_results` | Lister les résultats renvoyés (les plus récents d'abord), avec la façon dont chaque exécution s'est terminée (réussie, en échec, coupée à son délai, impossible à lancer) et ceux que l'IA n'a pas encore lus |
| `get_inbox_result` | Lire la sortie complète d'un résultat — envoyé seulement quand vous cliquez ou touchez **Envoyer le résultat à l'IA** après une exécution — d'une commande envoyée par l'IA ou d'un de vos propres boutons |
| `clear_inbox_result` | Supprimer un résultat, ou tous |

!!! warning "Vérifiez avant de supprimer (si les modifications directes sont activées)"
    Lorsque **Modifications directes** est activé dans **Préférences → IA**, `delete_button`, `delete_machine` et `delete_profile` deviennent disponibles via MCP. Vérifiez
    toujours le bon élément avec `get_button` ou `list_machines` avant de demander à votre IA de supprimer quoi que ce soit.

!!! tip "La grille se met à jour toute seule"
    Quand une IA crée ou modifie un bouton, il apparaît dans votre grille un instant plus tard — sans redémarrer ni rien cliquer (depuis la version 2.5.3 ; sur une version plus ancienne, appuyez sur **F5** ou menu → Actualiser les boutons).

!!! tip "Astuce pour modifier un bouton"
    Si l'IA dit qu'elle ne peut pas modifier un bouton, demandez-lui d'appeler d'abord `get_button` avec le nom du bouton pour récupérer l'ID, puis d'appeler `update_button` avec cet ID.

---

## Autoriser l'IA à exécuter des boutons { #allowing-ai-to-run-buttons }

Par défaut, votre IA peut **lire** vos boutons et **proposer** des commandes (et, si vous avez autorisé les modifications directes, modifier les boutons) mais ne peut **pas les exécuter**. Pour qu'elle puisse réellement déclencher des commandes, vous devez activer trois autorisations distinctes — si l'une des trois est désactivée, l'exécution est bloquée.

**1. Interrupteur global** — *Préférences → IA → Autoriser l'exécution par l'IA*

Désactivé par défaut. C'est l'interrupteur principal de la fonctionnalité.

**2. Opt-in par bouton** — *Modifier un bouton → Comportement → Autoriser l'IA à exécuter ce bouton*

Désactivé par défaut sur chaque bouton, y compris ceux que vous avez déjà créés. Activez-le uniquement pour les boutons dont vous êtes à l'aise de laisser une IA déclencher la commande de façon autonome — par exemple des vérifications en lecture seule (`df -h`, `systemctl status`), des opérations idempotentes, des déploiements sûrs.

**3. Demande de confirmation** — *Modifier un bouton → Comportement → Demander confirmation avant l'exécution*

Quand cette option est activée, l'IA ne peut pas exécuter le bouton silencieusement. Elle reçoit une réponse `requires_confirmation` contenant la commande exacte, avec l'instruction de vous la montrer et d'attendre votre accord avant de rappeler l'outil avec `confirmed=true`. Recommandé pour toute commande sensible (redémarrages, suppressions, sudo).

**Journal d'audit :** Chaque exécution via MCP est ajoutée à `~/.config/commandeck/.mcp_executions.log` avec l'horodatage, le nom du bouton, la machine cible, le code de retour et la durée.

**Limitations :**

- Les boutons en mode `Ouvrir dans un terminal` ne peuvent pas être exécutés via MCP — il n'y a pas de terminal dans un contexte IA headless. L'IA reçoit une erreur si elle essaie.
- La sortie envoyée à l'IA est tronquée (4 Ko stdout, 2 Ko stderr) pour ne pas saturer son contexte. La sortie complète reste disponible dans le journal si nécessaire.
- Les boutons multi-cibles obligent l'IA à préciser sur quelle machine exécuter. Si elle ne le fait pas, le serveur renvoie la liste des cibles valides et lui demande de clarifier.

---

## Sécurité

Le serveur MCP utilise le **transport stdio** — quand un client (Claude Desktop, Cursor, …) le lance directement, il s'exécute en tant que sous-processus communiquant uniquement via stdin/stdout. Aucun port réseau n'est ouvert, et seul le processus qui l'a lancé peut communiquer avec lui.

Quand vous utilisez **mcpo** (Open WebUI), un port HTTP (8000) *est* ouvert sur la machine qui fait tourner mcpo. Assurez-vous que ce port n'est pas exposé à des réseaux non fiables — gardez-le sur votre réseau local, derrière votre pare-feu.

!!! warning
    Par défaut, l'accès MCP permet seulement à votre IA de **lire** votre configuration et d'envoyer des commandes dans **📥 Commandes reçues** — elle ne peut ni créer, ni modifier, ni supprimer de boutons. Les **modifications directes** et l'**exécution** des boutons sont deux cases à cocher séparées dans **Préférences → IA** (toutes deux désactivées par défaut) — voir [Autoriser l'IA à exécuter des boutons](#allowing-ai-to-run-buttons).
