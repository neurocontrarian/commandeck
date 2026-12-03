---
description: "Your AI writes the command, your phone runs it. Commandeck puts each command your AI suggests on your phone, where you read it and tap Run — nothing to copy, nothing runs on its own."
---

# Let Your AI Send Commands to Your Phone

You ask your AI how to fix something on your NAS. It answers with a command. Then the hunt begins: copy it, open a terminal, connect to the server, paste, hope nothing got cut. And next month, when you need that command again, it is buried somewhere in an old chat.

With Commandeck, the AI **sends the command straight to your phone**. You read it there, tap **Run**, and see the result. If it is worth keeping, one tap turns it into a button.

- **Nothing runs on its own.** Every command waits until you have read it and tapped Run.
- **Nothing goes through the internet or our servers.** Commands travel through a folder on your own NAS or server.
- **The AI only sees a result when you send it.** After a run, you decide whether to tap *Send the result to the AI*.


This is what we call **[Buttons prepared by your AI](../with-your-ai.md)**. One rule: if you don't understand a command, ask your AI to explain it — *does it only read, or does it change something?* — before you tap Run.

!!! tip "No Android phone? Review them on your computer"
    Since version 2.5.4 the same commands also wait in Commandeck **on your computer**: an amber strip appears at the top of the window (*1 command received — review*), or open **☰ menu → Commands received**. You read the command and what the AI says it does, pick the machine, then click **Run**, **Keep as a button** or **Delete** — and after a run, **Send the result to the AI** if you want it to see the output. Nothing to set up: without a sync folder, they wait on this computer (version 2.5.6+). By default your AI cannot add or change buttons itself — you keep the ones you want; to let it, tick **Allow AI to directly edit buttons, machines and packs** in **Preferences → AI**. See [AI Integration (MCP)](../pro/mcp.md).

![Commandeck on Android showing a command waiting for review](../assets/android-preview.png)

---

## What you need

1. **Commandeck Pro on your computer** — Windows, Mac or Linux. The [14-day free trial](../pro.md) includes everything.
2. **Commandeck on your Android phone** — see [Android](../android-beta.md).
3. **An AI app installed on that same computer that can use tools.** Claude Desktop connects in one click (below). So far it has been tested with Claude Desktop and Claude Code. Other apps that support "MCP" tools, such as Cursor, should work too but have not been tested yet — that is coming. Their setup is on the [AI Integration](../pro/mcp.md) page.
4. **A NAS or home server that stays on**, already added as a machine in Commandeck. That is where the commands wait for your phone.

!!! warning "AI in a web browser cannot do this"
    ChatGPT, Gemini or Claude used **in a web browser or as a phone app** cannot reach Commandeck: they run on someone else's computer, not yours. You need an AI app installed on your own computer.

Your phone and your NAS must be on the same network — your home Wi-Fi, or your own VPN when you are away.

---

## Step 1 — Choose where commands wait

On your computer: **☰ menu → Preferences → Sync** tab → **Machine**: choose your NAS. Leave **Folder** as it is.

That folder on your NAS is the meeting point: the AI drops commands there, your phone picks them up.

## Step 2 — Connect Claude Desktop

Open Claude Desktop at least once beforehand (it creates its settings file on first launch). Then, on your computer: **☰ menu → Preferences → AI** tab → **Connect to Claude Desktop**.

Then **quit Claude Desktop completely** (on Windows: right-click its icon next to the clock → Quit) and open it again. Commandeck now appears in its list of tools. Your other tools in Claude Desktop are left untouched: Commandeck only adds one entry named *commandeck* to Claude Desktop's settings file, and keeps a copy of the previous file next to it (`.bak`).

Using another AI app? Follow the [AI Integration](../pro/mcp.md) page instead, then come back to step 3.

## Step 3 — Link your phone (one QR code)

1. On your computer: **☰ menu → Preferences → Backup** tab → **Send to my phone…** A QR code appears.
2. On your phone (same Wi-Fi): **⚙ Settings → Sync → Scan the code**.
3. Check what arrives — your machines, your buttons, the sync folder — and tap **Continue**.
4. Open each new machine on the phone to add its password or SSH key: these never travel in a code.

The phone now says **Linked to** your NAS, and a **↻** button appears at the top of your buttons.

!!! tip "Windows asks about the network?"
    The first time, Windows may ask whether Commandeck can use the network. Allow it on **private networks**, or the phone cannot reach the code.

---

## Using it

**Ask your AI**, in plain words:

> With Commandeck, send to my phone a command that shows how much space is left on my NAS.

**On your phone**, tap **↻** (or the orange **1 command received — review** strip). Each command shows its name, the AI's explanation, a badge saying whether it **only reads** or **changes something**, the exact command and the machine it will run on. The newest is at the top.

For each one, choose:

| Button | What it does |
|--------|--------------|
| **Run** | Runs it now and shows the result. The command stays in the list. |
| **Keep as a button** | Adds it to your buttons for next time. It will ask before running. |
| **Delete** | Removes it. |

**On the result screen:**

- **Run again** runs the same command once more on the same machine.
- **Send the result to the AI** sends what you see back to your AI. Then ask it: *"Read the result I just sent you."* It can explain an error or suggest the next step — and send that step to your phone too.

---

## If you lose your phone

The QR code gave your phone a key to the sync folder on your NAS. Treat it like that account's password: if the phone is lost or sold, remove its access.

On your computer: **☰ menu → Preferences → Sync → Show linked phones**, then remove the one you no longer use.

---

**Related:** [AI Integration (MCP)](../pro/mcp.md) lists everything your AI can do in Commandeck. [SSH & Multi-machine](../pro/ssh.md) explains how to add your NAS as a machine.
