---
description: "Your AI writes the command, Commandeck lets you review and run it — on your computer, another PC, or your Android phone (in testing). Nothing to copy, nothing runs on its own."
---

# Let Your AI Send Commands to Commandeck

You ask your AI how to fix something on your NAS or server. It answers with a command. Then the hunt begins: copy it, open a terminal, connect, paste, hope nothing got cut. And next month, when you need that command again, it is buried somewhere in an old chat.

With Commandeck, your AI **sends the command straight into Commandeck** — on this computer right away, and optionally on any other computer or your Android phone *(currently in closed testing)* where Commandeck is installed. You read it, click or tap **Run**, and see the result. If it is worth keeping, one more click turns it into a button.

- **Nothing runs on its own.** Every command waits until you have read it and pressed Run.
- **Your buttons stay yours.** By default the AI cannot add, edit, or delete your buttons — it only sends proposals for review.
- **Nothing goes through the internet or our servers.** Commands wait locally on this computer, or in a folder on your own NAS when shared across devices.
- **The AI only sees a result when you send it.** After a run, you decide whether to click or tap *Send the result to the AI*.

This is what we call **[Buttons prepared by your AI](../with-your-ai.md)**. One rule: if you don't understand a command, ask your AI to explain it — *does it only read, or does it change something?* — before you press Run.

![Commandeck showing a command waiting for review](../assets/android-preview.png)

---

## What you need

1. **Commandeck Pro on your computer** — Windows, macOS Apple Silicon, or Linux. The [14-day free trial](../pro.md) includes everything.
2. **An AI app installed on that same computer that can use tools.** Claude Desktop and Google Antigravity (Gemini) connect in one click (below). So far it has been tested with Claude Desktop and Claude Code. Other apps that support "MCP" tools, such as Cursor, should work too but have not been tested yet — that is coming. Their setup is on the [AI Integration](../pro/mcp.md) page.
3. **Optional — to receive commands on other devices too:**
   - **A NAS or home server that stays on**, already added as a machine in Commandeck (used as the shared sync folder).
   - **Commandeck on another computer** (Windows, macOS Apple Silicon, or Linux) and/or **Commandeck on your Android phone** — *currently in closed testing: see [Android](../android-beta.md)*.

!!! warning "AI in a web browser cannot do this"
    ChatGPT, Gemini or Claude used **in a web browser or as a phone app** cannot reach Commandeck: they run on someone else's computer, not yours. You need an AI app installed on your own computer.

---

## Step 1 — Connect your AI app

- **Claude Desktop:** open it at least once beforehand (it creates its settings file on first launch). In Commandeck: **☰ menu → Preferences → AI** tab → **Connect to Claude Desktop**, then **quit Claude Desktop completely** (on Windows: right-click its icon next to the clock → Quit) and open it again.
- **Google Antigravity (Gemini):** in Commandeck: **☰ menu → Preferences → AI** tab → **Connect to Antigravity (Gemini)**, then restart Antigravity (or restart Commandeck in its MCP Servers list).

In both cases, your other tools are left untouched: Commandeck only adds one entry named *commandeck* to the app's settings file, and keeps a copy of the previous file next to it (`.bak`).

Using another AI app? Follow the [AI Integration](../pro/mcp.md) page instead.

!!! tip "Using Commandeck on this computer only? You're done"
    Without a sync folder configured, commands wait locally on this computer and show up right away in **📥 Commands received** (button in the top toolbar, **☰ menu → Commands received**, or the amber strip at the top of the window). Jump straight to **Using it** below — Steps 2 and 3 are only needed if you also want commands to appear on other devices.

---

## Step 2 *(optional)* — Share with other computers or a phone

To receive the same AI-prepared commands on another computer (Windows, Mac, Linux) or on your Android phone, pick a shared sync folder on your NAS:

On your computer: **☰ menu → Preferences → Sync** tab → **Machine that holds the folder**: choose your NAS, then click **Test**.

That folder on your NAS is the meeting point: your AI drops commands there, and every Commandeck install pointed at that same NAS folder picks them up (on your home network, or your own VPN when you are away).

