---
description: "Botones preparados por tu IA: la app de IA de tu ordenador envía cada comando a tu teléfono, lo lees y tocas Ejecutar. Nada se ejecuta sin ti, y la IA nunca llega a tus máquinas."
---

# Botones preparados por tu IA

**Tu IA prepara el comando. Tú pulsas el botón.**

Ya le preguntas a una IA cómo arreglar cosas en tu NAS o servidor doméstico. Hasta ahora, su respuesta era el comienzo de una tarea pesada: copiar el comando, abrir una terminal, conectarte, pegar y cruzar los dedos. Con Commandeck, la app de IA de tu ordenador **envía el comando directamente a tu teléfono**. Lo lees, tocas **Ejecutar** y ves el resultado. ¿Vale la pena guardarlo? Un toque más y se convierte en un botón que encontrarás el mes que viene.

Brilla cuando la máquina está en otro sitio: el NAS del sótano, el PC multimedia bajo la tele, la Raspberry Pi del garaje. Tu teléfono se convierte en el mando, y la IA prepara lo que va en él.

!!! tip "¿Sin teléfono Android? Revísalos en el ordenador"
    Desde la versión 2.5.4, los mismos comandos también esperan en Commandeck **en tu ordenador**: aparece una franja ámbar arriba de la ventana (*1 comando recibido — revisar*), o abre **menú ☰ → Comandos recibidos**. Lees el comando y lo que la IA dice que hace, eliges la máquina y pulsas **Ejecutar**, **Guardar como botón** o **Borrar**; tras ejecutarlo, **Enviar el resultado a la IA** si quieres que vea la salida. Nada que configurar: sin carpeta de sincronización, esperan en este ordenador (versión 2.5.6 o posterior). Por defecto tu IA no puede añadir ni cambiar botones por sí misma: tú guardas los que quieras; para permitírselo, marca **Permitir que la IA edite directamente botones, máquinas y packs** en **Preferencias → IA**. Ver [Integración con IA (MCP)](pro/mcp.md).

![Commandeck en Android mostrando un comando preparado por tu IA](assets/android-preview.png)

---

## Cómo funciona

1. **Pides** a la app de IA de tu ordenador, con tus palabras: *«Con Commandeck, envía a mi teléfono un comando que muestre cuánto espacio queda en mi NAS.»*
2. **Prepara el comando** y lo deja en una carpeta de tu propio NAS, con una frase que explica lo que hace.
3. **Tu teléfono lo muestra** en *Comandos recibidos*: el nombre, la explicación, si **solo lee** o **cambia algo**, el comando exacto y la máquina donde se ejecutará.
4. **Tú decides**: **Ejecutar**, **Guardar como botón** o **Eliminar**.
5. **¿Atascado?** En la pantalla del resultado, toca **Enviar el resultado a la IA** y pídele que lo lea. Puede explicar un error y enviarte el siguiente paso.

---

## Tú mantienes el control

- **Nada se ejecuta sin ti.** Cada comando espera a que lo leas y toques Ejecutar. La IA no puede encadenar comandos sola, de noche, mientras no estás.
- **La IA nunca llega a tus máquinas.** Escribe en una carpeta de tu NAS; solo tu teléfono se conecta a tus máquinas. Sin nube ni servidores nuestros de por medio.
- **Tú eliges lo que ve.** Un resultado solo vuelve a la IA si tocas *Enviar el resultado a la IA*.

!!! warning "No ejecutes lo que no entiendes"
    Tocar Ejecutar en un comando que no entiendes es el mismo riesgo que dejar que la IA lo ejecute. Antes de tocar, pregunta a tu IA: *«Explica este comando con palabras sencillas. ¿Solo lee, o cambia algo?»* Si la respuesta te preocupa, elimínalo.

---

## Qué necesitas

- **Commandeck Pro en tu ordenador** (Windows, Mac o Linux) — la [prueba gratuita de 14 días](pro.md) lo incluye todo.
- **Commandeck en tu teléfono Android** — en fase de pruebas: consulta [Android](android-beta.md) para participar.
- **Una app de IA instalada en ese ordenador que pueda usar herramientas**, como Claude Desktop (se conecta con un clic). Probado por ahora con Claude Desktop y Claude Code; las demás apps de IA compatibles con herramientas «MCP» aún no se han probado — llegará. Una IA usada en un navegador o como app del teléfono no puede hacerlo.
- **Un NAS o servidor doméstico siempre encendido**, añadido como máquina en Commandeck.

**Configúralo:** [Tu IA envía los comandos a tu teléfono](how-to/ai-to-phone.md) — tres pasos, unos diez minutos.

---

## Buenas primeras peticiones

> Con Commandeck, envía a mi teléfono un comando que muestre qué disco está casi lleno.

> Jellyfin va lento esta noche. Con Commandeck, envíame un comando que muestre qué está usando el procesador de mi NAS.

> Con Commandeck, envíame un comando que liste los contenedores detenidos.

**Ver también:** [Integración IA (MCP)](pro/mcp.md) enumera todo lo que tu IA puede hacer en Commandeck, incluido crear botones directamente en tu ordenador.
