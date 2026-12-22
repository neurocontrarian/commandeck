---
description: "Activa SSH en tu Synology, Raspberry Pi, Proxmox o servidor doméstico y conéctalo a Commandeck en cinco minutos, sin abrir una terminal."
---

# Conectar tu NAS o servidor doméstico por primera vez

Para lanzar botones en tu NAS, Raspberry Pi o servidor desde Windows o Mac, Commandeck se conecta por **SSH**. No hace falta instalar nada en el servidor: SSH ya viene incluido, solo hay que activarlo una vez.

---

## Paso 1 — Activar SSH en tu máquina

- **NAS Synology:** abre DSM → **Panel de control → Terminal y SNMP** → marca **Habilitar el servicio SSH** → **Aplicar**.
- **Raspberry Pi:** abre **Configuración de Raspberry Pi → Interfaces** → activa **SSH**.
- **Proxmox / Unraid:** SSH suele venir activado por defecto.
- **Mini-PC Ubuntu / Debian:** si aún no responde, instala `openssh-server` una sola vez (`sudo apt install openssh-server`).

---

## Paso 2 — Encontrar su dirección IP

Tu máquina tiene una dirección local en tu red (normalmente `192.168.…` o `10.0.…`).

- **Desde Commandeck:** **Menú ☰ → Administrar máquinas → Detectar** para detectar tus dispositivos automáticamente.
- **O en tu router / panel del NAS:** en Synology es la misma dirección que usas en el navegador para abrir DSM, sin `:5000`.

---

## Paso 3 — Añadir la máquina en Commandeck

1. Abre **Menú ☰ → Administrar máquinas → Añadir máquina**.
2. Completa **Nombre**, **Host / IP**, **Usuario SSH** y elige **Contraseña** (se guarda en el almacén de contraseñas de tu sistema, nunca en texto plano).
3. En **Probar conexión**, pulsa **Probar** y luego **Guardar**.

![Añadir un servidor doméstico en Commandeck](../assets/machine-dialog.png)

---

## Paso 4 — Instalar un pack gratuito y probar un botón

Abre **Menú ☰ → Paquetes de botones**, instala **Home Server Starter** (o Jellyfin, Plex, Immich, Home Assistant) y selecciona tu máquina. Pulsa **Prueba de Internet**: tu mando ya está listo.

Más detalles sobre claves SSH y varias máquinas en [SSH y multimáquina](../pro/ssh.md).