- **On another computer:** copy your setup in one go with **Another computer (code)…** on the first computer and **Enter the code shown on the other computer…** on the second (in **Preferences → Sync**), or add the same NAS by hand and pick it in **Preferences → Sync**.
- **On an Android phone *(in testing)*:** continue with Step 3 below.

---

## Step 3 *(optional — Android, in testing)* — Link your phone (one QR code)

1. On your computer: **☰ menu → Preferences → Sync** tab → **Phone (QR code)…** A QR code appears.
2. On your phone (same Wi-Fi): **⚙ Settings → Sync → Scan the code**.
3. Check what arrives — your machines, your buttons, the sync folder — and tap **Continue**.
4. Open each new machine on the phone to add its password or SSH key: these never travel in a code.

The phone now says **Linked to** your NAS, and a **↻** button appears at the top of your buttons.

!!! tip "Windows asks about the network?"
    The first time, Windows may ask whether Commandeck can use the network. Allow it on **private networks**, or the phone cannot reach the code.

---

## Using it

**Ask your AI**, in plain words:

> With Commandeck, send me a command that shows how much space is left on my NAS.

**Open Commands received:**

- **On your computer:** click the **📥** button in the top toolbar, the amber **1 command received — review** strip, or **☰ menu → Commands received**.
- **On your Android phone *(in testing)*:** tap **↻** or the amber **1 command received — review** strip.

Each command shows its name, the AI's explanation, a badge saying whether it **only reads** or **changes something**, an explicit warning if it runs as **administrator (`root`)** or another account, a **⏱ Can run up to N min** badge when the AI set a longer time limit (up to 10 min), the exact command (folded under **▸ The command · N lines** — tap or click to open it, since some scripts are long), and the machine it will run on. The newest is at the top.

For each one, choose:

| Button | What it does |
|--------|--------------|
| **Run** | Runs it now and shows the result. The command stays in the list. |
| **Keep as a button** | Adds it to your buttons for next time (confirmation stays on). If the AI fixed a button you already kept, the card says *Keeping it replaces your button “X” (same place, still on ...).* and updates it in place instead of creating a duplicate. *(On another device — your phone or another computer — this works only for buttons copied there with Sync; otherwise the card announces a new button.)* |
| **Delete** | Removes it. |

**Long scripts arrive as steps.** A single command is limited to 8,000 characters (some SSH servers refuse longer ones). When your AI needs more, it sends the script in numbered steps that show up as **one card**: each step with its own explanation, and one **Run all N steps** button that runs them in order and **stops at the first step that fails**. While a step is missing, the card says so and cannot be run. *(Desktop 2.5.8 and newer; Android 1.0.45 and newer.)*

**On the result screen:**

- **Send the result to the AI** sends what you see back to your AI. Then ask it: *"Read the result I just sent you."* It can explain an error or suggest the next step — and send that step to Commandeck too.
- The same **Send the result to the AI** appears on the result of your own buttons too, not only on commands the AI sent. Ask it: *"Read the result of my Disk button."*
- If a command hits its time limit, the top of the screen shows **⏱ Stopped after N s: the time limit was reached. What it printed until then is below.** — you still keep the partial output and can send it to your AI.
- On Android, **A− / A+** adjusts the text size, **Keep columns / Wrap lines** switches wide tables between horizontal scrolling and wrapped lines.
- **Run again** runs the same command once more on the same machine and shows the new result in the same window (phone and computer).

!!! tip "Share buttons you kept with your other devices"
    Whenever you keep or improve buttons on one device, open **Preferences → Sync** (or **⚙ Settings → Sync** on Android) and use **Send buttons…** to drop a whole category or a selection of buttons into the shared folder, then use **Get buttons** on the other device (you see them before they are imported).

---

## If you lose your phone

The QR code gave your phone a key to the sync folder on your NAS. Treat it like that account's password: if the phone is lost or sold, remove its access.

On your computer: **☰ menu → Preferences → Sync → Show linked devices**, then remove the one you no longer use.

---

**Related:** [AI Integration (MCP)](../pro/mcp.md) lists everything your AI can do in Commandeck. [SSH & Multi-machine](../pro/ssh.md) explains how to add your NAS as a machine.
