---
description: "Buttons prepared by your AI: the AI app on your computer sends each command to Commandeck — on this computer, another PC, or your Android phone (in testing). You read it and click Run. Nothing runs without you."
---

# Buttons Prepared by Your AI

**Your AI prepares the command. You press the button.**

You already ask an AI how to fix things on your NAS or home server. Until now, its answer was the start of a chore: copy the command, open a terminal, connect, paste, hope. With Commandeck, the AI app on your computer **sends the command straight into Commandeck** — on this computer, on another computer, or on your Android phone *(currently in closed testing)*. You read it, click or tap **Run**, and see the result. Worth keeping? One more click turns it into a button you will find again next month.

- **On this computer:** works out of the box with no sync folder to configure — commands wait in **📥 Commands received** (and an amber strip appears at the top of the window).
- **On another computer or your Android phone *(in testing)*:** pick a folder on your own NAS in **Preferences → Sync**, and the same commands show up on every device where Commandeck is installed.

![Commandeck showing a command prepared by your AI](assets/android-preview.png)

---

## How it works

1. **You ask** the AI app on your computer, in plain words: *"With Commandeck, send me a command that shows how much space is left on my NAS."*
2. **It prepares the command** and drops it into your Commandeck inbox — locally on this computer, or in a folder on your own NAS if you share it with other devices — along with a plain sentence explaining what it does.
3. **Commandeck shows it** in **📥 Commands received** (on your computer, another PC, or your Android phone): the name, the explanation, a badge saying whether it **reads only** or **changes something**, an explicit warning if it runs as **administrator (`root`)** or another account, the exact command (folded — one click to open it), and the machine it will run on. Longer tasks can run up to 10 minutes when the AI asks for more time, and a long script arrives as numbered steps on one card, run in order with one click, stopping at the first step that fails.
4. **You decide**: **Run**, **Keep as a button** (saved with confirmation on — and if the AI improved a button you already kept, keeping it updates that button in place instead of creating a duplicate), or **Delete**.
5. **Stuck?** On the result screen, click or tap **Send the result to the AI** and ask it to read it. It can explain an error and send you the next step.

---

## You stay in control

- **Nothing runs without you.** Every command waits until you have read it and pressed Run. The AI cannot chain commands on its own, at night, while you are away.
- **Your buttons stay yours.** By default, your AI cannot add, change, or delete any button, machine, or pack — it only reads your setup and sends proposals to **📥 Commands received**. *(Direct editing is off by default and opt-in in **Preferences → AI**.)*
- **The AI never reaches your machines.** Commands wait on your computer or in a folder on your own NAS; only Commandeck connects to your machines over SSH. No cloud, no server of ours in between.
- **You choose what it sees.** A result goes back to the AI only when you click or tap *Send the result to the AI*.

!!! warning "Don't run what you don't understand"
    Pressing Run on a command you don't understand is the same risk as letting the AI run it. Before you press Run, ask your AI: *"Explain this command in plain words. Does it only read, or does it change something?"* If the answer worries you, delete it.

---

## What you need

- **Commandeck Pro on your computer** (Windows, macOS Apple Silicon, or Linux) — the [14-day free trial](pro.md) includes everything.
- **An AI app installed on that computer that can use tools**, such as Claude Desktop or Google Antigravity (Gemini) — both connect in one click in **Preferences → AI**. Tested so far with Claude Desktop and Claude Code; other AI apps that support "MCP" tools have not been tested yet — that is coming. AI used in a web browser or as a phone app cannot do this.
- **Optional — to receive commands on other devices too:** a NAS or home server that stays on (for the shared sync folder), plus Commandeck on your other computer(s) or on your **Android phone** — *currently in closed testing: see [Android](android-beta.md) to join*.

**Set it up:** [Let your AI send commands to Commandeck](how-to/ai-to-phone.md) — one click on your computer, plus optional multi-device / phone setup.

---

## Good first requests

> With Commandeck, send me a command that shows which disk is almost full on my NAS.

> Jellyfin is slow tonight. With Commandeck, send me a command that shows what is using the processor on my NAS.

> With Commandeck, send me a command that lists the containers that are stopped.

**Related:** [AI Integration (MCP)](pro/mcp.md) lists everything your AI can do in Commandeck, including the optional direct-edit and execution settings in **Preferences → AI**.
