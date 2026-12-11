# Preferencias

!!! note "En Android"
    Esta página describe la aplicación de ordenador. En el móvil, la pantalla **Ajustes** reúne el
    idioma, la apariencia, el tema y el tamaño de los botones, el tiempo de espera, *Confirmar
    antes de ejecutar*, las categorías visibles, los valores de variables guardados y las copias
    de seguridad. *Este ordenador*, *Integración con el escritorio*, *Permitir el acceso MCP* y
    *Licencia* solo existen en el ordenador: la aplicación de Android se compra en Google Play y
    no tiene clave de licencia.

Abre las Preferencias desde el menú o con `Ctrl+,`.

Los ajustes se guardan en cuanto los cambias: no hay ningún botón de guardar.

---

## General

![Preferencias — General](../assets/preferences-general.png)

### Idioma

Elige el idioma de la interfaz. Commandeck habla 12 idiomas:

| Código | Idioma |
|--------|--------|
| Sistema | Sigue el idioma de tu escritorio (por defecto) |
| en | Inglés |
| fr | Francés |
| de | Alemán |
| es | Español |
| it | Italiano |
| pt | Portugués |
| ru | Ruso |
| ko | Coreano |
| ja | Japonés |
| zh | Chino (simplificado) |
| ar | Árabe |
| hi | Hindi |

!!! note
    El cambio de idioma se aplica al reiniciar Commandeck. Un aviso emergente te lo recuerda.

### Tiempo máximo de un comando

El tiempo máximo (en segundos) que se espera a que un comando termine antes de cancelarlo. Por defecto: **30 segundos**.

Súbelo para comandos que se sabe que tardan (copias de archivos grandes, actualizaciones del sistema). Bájalo para que falle rápido con máquinas inalcanzables.

### Disposición de la cuadrícula { #button-grid-layout }

