# Caso de uso: pilotar Commandeck desde una IA local

!!! tip "Función Pro"
    La integración con IA (MCP) requiere [Commandeck Pro](../pro.md).

🔰 **La idea:** en lugar de buscar o escribir comandos a mano, se lo *pides* a un asistente de IA — «envíame un comando para reiniciar Nginx en mi servidor» — y deja el comando en **📥 Comandos recibidos** para que lo revises, lo ejecutes y lo guardes como botón (o, si activas los cambios directos, lo añada directamente a tu cuadrícula). La IA puede leer tus botones, tus máquinas y tus perfiles, y funciona con asistentes en la nube como Claude **y** con un modelo totalmente local que corra en tu propio equipo.

Esta página recorre el camino del modelo local de principio a fin con **Open WebUI** y un modelo local (por ejemplo Llama o Gemma). Para la lista completa de clientes y opciones, consulta la [referencia de integración con IA](../pro/mcp.md).

## ¿Por qué local?

Un modelo local mantiene todo dentro de tu máquina: tus botones, tus comandos y los nombres de tus servidores nunca salen de tu red. Ideal para un homelab y para quien cuida su privacidad.

## Paso a paso

### 1. Activa el acceso MCP

**Preferencias → IA → Permitir el acceso MCP.**

![Permitir el acceso MCP](../assets/preferences-mcp.png)

### 2. Arranca el servidor MCP de Commandeck

El servidor va incluido en la aplicación. Ejecuta tu Commandeck con `--mcp-server`:

```bash
/ruta/a/Commandeck-Pro-VERSION-Linux-x86_64.AppImage --mcp-server
```

!!! warning "Ejecútalo con el usuario que usa Commandeck"
    El servidor lee los botones de **quien lo arranca**. Lánzalo desde una terminal abierta con tu usuario habitual de escritorio, o la IA verá el conjunto de botones equivocado (o vacío).

### 3. Haz de puente hacia Open WebUI con mcpo

Open WebUI habla con las herramientas por HTTP, así que pon delante el proxy [mcpo](https://github.com/open-webui/mcpo):

```bash
mcpo --port 8000 -- /ruta/a/Commandeck-Pro-VERSION-Linux-x86_64.AppImage --mcp-server
```

Después, en Open WebUI: **Panel de administración → Ajustes → Herramientas → +**, tipo **OpenAPI**, URL `http://<ip-de-la-máquina>:8000`. Si Open WebUI corre en otro equipo, usa la IP de la máquina donde se ejecuta mcpo, no `localhost`.

### 4. Habla con tus botones

Abre una conversación, activa la herramienta **commandeck**, pega el [mensaje de sistema recomendado](../pro/mcp.md#recommended-system-prompt) y prueba con:

> *«Enumera mis botones.»*
> *«Con Commandeck, envíame un comando que compruebe el espacio en disco con `df -h`.»*

El comando propuesto aparece en **📥 Comandos recibidos** (en este ordenador, o en cualquier otro dispositivo que comparta tu carpeta de sincronización), donde lo revisas, lo ejecutas y pulsas **Guardar como botón** si quieres conservarlo. ¿Prefieres dejar que la IA añada botones directamente a la cuadrícula? Marca **menú ☰ → Preferencias → IA → Permitir que la IA edite directamente botones, máquinas y packs** (desmarcada por defecto); los botones nuevos aparecen entonces solos en la cuadrícula un momento después, y cada uno pide confirmación antes de ejecutarse.

⚙️ **Notas para usuarios avanzados**

- **El modelo importa.** La capa de herramientas no depende del modelo, pero la calidad de las llamadas varía mucho. Los modelos ajustados a instrucciones funcionan mejor; los modelos locales pequeños suelen necesitar el mensaje de sistema para llamar a las herramientas de forma fiable.
- **Dejar que la IA *ejecute* botones** es un permiso aparte, con tres puertas (interruptor general + casilla por botón + confirmación opcional). Desactivado de fábrica. Consulta [Permitir que la IA ejecute botones](../pro/mcp.md#allowing-ai-to-run-buttons).
- **Mantener el puente activo:** un servicio de usuario de systemd conserva mcpo en marcha tras un reinicio; consulta la [referencia MCP](../pro/mcp.md).
