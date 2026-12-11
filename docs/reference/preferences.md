# Preferences

!!! note "On Android"
    This page describes the computer app. On the phone, the **Settings** screen holds the
    language, appearance, button theme and size, command timeout, *Confirm before running*, which
    categories are shown, saved variable values and backups. *This computer*, *Desktop
    Integration*, *Allow MCP access* and *License* exist only on the computer — the Android app is
    bought on Google Play and has no license key.

Open Preferences from the hamburger menu or with `Ctrl+,`.

Settings are saved immediately when you change them — there is no Save button.

---

## General

![Preferences — General](../assets/preferences-general.png)

### Language

Selects the interface language. Commandeck supports 12 languages:

| Code | Language |
|------|----------|
| System | Follow your desktop locale (default) |
| en | English |
| fr | French |
| de | German |
| es | Spanish |
| it | Italian |
| pt | Portuguese |
| ru | Russian |
| ko | Korean |
| ja | Japanese |
| zh | Chinese (Simplified) |
| ar | Arabic |
| hi | Hindi |

!!! note
    A language change takes effect after restarting Commandeck. A toast notification reminds you.

### Command timeout

The maximum time (in seconds) to wait for a command to finish before cancelling it. Default: **30 seconds**.

Increase this for commands that are expected to take a long time (large file copies, system updates). Decrease it to fail fast on unreachable machines.

### Button grid layout

