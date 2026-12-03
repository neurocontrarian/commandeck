---
description: "Instala Commandeck en Windows, macOS o Linux paso a paso, incluida la versión de Microsoft Store y los avisos del primer arranque."
---

# Instalación

Commandeck funciona en **Windows, macOS y Linux**. La
**[página de descarga](download.md)** tiene siempre la versión más reciente para las tres:
guárdala en favoritos.

Todas las versiones **Pro** incluyen una **prueba gratuita de 14 días**: sin cuenta y sin
tarjeta. La prueba empieza sola en el primer arranque. Si quieres controlar un NAS, Raspberry Pi o servidor por SSH, elige **Pro**.

---

## Windows (10 / 11, 64 bits)

**Lo más sencillo (sin aviso de seguridad):** instala Commandeck Pro desde **[Microsoft Store](https://apps.microsoft.com/detail/9N2855D45P0Z)** — Windows lo instala y actualiza automáticamente, sin alerta de SmartScreen.

O descarga el instalador directo:

| Archivo | Cuándo usarlo |
|---------|---------------|
| `Commandeck-Pro-Windows-x64.exe` | Instalador **Pro** (SSH, multimáquina, temas, copias). Prueba de 14 días incluida. |
| `Commandeck-Windows-x64.exe` | **Gratis** — solo comandos en este PC (acceso directo en Inicio y desinstalador). |

Ejecuta el instalador. El `.exe` directo **todavía no está firmado digitalmente**, así que SmartScreen puede
avisarte: pulsa **Más información → Ejecutar de todas formas**.

---

## macOS (Apple Silicon)

| Archivo | Cuándo usarlo |
|---------|---------------|
| `Commandeck-Pro-macOS-AppleSilicon.dmg` | **Pro.** Prueba de 14 días incluida. |
| `Commandeck-macOS-AppleSilicon.dmg` | **Gratis** (solo comandos locales). |

Abre el `.dmg` y arrastra **Commandeck** sobre la carpeta **Aplicaciones**: suelta cuando la
carpeta se resalte. Después **expulsa el disco** que apareció en el escritorio: una app abierta
desde el propio `.dmg` no funcionará.

> **Los Mac con Intel todavía no son compatibles**: la versión es para Apple Silicon (M1 o
> posterior).

La aplicación **aún no está firmada digitalmente**, así que en el primer arranque macOS muestra
*«Apple no ha podido verificar si Commandeck contiene software malicioso»*. Hacen falta tres pasos:

1. Pulsa **OK**, nunca *Mover a la papelera*.
2. Abre **Ajustes del Sistema → Privacidad y seguridad** y baja hasta la sección *Seguridad*:
   una línea *«Commandeck» se ha bloqueado* ofrece **Abrir igualmente**. Púlsala y confirma con
   Touch ID o tu contraseña. Esa línea solo aparece justo después de intentar abrir la app.
3. **Vuelve a abrir Commandeck.** Reaparece el mismo aviso, pero esta vez con un botón más:
   **Abrir igualmente**. Púlsalo. Es la última vez que lo verás.

> A partir de macOS 15, hacer clic derecho sobre la app → *Abrir* ya no funciona con apps sin
> firmar. Los Ajustes del Sistema son el único camino.

Si el botón no aparece, lo mismo desde el Terminal:

```bash
xattr -dr com.apple.quarantine /Applications/Commandeck.app
```

---

## Linux (AppImage)

Un solo archivo, sin instalación. Descárgalo, hazlo ejecutable y ábrelo. El AppImage es
**autónomo**: lleva todo incluido dentro, así que no hay nada más que instalar en el sistema.

| Archivo | Cuándo usarlo |
|---------|---------------|
| `Commandeck-Pro-Linux-x86_64.AppImage` | **Pro — Intel/AMD.** Prueba de 14 días incluida. |
| `Commandeck-Pro-Linux-ARM64.AppImage` | **Pro — ARM64** (Raspberry Pi 4+, servidor ARM, VM Apple Silicon). Prueba de 14 días incluida. |
| `Commandeck-Linux-x86_64.AppImage` | **Gratis — Intel/AMD** (solo local). |
| `Commandeck-Linux-ARM64.AppImage` | **Gratis — ARM64** (solo local). |

¿No sabes qué procesador tienes? Ejecuta `uname -m`: `x86_64` es Intel/AMD, `aarch64` es ARM.

```bash
chmod +x Commandeck-*.AppImage
./Commandeck-*.AppImage
```

Si tu distribución avisa de que falta el complemento de plataforma de Qt al arrancar,
instala `libxcb-cursor0`:

=== "Debian / Ubuntu / Linux Mint"

    ```bash
    sudo apt install libxcb-cursor0
    ```

=== "Fedora"

    ```bash
    sudo dnf install xcb-util-cursor
    ```

=== "Arch Linux"

    ```bash
    sudo pacman -S xcb-util-cursor
    ```

---

## Actualizar

Para actualizar, descarga el instalador más reciente desde la
[página de descarga](download.md) e
instálalo encima de la versión actual: tus botones y tus ajustes se conservan. En Windows, la versión de Microsoft Store se actualiza sola.
