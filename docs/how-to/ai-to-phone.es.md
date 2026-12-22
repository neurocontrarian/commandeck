---
description: "Tu IA escribe el comando, Commandeck te deja revisarlo y ejecutarlo — en tu ordenador, otro PC o tu teléfono Android (en pruebas). Nada que copiar, nada se ejecuta solo."
---

# Tu IA envía los comandos a Commandeck

Le preguntas a tu IA cómo arreglar algo en tu NAS o servidor. Te responde con un comando. Y empieza la tarea: copiarlo, abrir una terminal, conectarte, pegarlo y esperar que no se haya cortado nada. Y el mes siguiente, cuando lo necesitas otra vez, está enterrado en una conversación antigua.

Con Commandeck, tu IA **envía el comando directamente a Commandeck** — al instante en este ordenador, y de forma opcional en cualquier otro ordenador o en tu teléfono Android *(actualmente en pruebas cerradas)* donde tengas Commandeck instalado. Lo lees, pulsas **Ejecutar** y ves el resultado. Si vale la pena conservarlo, un clic más lo convierte en un botón.

- **Nada se ejecuta solo.** Cada comando espera a que lo hayas leído y pulsado Ejecutar.
- **Tus botones siguen siendo tuyos.** Por defecto la IA no puede añadir, editar ni eliminar tus botones — solo envía propuestas para revisar.
- **Nada pasa por internet ni por nuestros servidores.** Los comandos esperan localmente en este ordenador, o en una carpeta de tu propio NAS si compartes entre varios dispositivos.
- **La IA solo ve un resultado si tú se lo envías.** Después de una ejecución, tú decides si pulsas *Enviar el resultado a la IA*.

Es lo que llamamos **[Botones preparados por tu IA](../with-your-ai.md)**. Una regla: si no entiendes un comando, pide a tu IA que te lo explique — *¿solo lee, o cambia algo?* — antes de pulsar Ejecutar.

![Commandeck mostrando un comando pendiente de revisar](../assets/android-preview.png)

---

## Lo que necesitas

1. **Commandeck Pro en tu ordenador** — Windows, macOS Apple Silicon o Linux. La [prueba gratuita de 14 días](../pro.md) lo incluye todo.
2. **Una aplicación de IA instalada en ese mismo ordenador que sepa usar herramientas.** Claude Desktop y Google Antigravity (Gemini) se conectan con un clic (abajo). Por ahora está probado con Claude Desktop y Claude Code. Otras aplicaciones compatibles con herramientas «MCP», como Cursor, deberían funcionar también pero aún no se han probado — llegará. Su configuración está en la página [Integración con IA](../pro/mcp.md).
3. **Opcional — para recibir comandos también en otros dispositivos:**
   - **Un NAS o servidor doméstico siempre encendido**, ya añadido como máquina en Commandeck (sirve como carpeta de sincronización compartida).
   - **Commandeck en otro ordenador** (Windows, macOS Apple Silicon o Linux) y/o **Commandeck en tu teléfono Android** — *actualmente en pruebas cerradas: ver [Android](../android-beta.md)*.

!!! warning "Una IA en el navegador no puede hacerlo"
    ChatGPT, Gemini o Claude usados **en un navegador o como aplicación del teléfono** no pueden llegar a Commandeck: funcionan en el ordenador de otra persona, no en el tuyo. Necesitas una aplicación de IA instalada en tu propio ordenador.

---

## Paso 1 — Conectar tu aplicación de IA

- **Claude Desktop:** ábrelo al menos una vez antes (crea su archivo de ajustes en el primer inicio). En Commandeck: **menú ☰ → Preferencias → pestaña IA** → **Conectar con Claude Desktop**, luego **cierra Claude Desktop por completo** (en Windows: clic derecho en su icono junto al reloj → Salir) y vuelve a abrirlo.
- **Google Antigravity (Gemini):** en Commandeck: **menú ☰ → Preferencias → pestaña IA** → **Conectar con Antigravity (Gemini)**, y luego reinicia Antigravity (o reinicia Commandeck en su lista de servidores MCP).

En ambos casos, tus demás herramientas no se tocan: Commandeck solo añade una entrada llamada *commandeck* al archivo de ajustes de la aplicación, y guarda una copia del archivo anterior al lado (`.bak`).

¿Usas otra aplicación de IA? Sigue la página [Integración con IA](../pro/mcp.md).

!!! tip "¿Usas Commandeck solo en este ordenador? Ya está listo"
    Sin carpeta de sincronización configurada, los comandos esperan localmente en este ordenador y aparecen enseguida en **📥 Comandos recibidos** (botón en la barra superior, **menú ☰ → Comandos recibidos**, o la franja ámbar). Pasa directamente a **Cómo se usa** — los pasos 2 y 3 solo hacen falta si también quieres recibir los comandos en otros dispositivos.

---

## Paso 2 *(opcional)* — Compartir con otros ordenadores o un teléfono

Para recibir los mismos comandos preparados por tu IA en otro ordenador (Windows, Mac, Linux) o en tu teléfono Android, elige una carpeta de sincronización compartida en tu NAS:

En tu ordenador: **menú ☰ → Preferencias → pestaña Sincronización** → **Máquina que contiene la carpeta**: elige tu NAS y pulsa **Probar**.

Esa carpeta de tu NAS es el punto de encuentro: tu IA deja ahí los comandos y cada instalación de Commandeck conectada a esa misma carpeta los recoge (en tu red doméstica, o por tu propia VPN cuando estás fuera).