There is no "buttons per row" setting — the grid reflows automatically to fit the window width. Resize the window for more or fewer columns (down to a single column). To change how big the tiles are, use **Button size** under [Button Appearance](#button-appearance).

### Confirm before running by default

When enabled, the **Confirm before running** toggle in the Button Editor is pre-checked for every new button you create.

Does not affect existing buttons.

### This computer

*Linux and macOS.* The administrator (sudo) password of **your account on this computer**. Only local buttons that need administrator rights use it — a *Run as* other than you, or a command that fails for lack of rights, which Commandeck then runs once more as administrator. Type it and click **Save**; **Remove** deletes it. It stays in your system's keychain, never in a config file or a backup.

Without it, those buttons fail with a message saying where to add it; everything else works as before. In **Open in terminal** mode you still type the password in the terminal window.

---

## Button Appearance

![Preferences — Button Appearance](../assets/preferences-appearance.png)

### Button size

Sets the size of all button tiles globally.

| Size | Tile dimensions | Icon size |
|------|----------------|-----------|
| Small | 80 × 80 px | 20 px |
| Medium | 120 × 120 px | 32 px |
| Large | 160 × 160 px | 48 px |

### Button theme

!!! tip "Pro feature"
    Button themes require [Commandeck Pro](../pro.md). On the free tier this is locked to **Modern** (the default).

Applies a visual style to all button tiles. See [Themes](../pro/themes.md) for a full description and screenshots of each option.

| Theme | Style |
|-------|-------|
| Modern | Neutral tiles that follow light/dark, button color on a pastille behind the icon (default) |
| Bold | Solid colored tiles with strong contrast |
| Phone | Compact flat tiles, reminiscent of a dial pad |
| Neon | Dark background with glowing accent borders |
| Retro | Terminal-inspired monochrome with scanlines |

---

## Desktop Integration

![Preferences — Desktop Integration](../assets/preferences-desktop.png)

### Always on top

When enabled, the Commandeck window floats above all other windows.

- **Windows, macOS, and Linux/X11** — works out of the box, no extra dependency.
- **Linux/Wayland** — the Wayland protocol does not let an application force itself on top, so the option is disabled with an explanation. (Most X11 sessions, including the default on Linux Mint, are unaffected.)

!!! tip "Keeping Commandeck on top on Wayland"
    Even when the in-app toggle is disabled, you can still pin the window: **right-click the window's title bar and choose _Always on Top_**. Your desktop's window manager provides this and is allowed to do it. Alternatively, log in to an **X11 / "Xorg"** session at the login screen, where Commandeck's own toggle works normally.

This setting is also accessible from the hamburger menu as a quick toggle.

### Launch at login

When enabled, Commandeck starts automatically when you log in to your desktop. This writes a `.desktop` file to `~/.config/autostart/commandeck.desktop`.

Disabling it removes the autostart file.

### Terminal

Some buttons open a **terminal window** for interactive tools (like `btop` or `htop`). Commandeck auto-detects your terminal, but if your distribution ships an unusual one, you can choose it here.

- **Automatic (detect)** — the default; Commandeck uses the first installed terminal it recognises, and honours the `$TERMINAL` environment variable if set.
- **_(a specific terminal)_** — the list shows the terminals found installed on your system. You can also type the command of any other terminal.

---

## AI *(Pro)*

![Preferences — AI](../assets/preferences-mcp.png)

Everything about AI apps (Claude Desktop, Claude Code, Cursor…) lives in this tab. See [AI Integration (MCP)](../pro/mcp.md) for the setup.

### Allow MCP access

Turns on the built-in MCP (Model Context Protocol) server. An AI app connected to it can **read** your buttons, machines and packs and **send you commands to review** in **📥 Commands received**. Off by default.

### Allow AI execution

Lets the AI run the buttons on which you ticked *Allow AI to run this button* (in the button editor). Off by default; see [Allowing AI to run buttons](../pro/mcp.md#allowing-ai-to-run-buttons).

### Direct edits

**Allow AI to directly edit buttons, machines and packs** — off by default. Without it the AI cannot create, change or delete anything: it proposes, you decide. With it, every button the AI creates still asks before it runs. After changing this, restart your AI app so it sees the change.

### Connect to Claude Desktop

Adds Commandeck to Claude Desktop's settings in one click (a copy of the previous file is kept). Open Claude Desktop once before, then restart it after connecting.

### Connect to Antigravity (Gemini)

Same thing for Google Antigravity: adds Commandeck to its settings file (`~/.gemini/config/mcp_config.json`, shared by its app, IDE and command line) and keeps a copy of the previous file. Restart Antigravity after connecting.

---

## Backup *(Pro)* { #backup }

Files you keep yourself: **Export…** / **Import…** for **Buttons**, **Machines** and **Variables** (saved values). Passwords and SSH keys are never included. An import always shows what it contains before anything changes.

**Reset to default buttons** brings back the default buttons; a copy of yours is kept first.

To link your phone or pass buttons between devices, use the **Sync** tab instead.

---

## Sync *(Pro)* { #sync }

Lets your devices meet in **one shared folder** on one of your own machines — ideally your NAS or home server — reached over SSH. Nothing goes through the internet or our servers. The box at the top tells you where things stand.

| What | How it travels |
|---|---|
| Commands your AI prepares (**📥 Commands received**) | On their own, to every device that uses the same folder |
| Buttons | When you link a phone (QR code) or another computer (code); after that, only by hand: **Send buttons…** on one device, **Get buttons** on the other |
| Machines, buttons, saved values, folder access for a new device | Once, with a QR code (phone) or a transfer code (another computer) |
| Passwords, SSH keys | Never |

1. **Shared folder** — **Machine that holds the folder**: choose your NAS, then **Test**. *Off (this computer only)* is enough if you use only this computer: your AI's commands already reach **📥 Commands received** here. *This computer* (Linux and macOS only, advanced) is the folder of the account Commandeck runs under, for a phone that connects to this computer over SSH; another account on the same computer reaches it like any machine, with a machine card in that account's name. **Advanced: folder** holds the folder's name — the same on every device.
2. **Copy your setup to another device** — once per device: it receives your machines, your buttons and access to the shared folder, without retyping anything (same network). Under **Send from here to:**, **Phone (QR code)…** for a phone on the same Wi-Fi ([how-to](../how-to/ai-to-phone.md)), or **Another computer (code)…**, which shows a code here; on the other computer, under **Receive another computer's setup here:**, click **Enter the code shown on the other computer…**, paste it, check what arrived, then **Apply** (machines without their passwords, buttons through the usual import choice, saved values and the shared folder). Paste the code straight into the other computer — never in a message, an email or to an AI: it also opens your shared folder. You can also add the same machine, with the same account, there and choose it in its own **Sync** tab. Under **Devices with access to the shared folder**, **Show linked devices** lists each device by name with the date it was linked (an older access, made before devices were named, shows *Device linked on …*); remove a lost or sold one.
3. **Exchange buttons via the shared folder** — **Send buttons…** lets you tick all of them, a category or a few; it replaces the copy waiting in the shared folder. **Get buttons** shows that copy before importing it: **Import and update existing** (the default) adds the new buttons and takes the changes made on the other device, **Add new, keep existing** changes nothing else, and **Replace all (deletes yours)** is offered only for a full copy — never for a selection.

---

## Categories

![Preferences — Categories](../assets/preferences-categories.png)

Lists all categories that currently exist in your button configuration. Each row has a toggle:

- **Enabled** — the category appears in the header-bar category dropdown and its buttons appear in the grid
- **Disabled** — the category and its buttons are hidden from the grid (but not deleted)

This is the way to restore a category after hiding it with right-click → **Hide category**.

The list updates automatically as you add or remove categories.

---

## Saved "Run as" *(Pro)*

Manage them from the hamburger menu → **Saved "Run as"**. Each one combines:

- **Profile name** — a short descriptive label (e.g. `As www-data in /var/www`)
- **Run as** — the target user: current user (no sudo), root, or a custom username
- **Working directory** — the directory to `cd` into before running the command

A saved "Run as" holds **no password**: `sudo` uses the administrator password of the [machine card](ssh-machines.md#administrator-password) (or [This computer](#this-computer) above).

Pick one on a button in the [Button Editor](button-editor.md#run-as) (**Run as** → **Saved: *name***). See [Saved "Run as"](execution-profiles.md).

!!! tip "Pro feature"
    Saved "Run as" require [Commandeck Pro](../pro.md).

---

## License

![Preferences — License](../assets/preferences-license.png)

Manages your Commandeck Pro license.

!!! note "Free edition"
    In the free edition this tab explains that Pro is a separate download with a 14-day trial, and offers **Download Commandeck Pro** (the newest Pro build for your system) and a button to buy a license. A key can only be activated in the Pro edition.

### Activating

1. Purchase a license at [commandeck pro page](../pro.md)
2. Paste your license key in the field
3. Click **Activate Pro**

An internet connection is required for the initial activation.

### Active license display

When a valid license is active, this section shows:

- **License type** — Pro (one-time purchase)
- **Activation count** — e.g. *1 / 3*
- **Status** — Active

### Deactivating

Click **Deactivate license** to remove the Pro license from this device. Free tier limits apply immediately.

Nothing is deleted. Your buttons stay — local buttons are unlimited on the free tier. Only Pro-only features lock until you reactivate: SSH machines stop running (their buttons remain but can't execute remotely), custom themes revert to the default, and backup/restore and the MCP server become unavailable.
