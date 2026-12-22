---
title: Reiniciar Jellyfin o Plex en Linux o Docker (o en 1 clic)
description: "Reinicia Jellyfin o Plex en Ubuntu, Linux (systemctl) o Docker: comandos exactos arriba y cómo convertirlos en un botón de un clic con confirmación."
---

# Reiniciar Jellyfin o Plex en Linux o Docker (o en 1 clic)

Tu servidor multimedia dejó de responder en mitad de una película o dejó de detectar archivos nuevos, y la solución habitual es reiniciar el servicio. Aquí tienes los comandos exactos para **Ubuntu / Linux** y **Docker**, seguidos de cómo convertirlos en un botón de un clic para no volver a buscarlos.

## Los comandos de reinicio (Ubuntu / Linux y Docker)

En la mayoría de servidores domésticos, el comando de reinicio es uno de estos:

| Servidor | Comando |
|----------|---------|
| **Jellyfin (Ubuntu / Linux — `systemd`)** | `sudo systemctl restart jellyfin` |
| **Plex (Ubuntu / Linux — `systemd`)** | `sudo systemctl restart plexmediaserver` |
| **Jellyfin (Docker)** | `docker restart jellyfin` |
| **Plex (Docker)** | `docker restart plex` |

Si montaste el servidor con la ayuda de un asistente de IA, este es el comando que te dio. ¿Cansado de volver a buscarlo en una conversación antigua tres meses después? Commandeck (Windows, Mac y Linux) convierte ese comando en un botón que pulsas una vez, con el resultado en una ventana.

![Cuadrícula de Commandeck con los botones rojos «Reiniciar Jellyfin» y «Reiniciar Plex» junto a Escanear biblioteca, Registros de Jellyfin y Espacio en disco](../assets/howto-restart-media.png)

!!! tip "Ya existe un conjunto preparado para Jellyfin"
    Esta página crea un botón a mano, que es la mejor manera de aprender. Si usas Jellyfin y
    quieres los otros trece — por qué se entrecorta, qué le llena el disco, qué registro
    mirar — instala el pack:
    [Mantener Jellyfin en forma sin aprender Docker](../use-cases/jellyfin.md).

---

## Crear el botón

Clic derecho en la cuadrícula → **Nuevo botón** (o pulsa `Ctrl+N`) y rellena:

| Campo | Valor |
|-------|-------|
| Etiqueta | `Reiniciar Jellyfin` |
| Comando | `sudo systemctl restart jellyfin` |
| Modo de ejecución | `Silencioso` |
| Confirmar antes de ejecutar | **Activado** |
| Color | `#e01b24` (rojo: avisa de que «esto reinicia algo») |
| Descripción emergente | `Reiniciar el servidor multimedia Jellyfin` |

**Confirmar antes de ejecutar** es la red de seguridad: muestra un «¿seguro?» para que nunca reinicies el servidor por accidente mientras alguien está viendo algo.

Con eso basta para un servidor que corre **en este mismo ordenador**. Pulsas el botón, confirmas y listo.

---

## Ejecutarlo en otra máquina (tu NAS o mini-PC)

Casi todo el mundo tiene Jellyfin o Plex en un equipo aparte — un NAS, una Raspberry Pi, un mini-PC — y no en el portátil de cada día. Commandeck puede llegar a esa máquina por SSH y ejecutar allí el botón, de modo que reinicias tu servidor multimedia **desde el escritorio en el que estás sentado**.

Añades el servidor una vez (su dirección y tu usuario) y apuntas el botón hacia él. A partir de ahí es el mismo clic único.

!!! tip "Esta parte es Pro"
    Controlar otra máquina por SSH es una función de [Commandeck Pro](../pro.md): **29 $ una sola vez, tuyo para siempre, con 14 días de prueba gratis y sin tarjeta**. La versión gratuita ejecuta botones en tu propio ordenador. Consulta [Máquinas SSH](../reference/ssh-machines.md) para configurarlo.

---

## Por qué esto gana a abrir una terminal

- **Nada que recordar.** El comando exacto vive en el botón, no en tu cabeza ni en una conversación vieja con una IA.
- **Ninguna errata en un comando delicado.** Haces clic; no reescribes `systemctl` a las once de la noche.
- **Una confirmación** evita los reinicios accidentales.
- **Privado por diseño.** Commandeck no tiene cuenta, ni nube, ni telemetría. El comando va directamente de tu ordenador a tu servidor y a ningún otro sitio.

Una vez que el botón existe, la próxima vez que Jellyfin se ponga tonto lo arreglas en un clic: sin terminal y sin buscar nada.

---

**Relacionado:** ¿montando un servidor entero? La guía [Gestión de un servidor doméstico](../use-cases/home-server.md) recorre paso a paso el SSH y una cuadrícula completa. ¿Nuevo en Commandeck? Empieza por la [Guía para principiantes](../use-cases/beginner.md).