No hay ningún ajuste de «botones por fila»: la cuadrícula se recoloca sola según el ancho de la ventana. Cambia el tamaño de la ventana para tener más o menos columnas (hasta una sola). Para cambiar el tamaño de las casillas, usa **Tamaño de botón**, en [Aspecto de los botones](#button-appearance).

### Confirmar antes de ejecutar, por defecto

Cuando está activado, la casilla **Confirmar antes de ejecutar** del editor de botones viene ya marcada en cada botón nuevo que crees.

No afecta a los botones que ya existen.

### Este ordenador

*Linux y macOS.* La contraseña de administrador (sudo) de **tu cuenta en este ordenador**. Solo la usan los botones locales que necesitan permisos de administrador: un *Ejecutar como* distinto de ti, o un comando que falla por falta de permisos y que Commandeck vuelve a ejecutar una vez como administrador. Escríbela y pulsa **Guardar**; **Quitar** la borra. Se queda en el llavero del sistema, nunca en un archivo de configuración ni en una copia de seguridad.

Sin ella, esos botones fallan con un mensaje que dice dónde añadirla; todo lo demás funciona igual que antes. En el modo **Abrir en terminal** sigues escribiendo la contraseña en la ventana de la terminal.

---

## Aspecto de los botones { #button-appearance }

![Preferencias — Aspecto de los botones](../assets/preferences-appearance.png)

### Tamaño de botón

Fija el tamaño de todas las casillas a la vez.

| Tamaño | Dimensiones de la casilla | Tamaño del icono |
|--------|---------------------------|------------------|
| Pequeño | 80 × 80 px | 20 px |
| Mediano | 120 × 120 px | 32 px |
| Grande | 160 × 160 px | 48 px |

### Tema de botones

!!! tip "Función Pro"
    Los temas de botones requieren [Commandeck Pro](../pro.md). En la versión gratuita se queda fijo en **Moderno** (el tema por defecto).

Aplica un estilo visual a todas las casillas. Consulta [Temas](../pro/themes.md) para ver una descripción completa y capturas de cada opción.

| Tema | Estilo |
|------|--------|
| Moderno | Casillas neutras que siguen el modo claro/oscuro, color del botón en una pastilla detrás del icono (por defecto) |
| Bold | Casillas de color sólido con mucho contraste |
| Phone | Casillas compactas y planas, con aire de teclado telefónico |
| Neon | Fondo oscuro con bordes luminosos de color |
| Retro | Monocromo inspirado en las terminales antiguas, con líneas de barrido |

---

## Integración con el escritorio

![Preferencias — Integración con el escritorio](../assets/preferences-desktop.png)

### Siempre visible

Cuando está activado, la ventana de Commandeck flota por encima de todas las demás.

- **Windows, macOS y Linux/X11**: funciona sin más, sin ninguna dependencia extra.
- **Linux/Wayland**: el protocolo Wayland no permite a una aplicación ponerse encima por su cuenta, así que la opción aparece desactivada con su explicación. (La mayoría de sesiones X11, incluida la que trae Linux Mint por defecto, no se ven afectadas.)

!!! tip "Mantener Commandeck arriba en Wayland"
    Aunque la opción de la aplicación esté desactivada, puedes fijar la ventana igualmente: **clic derecho en la barra de título de la ventana y elige _Siempre encima_**. Eso lo ofrece el gestor de ventanas de tu escritorio, que sí tiene permiso para hacerlo. Otra opción es iniciar sesión en una sesión **X11 / «Xorg»** desde la pantalla de acceso, donde la opción de Commandeck funciona con normalidad.

Este ajuste también está en el menú, como interruptor rápido.

### Arrancar al iniciar sesión

Cuando está activado, Commandeck se abre solo al iniciar sesión en tu escritorio. Esto escribe un archivo `.desktop` en `~/.config/autostart/commandeck.desktop`.

Al desactivarlo se borra ese archivo.

### Terminal

Algunos botones abren una **ventana de terminal** para herramientas interactivas (como `btop` o `htop`). Commandeck detecta tu terminal automáticamente, pero si tu distribución trae una poco común puedes elegirla aquí.

- **Automático (detectar)**: la opción por defecto; Commandeck usa la primera terminal instalada que reconoce, y respeta la variable de entorno `$TERMINAL` si está definida.
- **_(una terminal concreta)_**: la lista muestra las terminales que encuentra instaladas en tu sistema. También puedes escribir el comando de cualquier otra.

---

## IA *(Pro)*

![Preferencias — IA](../assets/preferences-mcp.png)

Todo lo relativo a las apps de IA (Claude Desktop, Claude Code, Cursor…) está en esta pestaña. Consulta [Integración con IA (MCP)](../pro/mcp.md) para la configuración.

### Permitir el acceso MCP

Activa el servidor MCP (Model Context Protocol) integrado. Una app de IA conectada a él puede **leer** tus botones, máquinas y packs y **enviarte comandos para revisar** en **📥 Comandos recibidos**. Desactivado por defecto.

### Permitir la ejecución por la IA

Permite que la IA ejecute los botones en los que marcaste *Permitir que la IA ejecute este botón* (en el editor de botones). Desactivado por defecto; consulta [Permitir que la IA ejecute botones](../pro/mcp.md#allowing-ai-to-run-buttons).

### Cambios directos

**Permitir que la IA edite directamente botones, máquinas y packs**: desmarcado por defecto. Sin él, la IA no puede crear, cambiar ni borrar nada: propone y tú decides. Con él, cada botón que crea la IA sigue pidiendo confirmación antes de ejecutarse. Tras cambiarlo, reinicia tu app de IA para que lo vea.

### Conectar con Claude Desktop

Añade Commandeck a los ajustes de Claude Desktop con un clic (se guarda una copia del archivo anterior). Abre Claude Desktop una vez antes y reinícialo después de conectar.


### Conectar con Antigravity (Gemini)

Lo mismo para Google Antigravity: añade Commandeck a su archivo de ajustes (`~/.gemini/config/mcp_config.json`, común a su aplicación, su IDE y su línea de comandos) y guarda una copia del archivo anterior. Reinicia Antigravity después de conectar.

---

## Copia de seguridad *(Pro)* { #backup }

Archivos que guardas tú: **Exportar…** / **Importar…** para **Botones**, **Máquinas** y **Variables** (valores guardados). Las contraseñas y claves SSH nunca se incluyen. Una importación siempre muestra su contenido antes de cambiar nada.

**Restablecer a los botones predeterminados** recupera los botones de fábrica; antes se guarda una copia de los tuyos.

Para vincular tu teléfono o pasar botones entre dispositivos, usa la pestaña **Sincronización**.

---

## Sincronización *(Pro)* { #sync }

Tus dispositivos se encuentran en **una sola carpeta compartida** en una de tus máquinas — idealmente tu NAS o servidor doméstico — accesible por SSH. Nada pasa por Internet ni por nuestros servidores. El recuadro de arriba indica en qué punto estás.

| Qué | Cómo viaja |
|---|---|
| Comandos que prepara tu IA (**📥 Comandos recibidos**) | Solos, a cada dispositivo que usa la misma carpeta |
| Botones | Al vincular un teléfono (código QR) u otro ordenador (código); después, solo a mano: **Enviar botones…** en un dispositivo, **Obtener botones** en el otro |
| Máquinas, botones, valores guardados, acceso a la carpeta para un dispositivo nuevo | Una vez, con el código QR (teléfono) o el código de enlace (otro ordenador) |
| Contraseñas, claves SSH | Nunca |

1. **Carpeta compartida** — **Máquina que contiene la carpeta**: elige tu NAS y pulsa **Probar**. *Desactivada (solo este ordenador)* basta si solo usas este ordenador: los comandos de tu IA ya llegan aquí a **📥 Comandos recibidos**. *Este ordenador* (solo Linux y macOS, avanzado) es la carpeta de la cuenta con la que se ejecuta Commandeck, para un teléfono que se conecta a este ordenador por SSH; otra cuenta del mismo ordenador llega a ella como a cualquier máquina, con una ficha de máquina a nombre de esa cuenta. **Avanzado: carpeta** contiene el nombre de la carpeta, el mismo en cada dispositivo.
2. **Copiar tu configuración a otro dispositivo** — una sola vez por dispositivo: recibe tus máquinas, tus botones y el acceso a la carpeta compartida, sin volver a escribir nada (misma red). En **Enviar desde aquí a:**, **Teléfono (código QR)…** para un teléfono en la misma Wi-Fi ([guía](../how-to/ai-to-phone.md)), u **Otro ordenador (código)…**, que muestra aquí un código; en el otro ordenador, en **Recibir aquí la configuración de otro ordenador:**, haz clic en **Introducir el código que muestra el otro ordenador…**, pégalo, revisa lo que llegó y pulsa **Aplicar** (las máquinas sin sus contraseñas, los botones con la elección de importación habitual, los valores guardados y la carpeta compartida). Pega el código directamente en el otro ordenador, nunca en un mensaje, un correo o a una IA: también abre tu carpeta compartida. También puedes añadir allí la misma máquina, con la misma cuenta, y elegirla en su propia pestaña **Sincronización**. En **Dispositivos con acceso a la carpeta compartida**, **Mostrar dispositivos vinculados** lista cada dispositivo por su nombre, con la fecha de vinculación (un acceso más antiguo, creado antes de que los dispositivos tuvieran nombre, aparece como *Dispositivo vinculado el …*); quita uno perdido o vendido.
3. **Intercambiar botones mediante la carpeta compartida** — **Enviar botones…** te deja marcar todos los botones, una categoría o solo algunos; el envío sustituye la copia que espera en la carpeta compartida. **Obtener botones** muestra esa copia antes de importarla: **Importar y actualizar los existentes** (la opción por defecto) añade los botones nuevos y aplica los cambios hechos en el otro dispositivo, **Añadir sin tocar los existentes** no cambia nada más, y **Reemplazar todo (borra los suyos)** solo se ofrece para una copia completa, nunca para una selección.

---

## Categorías

![Preferencias — Categorías](../assets/preferences-categories.png)

Enumera todas las categorías que existen ahora mismo en tu configuración de botones. Cada fila tiene un interruptor:

- **Activada**: la categoría aparece en el desplegable de la barra superior y sus botones se ven en la cuadrícula
- **Desactivada**: la categoría y sus botones se esconden de la cuadrícula (pero no se borran)

Es la forma de recuperar una categoría después de esconderla con clic derecho → **Ocultar la categoría**.

La lista se actualiza sola a medida que añades o quitas categorías.

---

## «Ejecutar como» guardados *(Pro)*

Gestiónalos desde el menú → **«Ejecutar como» guardados**. Cada uno reúne:

- **Nombre del perfil**: una etiqueta corta y descriptiva (por ejemplo, `Como www-data en /var/www`)
- **Ejecutar como**: el usuario de destino: tu usuario actual (sin sudo), root o un nombre de usuario concreto
- **Carpeta de trabajo**: la carpeta a la que ir con `cd` antes de ejecutar el comando

Un «Ejecutar como» guardado **no contiene ninguna contraseña**: `sudo` usa la contraseña de administrador de la [ficha de la máquina](ssh-machines.md#contrasena-de-administrador) (o de [Este ordenador](#este-ordenador), más arriba).

Elige uno en un botón desde el [editor de botones](button-editor.md#ejecutar-como) (**Ejecutar como** → **Guardado: *nombre***). Consulta [«Ejecutar como» guardados](execution-profiles.md).

!!! tip "Función Pro"
    Los «Ejecutar como» guardados requieren [Commandeck Pro](../pro.md).

---

## Licencia

![Preferencias — Licencia](../assets/preferences-license.png)

Gestiona tu licencia de Commandeck Pro.

!!! note "Edición gratuita"
    En la edición gratuita, esta pestaña explica que Pro es una descarga aparte con 14 días de prueba, y ofrece **Descargar Commandeck Pro** (la versión Pro más reciente para tu sistema) y un botón para comprar una licencia. Una clave solo se puede activar en la edición Pro.

### Activar

1. Compra una licencia en la [página de Commandeck Pro](../pro.md)
2. Pega tu clave de licencia en el campo
3. Pulsa **Activar Pro**

Para la activación inicial hace falta conexión a internet.

### Datos de la licencia activa

Cuando hay una licencia válida activa, esta sección muestra:

- **Tipo de licencia**: Pro (pago único)
- **Número de activaciones**: por ejemplo, *1 / 3*
- **Estado**: activa

### Desactivar

Pulsa **Desactivar la licencia** para quitar la licencia Pro de este dispositivo. Los límites de la versión gratuita se aplican de inmediato.

No se borra nada. Tus botones se quedan: los botones locales son ilimitados en la versión gratuita. Solo se bloquean las funciones exclusivas de Pro: las máquinas SSH dejan de ejecutarse (sus botones siguen ahí, pero no pueden lanzarse en remoto), los temas propios vuelven al de por defecto, y la copia de seguridad y el servidor MCP dejan de estar disponibles.
