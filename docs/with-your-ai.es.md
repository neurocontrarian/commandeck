---
description: "Botones preparados por tu IA: la app de IA de tu ordenador envía cada comando a Commandeck — en este ordenador, otro PC o tu teléfono Android (en pruebas). Lo lees y pulsas Ejecutar. Nada se ejecuta sin ti."
---

# Botones preparados por tu IA

**Tu IA prepara el comando. Tú pulsas el botón.**

Ya le preguntas a una IA cómo arreglar cosas en tu NAS o servidor doméstico. Hasta ahora, su respuesta era el comienzo de una tarea pesada: copiar el comando, abrir una terminal, conectarte, pegar y cruzar los dedos. Con Commandeck, la app de IA de tu ordenador **envía el comando directamente a Commandeck** — en este ordenador, en otro ordenador o en tu teléfono Android *(actualmente en pruebas cerradas)*. Lo lees, pulsas **Ejecutar** y ves el resultado. ¿Vale la pena guardarlo? Un clic más y se convierte en un botón que encontrarás el mes que viene.

- **En este ordenador:** funciona al instante, sin ninguna carpeta de sincronización que configurar — los comandos esperan en **📥 Comandos recibidos** (con una franja ámbar en la parte superior de la ventana).
- **En otro ordenador o en tu teléfono Android *(en pruebas)*:** elige una carpeta en tu propio NAS en **Preferencias → Sincronización**, y los mismos comandos aparecerán en cada dispositivo donde tengas Commandeck instalado.

![Commandeck mostrando un comando preparado por tu IA](assets/android-preview.png)

---

## Cómo funciona

1. **Pides** a la app de IA de tu ordenador, con tus palabras: *«Con Commandeck, envíame un comando que muestre cuánto espacio queda en mi NAS.»*
2. **Prepara el comando** y lo deja en tu bandeja de Commandeck — localmente en este ordenador, o en una carpeta de tu propio NAS si lo compartes con otros dispositivos — con una frase sencilla que explica lo que hace.
3. **Commandeck lo muestra** en **📥 Comandos recibidos** (en tu ordenador, en otro PC o en tu teléfono Android): el nombre, la explicación, una etiqueta que indica si **solo lee** o **cambia algo**, un aviso explícito si se ejecuta como **administrador (`root`)** u otra cuenta, el comando exacto (plegado — un clic para abrirlo) y la máquina donde se ejecutará. Una tarea larga puede durar hasta 10 minutos si la IA pide más tiempo, y un script largo llega en pasos numerados en una sola tarjeta, que se ejecutan en orden con un clic y se detienen en el primer paso que falla.
4. **Tú decides**: **Ejecutar**, **Guardar como botón** (guardado con confirmación activada — y si la IA mejoró un botón que ya habías guardado, guardarlo actualiza ese botón en su sitio en lugar de crear un duplicado) o **Eliminar**.
5. **¿Atascado?** En la pantalla del resultado, pulsa **Enviar el resultado a la IA** y pídele que lo lea. Puede explicar un error y enviarte el siguiente paso.

---

## Tú mantienes el control

- **Nada se ejecuta sin ti.** Cada comando espera a que lo leas y pulses Ejecutar. La IA no puede encadenar comandos sola, de noche, mientras no estás.
- **Tus botones siguen siendo tuyos.** Por defecto, tu IA no puede añadir, modificar ni eliminar ningún botón, máquina o pack — solo lee tu configuración y deja propuestas en **📥 Comandos recibidos**. *(Los cambios directos están desactivados por defecto y son opcionales en **Preferencias → IA**.)*
- **La IA nunca llega a tus máquinas.** Los comandos esperan en tu ordenador o en una carpeta de tu NAS; solo Commandeck se conecta a tus máquinas por SSH. Sin nube ni servidores nuestros de por medio.
- **Tú eliges lo que ve.** Un resultado solo vuelve a la IA si pulsas *Enviar el resultado a la IA*.

!!! warning "No ejecutes lo que no entiendes"
    Pulsar Ejecutar en un comando que no entiendes es el mismo riesgo que dejar que la IA lo ejecute. Antes de pulsar, pregunta a tu IA: *«Explica este comando con palabras sencillas. ¿Solo lee, o cambia algo?»* Si la respuesta te preocupa, elimínalo.

---

## Qué necesitas

- **Commandeck Pro en tu ordenador** (Windows, macOS Apple Silicon o Linux) — la [prueba gratuita de 14 días](pro.md) lo incluye todo.
- **Una app de IA instalada en ese ordenador que pueda usar herramientas**, como Claude Desktop o Google Antigravity (Gemini) — ambas se conectan con un clic en **Preferencias → IA**. Probado por ahora con Claude Desktop y Claude Code; las demás apps de IA compatibles con herramientas «MCP» aún no se han probado — llegará. Una IA usada en un navegador o como app del teléfono no puede hacerlo.
- **Opcional — para recibir comandos también en otros dispositivos:** un NAS o servidor doméstico siempre encendido (para la carpeta de sincronización compartida), además de Commandeck en tus otros ordenadores o en tu **teléfono Android** — *actualmente en pruebas cerradas: consulta [Android](android-beta.md) para participar*.

**Configúralo:** [Tu IA envía los comandos a Commandeck](how-to/ai-to-phone.md) — un clic en tu ordenador, más la configuración opcional multidispositivo / teléfono.

---

## Buenas primeras peticiones

> Con Commandeck, envíame un comando que muestre qué disco está casi lleno en mi NAS.

> Jellyfin va lento esta noche. Con Commandeck, envíame un comando que muestre qué está usando el procesador de mi NAS.

> Con Commandeck, envíame un comando que liste los contenedores detenidos.

**Ver también:** [Integración con IA (MCP)](pro/mcp.md) enumera todo lo que tu IA puede hacer en Commandeck, incluidas las opciones voluntarias de cambios directos y ejecución en **Preferencias → IA**.
