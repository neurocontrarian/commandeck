---
description: "Commandeck Pro llega a tus servidores por SSH, ejecuta un botón en varias máquinas a la vez y añade temas y copias. 29 $ una vez, para siempre. Prueba de 14 días."
---

# Commandeck Pro

Commandeck viene en dos ediciones: **Gratis** (solo ejecución local) y **Pro** (todas las funciones, con SSH e integración con IA).

## Gratis frente a Pro { #free-vs-pro }

| | Gratis | Pro |
|--|--------|-----|
| Ejecución local de comandos | Ilimitada | Ilimitada |
| Botones personalizados | Ilimitados | Ilimitados |
| Botones por defecto | Visibles, ejecutables, editables, eliminables | Igual |
| Variables de comando (`{{…}}`) y valores guardados | ✓ | ✓ |
| Máquinas SSH | — | Ilimitadas |
| Botones multimáquina | — | ✓ |
| Selección múltiple y acciones en grupo | — | ✓ |
| Temas de botones (Bold, Phone, Neon, Retro…) | — | ✓ |
| Tema CSS a medida | — | ✓ |
| «Ejecutar como» guardados | — | ✓ |
| Copia y restauración de la configuración | — | ✓ |
| Servidor MCP (integración con IA) | — | ✓ |
| Sincronización entre dispositivos — los comandos de tu IA en tu teléfono u otro PC (📥 Comandos recibidos), enlace de teléfono (código QR) u otro ordenador (código), intercambio selectivo de botones | — | ✓ |
| Ejecución de botones por la IA | — | ✓ |

!!! note
    Gratis y Pro son **descargas distintas**, no el mismo programa desbloqueado con una licencia. La versión gratuita no contiene funciones Pro.

!!! note "¿Y en Android?"
    La aplicación de Android se compra aparte, en Google Play. Por SSH hace todo lo de la columna
    Pro salvo la selección múltiple, el CSS personalizado y la integración con IA (MCP), y nunca
    ejecuta comandos en el propio móvil. Comparación completa:
    [¿Qué hace distinto la aplicación de Android?](faq.md#android-vs-computer)

## Precio

**29 $, pago único. Se compra una vez y es tuyo para siempre.** Sin suscripción y sin renovaciones: la versión que compras sigue funcionando de por vida, respaldada por nuestra [política de reembolso de 14 días](legal/refund.md). Una futura versión mayor (Commandeck 3) sería una compra aparte; todo lo que hayas comprado sigue siendo tuyo.

[Conseguir una licencia →](https://neurocontrarian.lemonsqueezy.com/checkout/buy/9c16845a-8ab6-4a36-b8da-9874d9d64f33){ .md-button .md-button--primary }

## Prueba gratuita de 14 días { #14-day-free-trial }

La versión Pro incluye una **prueba de 14 días** que empieza sola la primera vez que la abres. Sin clave, sin pago y sin pedirte el correo: todas las funciones Pro están disponibles de inmediato.

Durante toda la prueba, una franja en la ventana cuenta los días que quedan. Pasado el día 14, las funciones Pro quedan en solo lectura (en gris): tus botones, tus máquinas y tus ajustes **no se borran nunca**.

Para seguir usando Pro, activa una licencia en **Preferencias → Licencia**.

## Activar la licencia

1. Abre **Preferencias** (`Ctrl+,`)
2. Baja hasta la sección **Licencia**
3. Escribe el correo electrónico usado en la compra
4. Pega tu clave de licencia
5. Pulsa **Activar Pro**

Solo hace falta conexión a internet para la activación inicial. Después, Commandeck funciona perfectamente sin conexión: el uso diario no necesita red. Cuando estés en línea, vuelve a comprobar la licencia de vez en cuando en segundo plano; cuando no lo estés, simplemente sigue activa.

## Desactivar

Para quitar la licencia de un dispositivo: **Preferencias → Licencia → Desactivar la licencia**.

Así se libera una plaza de activación y puedes usar la misma clave en otro dispositivo. Tu licencia Pro permite hasta **3 activaciones simultáneas en ordenadores** (Linux, macOS, Windows) que uses personalmente; consulta [Licencia y dispositivos](pro/license-devices.md) para los detalles.

!!! note "Android es un producto aparte"
    La licencia de escritorio cubre **solo el escritorio** (Linux, macOS, Windows). La aplicación de Android es un producto aparte, disponible en Google Play con su propia facturación, y no está cubierta por la clave de escritorio.

Los límites de la versión gratuita se aplican en cuanto desactivas. Tus botones no se borran; las funciones Pro vuelven en cuanto reactivas.

## «Ejecutar como» guardados *(Pro)*

Guarda condiciones de ejecución reutilizables (un usuario de destino y una carpeta de trabajo) con un solo nombre.

Asigna un perfil a cualquier botón: al ejecutarse, el comando corre con el usuario indicado en la carpeta indicada, con la contraseña de administrador que aporta la ficha de la máquina, escrita una vez por máquina (sin que ninguna terminal la pida).

Los perfiles valen tanto para la ejecución local como para la remota (SSH), incluido el modo **Abrir en terminal**.

Gestiónalos desde el menú → **«Ejecutar como» guardados**.

---

## Copia y restauración *(Pro)*

Exporta e importa toda tu configuración desde **Preferencias**:

- **Copia de botones**: exporta tus botones a un archivo `.cdbackup` (solo los botones)
- **Copia de máquinas**: exporta las definiciones de máquinas SSH a un archivo `.cdmachines` (las claves privadas SSH nunca se incluyen)
- **Copia de variables**: exporta tus valores de comando guardados a un archivo `.cdvariables`

La restauración está en la misma sección de Preferencias. Al importar botones se fusionan con los que ya hay por defecto: los botones por defecto añadidos recientemente nunca se pierden.

---

## Integración con IA *(Pro)*

El servidor MCP permite que asistentes de IA como Claude, Cursor u Open WebUI lean tu configuración y te envíen comandos para revisar en **📥 Comandos recibidos** — en tu ordenador, otro PC o tu teléfono Android *(en pruebas)* — con opciones voluntarias para editar o ejecutar botones directamente. Consulta [Botones preparados por tu IA](with-your-ai.md) e [Integración con IA (MCP)](pro/mcp.md).
