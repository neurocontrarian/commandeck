# Use Case: Drive Commandeck from a local AI

!!! tip "Pro feature"
    AI integration (MCP) requires [Commandeck Pro](../pro.md).

🔰 **The idea:** instead of looking up or writing commands by hand, you *ask* an AI assistant — "send me a command that restarts Nginx on my server" — and it drops the command into **📥 Commands received** for you to review, run, and keep as a button (or, if you enable direct edits, add straight to your grid). The AI can read your buttons, machines and profiles, and works with cloud assistants like Claude **and** with a fully local model running on your own hardware.

This page walks the local-model path end to end with **Open WebUI** + a local LLM (e.g. Llama, Gemma). For the full client matrix and options, see the [AI Integration reference](../pro/mcp.md).

## Why local?

A local model keeps everything on your machine — your buttons, commands, and server names never leave your network. Great for homelabs and privacy-conscious setups.

## Step by step

### 1. Turn on MCP access

**Preferences → AI → Allow MCP access.**

![Allow MCP access](../assets/preferences-mcp.png)

### 2. Launch the Commandeck MCP server

The server is built into the app. Run your Commandeck build with `--mcp-server`:

```bash
/path/to/Commandeck-Pro-VERSION-Linux-x86_64.AppImage --mcp-server
```

!!! warning "Run it as the user who uses Commandeck"
    The server reads the buttons of **whoever launches it**. Launch it from a terminal logged in as your normal desktop user, or the AI will see the wrong (or empty) set of buttons.

### 3. Bridge to Open WebUI with mcpo

Open WebUI talks to tools over HTTP, so put the [mcpo](https://github.com/open-webui/mcpo) proxy in front:

```bash
mcpo --port 8000 -- /path/to/Commandeck-Pro-VERSION-Linux-x86_64.AppImage --mcp-server
```

Then in Open WebUI: **Admin Panel → Settings → Tools → +**, type **OpenAPI**, URL `http://<machine-ip>:8000`. If Open WebUI runs on a different box, use the IP of the machine running mcpo — not `localhost`.

### 4. Talk to your buttons

Start a chat, enable the **commandeck** tool, paste the [recommended system prompt](../pro/mcp.md#recommended-system-prompt), and try:

> *"List my buttons."*
> *"With Commandeck, send me a command that checks disk usage with `df -h`."*

The proposed command shows up in **📥 Commands received** (on this computer, or on any other device sharing your sync folder), where you review it, run it, and click **Keep as a button** if you want to save it. Prefer letting the AI add buttons straight to your grid? Tick **☰ menu → Preferences → AI → Allow AI to directly edit buttons, machines and packs** (off by default); new buttons then appear in Commandeck's grid by themselves a moment later, and each one asks before it runs.

⚙️ **Notes for power users**

- **Model matters.** The tool layer is model-independent, but tool-calling quality varies a lot. Instruction-tuned models work best; small local models often need the system prompt to call tools reliably.
- **Letting the AI *run* buttons** is a separate, three-gate opt-in (global toggle + per-button flag + optional confirmation). Off by default. See [Allowing AI to run buttons](../pro/mcp.md#allowing-ai-to-run-buttons).
- **Persisting the bridge:** a systemd user service keeps mcpo running across reboots — see the [MCP reference](../pro/mcp.md).