- **En otro ordenador:** copia tu configuración de una vez con **Otro ordenador (código)…** en el primer ordenador y **Introducir el código que muestra el otro ordenador…** en el segundo (en **Preferencias → Sincronización**), o añade el mismo NAS a mano y elígelo en **Preferencias → Sincronización**.
- **En un teléfono Android *(en pruebas)*:** sigue con el paso 3 abajo.

---

## Paso 3 *(opcional — Android, en pruebas)* — Vincular tu teléfono (un código QR)

1. En tu ordenador: **menú ☰ → Preferencias → pestaña Sincronización** → **Teléfono (código QR)…** Aparece un código QR.
2. En tu teléfono (mismo Wi-Fi): **⚙ Ajustes → Sincronización → Escanear el código**.
3. Revisa lo que llega — tus máquinas, tus botones, la carpeta de sincronización — y toca **Continuar**.
4. Abre cada máquina nueva en el teléfono para añadir su contraseña o su clave SSH: nunca viajan en un código.

El teléfono indica entonces **Vinculado a** tu NAS, y aparece un botón **↻** encima de tus botones.

!!! tip "¿Windows pregunta por la red?"
    La primera vez, Windows puede preguntar si Commandeck puede usar la red. Permítelo en **redes privadas**, o el teléfono no podrá llegar al código.

---

## Cómo se usa

**Pídeselo a tu IA**, con tus palabras:

> Con Commandeck, envíame un comando que muestre cuánto espacio queda en mi NAS.

**Abre Comandos recibidos:**

- **En tu ordenador:** haz clic en el botón **📥** arriba a la derecha, en la franja ámbar **1 comando recibido — revisar**, o en **menú ☰ → Comandos recibidos**.
- **En tu teléfono Android *(en pruebas)*:** toca **↻** o la franja ámbar **1 comando recibido — revisar**.

Cada comando muestra su nombre, la explicación de la IA, una etiqueta que dice si **solo lee** o **cambia algo**, un aviso explícito si se ejecuta como **administrador (`root`)** u otra cuenta, una etiqueta **⏱ Puede durar hasta N min** cuando la IA ha pedido más tiempo (hasta 10 min), el comando exacto (plegado bajo **▸ El comando · N líneas** — toca o haz clic para abrirlo, porque algunos scripts son largos) y la máquina donde se ejecutará. El más reciente aparece arriba.

Para cada uno, elige:

| Botón | Qué hace |
|-------|----------|
| **Ejecutar** | Lo ejecuta ahora y muestra el resultado. El comando sigue en la lista. |
| **Guardar como botón** | Lo añade a tus botones para la próxima vez (con confirmación activada). Si la IA corrigió un botón que ya habías guardado, la tarjeta indica *Guardarlo reemplaza tu botón «X» (mismo sitio, sigue en ...).* y lo actualiza en su sitio en lugar de crear un duplicado. *(En otro dispositivo — tu teléfono u otro ordenador — esto solo funciona con los botones copiados mediante Sincronización; si no, la tarjeta anuncia un botón nuevo.)* |
| **Eliminar** | Lo quita. |

**Los scripts largos llegan por pasos.** Un comando está limitado a 8000 caracteres (algunos servidores SSH rechazan más). Cuando tu IA necesita más, envía el script en pasos numerados que aparecen en **una sola tarjeta**: cada paso con su explicación, y un único botón **Ejecutar los N pasos** que los ejecuta en orden y **se detiene en el primer paso que falla**. Mientras falte un paso, la tarjeta lo indica y no se puede ejecutar. *(Escritorio 2.5.8 o posterior; Android 1.0.45 o posterior.)*

**En la pantalla de resultado:**

- **Enviar el resultado a la IA** le devuelve a tu IA lo que ves. Luego pídele: *«Lee el resultado que te acabo de enviar.»* Puede explicar un error o proponer el siguiente paso — y enviarlo también a Commandeck.
- El mismo **Enviar el resultado a la IA** aparece también en el resultado de tus propios botones, no solo en los comandos que envió la IA. Pídele: *«Lee el resultado de mi botón Disco.»*
- Si un comando alcanza su límite de tiempo, arriba aparece **⏱ Detenido tras N s: se alcanzó el límite de tiempo. Lo que mostró hasta entonces está debajo.** — conservas la salida parcial y puedes enviarla a tu IA.
- En Android, **A− / A+** ajusta el tamaño del texto, **Mantener columnas / Ajustar líneas** alterna las tablas anchas entre desplazamiento horizontal y salto de línea.
- **Volver a ejecutar** ejecuta el mismo comando otra vez en la misma máquina y muestra el nuevo resultado en la misma ventana (teléfono y ordenador).

!!! tip "Comparte los botones que guardaste con tus otros dispositivos"
    Cada vez que guardes o mejores botones en un dispositivo, abre **Preferencias → Sincronización** (o **⚙ Ajustes → Sincronización** en Android) y usa **Enviar botones…** para dejar una categoría entera o una selección de botones en la carpeta compartida, y luego **Obtener botones** en el otro dispositivo (los ves antes de importarlos).

---

## Si pierdes el teléfono

El código QR le dio a tu teléfono una clave de la carpeta de sincronización de tu NAS. Trátala como la contraseña de esa cuenta: si pierdes o vendes el teléfono, quítale el acceso.

En tu ordenador: **menú ☰ → Preferencias → Sincronización → Mostrar dispositivos vinculados**, y quita el que ya no uses.

---

**Ver también:** [Integración con IA (MCP)](../pro/mcp.md) enumera todo lo que tu IA puede hacer en Commandeck. [SSH y multimáquina](../pro/ssh.md) explica cómo añadir tu NAS como máquina.
