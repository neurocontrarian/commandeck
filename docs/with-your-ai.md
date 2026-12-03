---
description: "Buttons prepared by your AI: the AI app on your computer sends each command to your phone, you read it and tap Run. Nothing runs without you, and the AI never reaches your machines."
---

# Buttons Prepared by Your AI

**Your AI prepares the command. You press the button.**

You already ask an AI how to fix things on your NAS or home server. Until now, its answer was the start of a chore: copy the command, open a terminal, connect, paste, hope. With Commandeck, the AI app on your computer **sends the command straight to your phone**. You read it, tap **Run**, and see the result. Worth keeping? One more tap turns it into a button you will find again next month.

It shines when the machine is somewhere else: the NAS in the basement, the media PC under the TV, the Raspberry Pi in the garage. Your phone becomes the remote, and the AI prepares what goes on it.

!!! tip "No Android phone? Review them on your computer"
    Since version 2.5.4 the same commands also wait in Commandeck **on your computer**: an amber strip appears at the top of the window (*1 command received — review*), or open **☰ menu → Commands received**. You read the command and what the AI says it does, pick the machine, then click **Run**, **Keep as a button** or **Delete** — and after a run, **Send the result to the AI** if you want it to see the output. Nothing to set up: without a sync folder, they wait on this computer (version 2.5.6+). By default your AI cannot add or change buttons itself — you keep the ones you want; to let it, tick **Allow AI to directly edit buttons, machines and packs** in **Preferences → AI**. See [AI Integration (MCP)](pro/mcp.md).

![Commandeck on Android showing a command prepared by your AI](assets/android-preview.png)

---

## How it works

1. **You ask** the AI app on your computer, in plain words: *"With Commandeck, send to my phone a command that shows how much space is left on my NAS."*
2. **It prepares the command** and drops it in a folder on your own NAS, with one sentence explaining what it does.
3. **Your phone shows it** under *Commands received*: the name, the explanation, whether it **only reads** or **changes something**, the exact command and the machine it will run on.
4. **You decide**: **Run**, **Keep as a button**, or **Delete**.
5. **Stuck?** On the result screen, tap **Send the result to the AI** and ask it to read it. It can explain an error and send you the next step.

---

## You stay in control

- **Nothing runs without you.** Every command waits until you have read it and tapped Run. The AI cannot chain commands on its own, at night, while you are away.
- **The AI never reaches your machines.** It writes to a folder on your NAS; only your phone connects to your machines. No cloud, no server of ours in between.
- **You choose what it sees.** A result goes back to the AI only when you tap *Send the result to the AI*.

!!! warning "Don't run what you don't understand"
    Tapping Run on a command you don't understand is the same risk as letting the AI run it. Before you tap, ask your AI: *"Explain this command in plain words. Does it only read, or does it change something?"* If the answer worries you, delete it.

---

## What you need

- **Commandeck Pro on your computer** (Windows, Mac or Linux) — the [14-day free trial](pro.md) includes everything.
- **Commandeck on your Android phone** — currently in testing: see [Android](android-beta.md) to join.
- **An AI app installed on that computer that can use tools**, such as Claude Desktop (connects in one click). Tested so far with Claude Desktop and Claude Code; other AI apps that support "MCP" tools have not been tested yet — that is coming. AI used in a web browser or as a phone app cannot do this.
- **A NAS or home server that stays on**, added as a machine in Commandeck.

**Set it up:** [Let your AI send commands to your phone](how-to/ai-to-phone.md) — three steps, about ten minutes.

---

## Good first requests

> With Commandeck, send to my phone a command that shows which disk is almost full.

> Jellyfin is slow tonight. With Commandeck, send me a command that shows what is using the processor on my NAS.

> With Commandeck, send me a command that lists the containers that are stopped.

**Related:** [AI Integration (MCP)](pro/mcp.md) lists everything your AI can do in Commandeck, including creating buttons on your computer directly.
