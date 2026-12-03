---
description: "Tu IA escribe el comando, tu teléfono lo ejecuta. Commandeck deja cada comando que propone tu IA en tu teléfono: lo lees y tocas Ejecutar. Nada que copiar, nada se ejecuta solo."
---

# Tu IA envía los comandos a tu teléfono

Le preguntas a tu IA cómo arreglar algo en tu NAS. Te responde con un comando. Y empieza la tarea: copiarlo, abrir una terminal, conectarte al servidor, pegarlo y esperar que no se haya cortado nada. Y el mes siguiente, cuando lo necesitas otra vez, está enterrado en una conversación antigua.

Con Commandeck, la IA **envía el comando directamente a tu teléfono**. Lo lees, tocas **Ejecutar** y ves el resultado. Si vale la pena conservarlo, un toque lo convierte en un botón.

- **Nada se ejecuta solo.** Cada comando espera a que lo hayas leído y tocado Ejecutar.
- **Nada pasa por internet ni por nuestros servidores.** Los comandos viajan por una carpeta de tu propio NAS o servidor.
- **La IA solo ve un resultado si tú se lo envías.** Después de una ejecución, tú decides si tocas *Enviar el resultado a la IA*.


Es lo que llamamos **[Botones preparados por tu IA](../with-your-ai.md)**. Una regla: si no entiendes un comando, pide a tu IA que te lo explique — *¿solo lee, o cambia algo?* — antes de tocar Ejecutar.

!!! tip "¿Sin teléfono Android? Revísalos en el ordenador"
    Desde la versión 2.5.4, los mismos comandos también esperan en Commandeck **en tu ordenador**: aparece una franja ámbar arriba de la ventana (*1 comando recibido — revisar*), o abre **menú ☰ → Comandos recibidos**. Lees el comando y lo que la IA dice que hace, eliges la máquina y pulsas **Ejecutar**, **Guardar como botón** o **Borrar**; tras ejecutarlo, **Enviar el resultado a la IA** si quieres que vea la salida. Nada que configurar: sin carpeta de sincronización, esperan en este ordenador (versión 2.5.6 o posterior). Por defecto tu IA no puede añadir ni cambiar botones por sí misma: tú guardas los que quieras; para permitírselo, marca **Permitir que la IA edite directamente botones, máquinas y packs** en **Preferencias → IA**. Ver [Integración con IA (MCP)](../pro/mcp.md).

![Commandeck en Android mostrando un comando pendiente de revisar](../assets/android-preview.png)

---

## Lo que necesitas

1. **Commandeck Pro en tu ordenador** — Windows, Mac o Linux. La [prueba gratuita de 14 días](../pro.md) lo incluye todo.
2. **Commandeck en tu teléfono Android** — ver [Android](../android-beta.md).
3. **Una aplicación de IA instalada en ese mismo ordenador que sepa usar herramientas.** Claude Desktop se conecta con un clic (abajo). Por ahora está probado con Claude Desktop y Claude Code. Otras aplicaciones compatibles con herramientas «MCP», como Cursor, deberían funcionar también pero aún no se han probado — llegará. Su configuración está en la página [Integración con IA](../pro/mcp.md).
4. **Un NAS o servidor doméstico que siempre esté encendido**, ya añadido como máquina en Commandeck. Ahí esperan los comandos a tu teléfono.

!!! warning "Una IA en el navegador no puede hacerlo"
    ChatGPT, Gemini o Claude usados **en un navegador o como aplicación del teléfono** no pueden llegar a Commandeck: funcionan en el ordenador de otra persona, no en el tuyo. Necesitas una aplicación de IA instalada en tu propio ordenador.

Tu teléfono y tu NAS deben estar en la misma red — el Wi-Fi de casa, o tu propia VPN cuando estás fuera.

---

## Paso 1 — Elegir dónde esperan los comandos

En tu ordenador: **menú ☰ → Preferencias → pestaña Sincronización** → **Máquina**: elige tu NAS. Deja **Carpeta** como está.

Esa carpeta de tu NAS es el punto de encuentro: la IA deja ahí los comandos y tu teléfono los recoge.

## Paso 2 — Conectar Claude Desktop

Abre Claude Desktop al menos una vez antes (crea su archivo de ajustes en el primer inicio). Luego, en tu ordenador: **menú ☰ → Preferencias → pestaña IA** → **Conectar con Claude Desktop**.

Luego **cierra Claude Desktop por completo** (en Windows: clic derecho en su icono junto al reloj → Salir) y vuelve a abrirlo. Commandeck aparece ahora en su lista de herramientas. Tus demás herramientas de Claude Desktop no se tocan: Commandeck solo añade una entrada llamada *commandeck* al archivo de ajustes de Claude Desktop, y guarda una copia del archivo anterior al lado (`.bak`).

¿Usas otra aplicación de IA? Sigue la página [Integración con IA](../pro/mcp.md) y vuelve al paso 3.

## Paso 3 — Vincular tu teléfono (un código QR)

1. En tu ordenador: **menú ☰ → Preferencias → pestaña Copia de seguridad** → **Enviar a mi teléfono…** Aparece un código QR.
2. En tu teléfono (mismo Wi-Fi): **⚙ Ajustes → Sincronización → Escanear el código**.
3. Revisa lo que llega — tus máquinas, tus botones, la carpeta de sincronización — y toca **Continuar**.
4. Abre cada máquina nueva en el teléfono para añadir su contraseña o su clave SSH: nunca viajan en un código.

El teléfono indica entonces **Vinculado a** tu NAS, y aparece un botón **↻** encima de tus botones.

!!! tip "¿Windows pregunta por la red?"
    La primera vez, Windows puede preguntar si Commandeck puede usar la red. Permítelo en **redes privadas**, o el teléfono no podrá llegar al código.

---

## Cómo se usa

**Pídeselo a tu IA**, con tus palabras:

> Con Commandeck, envía a mi teléfono un comando que muestre cuánto espacio queda en mi NAS.

**En tu teléfono**, toca **↻** (o la franja naranja **1 comando recibido — revisar**). Cada comando muestra su nombre, la explicación de la IA, una etiqueta que dice si **solo lee** o **cambia algo**, el comando exacto y la máquina donde se ejecutará. El más reciente aparece arriba.

Para cada uno, elige:

| Botón | Qué hace |
|-------|----------|
| **Ejecutar** | Lo ejecuta ahora y muestra el resultado. El comando sigue en la lista. |
| **Guardar como botón** | Lo añade a tus botones para la próxima vez. Pedirá confirmación antes de ejecutarse. |
| **Eliminar** | Lo quita. |

**En la pantalla de resultado:**

- **Volver a ejecutar** ejecuta el mismo comando otra vez, en la misma máquina.
- **Enviar el resultado a la IA** le devuelve a tu IA lo que ves. Luego pídele: *«Lee el resultado que te acabo de enviar.»* Puede explicar un error o proponer el siguiente paso — y enviarlo también a tu teléfono.

---

## Si pierdes el teléfono

El código QR le dio a tu teléfono una clave de la carpeta de sincronización de tu NAS. Trátala como la contraseña de esa cuenta: si pierdes o vendes el teléfono, quítale el acceso.

En tu ordenador: **menú ☰ → Preferencias → Sincronización → Mostrar teléfonos vinculados**, y quita el que ya no uses.

---

**Ver también:** [Integración con IA (MCP)](../pro/mcp.md) enumera todo lo que tu IA puede hacer en Commandeck. [SSH y multimáquina](../pro/ssh.md) explica cómo añadir tu NAS como máquina.
