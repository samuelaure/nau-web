# Instrucciones para el desarrollador — 9naŭ Connect

*Documento temporal de traspaso. Alcance: MVP funcional para lanzar en 2-3 días. No incluye login ni panel — esa parte se especifica en la sección 5, para desarrollo posterior.*

---

## Objetivo

Una persona se registra en `/connect`, elige su propio código de referido, y recibe de inmediato sus enlaces de referido listos para compartir. No requiere cuenta ni sesión.

## 1. Página de registro — `/connect`

Landing informativa del programa + formulario de registro en la misma página.

**Campos del formulario:**
- Nombre
- Apellido
- Email
- WhatsApp

**Selección de código de referido, en el mismo formulario:**
1. Al escribir nombre y apellido, sugerir automáticamente un código (slug simple: minúsculas, sin espacios ni tildes — ej. "Alex Rivera" → `alexrivera`).
2. El campo de código debe ser editable.
3. Verificar disponibilidad en tiempo real contra un endpoint de solo lectura (sin sesión). Si el código no está disponible, mostrar el aviso en el momento (ej. "este código ya está en uso, prueba otro").
4. Bloquear automáticamente estos códigos, tratándolos como no disponibles: `legal`, `contacto`, `connect`, `consulta`, `web`, `automatizacion`, `seo-local`, `migracion-de-plataforma`, `redes`, `mantenimiento`, `consultas`, `whitelabel`.

**Al enviar el formulario:**
- Guardar el registro (nombre, apellido, email, WhatsApp, código, comisión = 1/6 por defecto, estado de verificación = `sin verificar`) en una hoja de cálculo, Airtable o tabla equivalente. No requiere base de datos ni panel de administración.
- Enviar notificación a Zazŭ/Telegram etiquetada `[Connect]`.

**Copy de la página:**
- **Eyebrow:** 9naŭ Connect
- **Título:** Gana refiriendo lo que ya funciona
- **Subtítulo:** Si conoces gente que necesita esto, te pagamos por conectarlos con nosotros. Sin vender tú, sin dar la cara técnica — solo conectar.
- **Cuerpo:** No es venta en frío. Es identificar cuando alguien de tu red tiene el problema que resolvemos, y ponerlos en contacto. Tú te llevas comisión; nosotros hacemos el resto.
- **CTA:** Registrarme

## 2. Pantalla de confirmación

Se muestra en la misma página, sin redirección, inmediatamente después de enviar el formulario:
- Enlace base: `9nau.com/TUCODIGO`
- Un enlace por cada servicio activo del catálogo (generar dinámicamente desde el mismo listado que alimenta el menú de Servicios en header/footer): `9nau.com/TUCODIGO/web`, `9nau.com/TUCODIGO/automatizacion`, etc.
- Botón de copiar en cada enlace.
- Texto: "Ganas 1/6 del valor de cada proyecto que cierres a través de tus enlaces."

Enviar el mismo contenido por email al correo registrado.

## 3. Enlaces de referido

**Formato:** `9nau.com/CODIGO` y `9nau.com/CODIGO/servicio`

**Implementación — ruta dinámica de dos niveles `/[code]/[service?]`:**
1. Al cargar, guardar el valor de `code` en `localStorage` bajo la misma clave y expiración (30 días) que ya usa `nau.sel`.
2. Si existe `service` y coincide con una página real del catálogo, redirigir a esa página (ej. `/CODIGO/web` → `/web`).
3. Si no existe `service`, redirigir a `/`.
4. Si `code` no corresponde a ningún registro existente, continuar la navegación con normalidad (sin atribución, sin error visible).

**En cualquier conversión** (envío del formulario de contacto, apertura del calendario de reserva): adjuntar el valor de `code` guardado en `localStorage` al payload enviado a Zazŭ/Telegram, si existe.

## 4. Comisión y verificación

- Comisión por defecto: **1/6** del valor del proyecto. Campo editable manualmente por Samuel directo en el registro (sin necesidad de interfaz).
- La verificación (entrevista 1:1, agendada por el mismo calendario de reserva ya disponible en el sitio) es obligatoria únicamente para poder retirar comisiones. No es requisito para registrarse ni para compartir enlaces.
- Las solicitudes de retiro se gestionan por contacto directo (email/Telegram), sin flujo propio en el sitio.

**Fuera de alcance de esta fase:** login, panel/dashboard, balance visible en pantalla, catálogo de productos digitales de terceros.

---

## 5. Especificación para desarrollo posterior — panel del referidor

No implementar ahora. Se documenta aquí para tenerlo listo cuando se decida construirlo.

**Rutas:**
```
/connect/acceso              → login
/connect/dashboard            → portafolio de servicios, comisión asignada, estimado de ganancia por servicio
/connect/dashboard/config     → editar datos personales, cambiar código de referido
/connect/dashboard/balance    → historial de comisiones, historial de retiros, balance actual, botón "Solicitar retiro"
```

**Por definir antes de construir:**
- Método de acceso: magic link por email, o código enviado por WhatsApp.
- Origen del balance mostrado: (a) calculado automáticamente por el sistema a partir de ventas marcadas como cerradas, o (b) campo editado manualmente por Samuel y mostrado en modo lectura en el panel.

---

## 6. Checklist de entrega

- [ ] `/connect` con formulario de registro y selección de código en la misma pantalla
- [ ] Sugerencia automática de código + edición manual + verificación de disponibilidad en tiempo real
- [ ] Bloqueo automático de códigos reservados
- [ ] Registro almacenado con todos los campos indicados en la sección 1
- [ ] Pantalla de confirmación con enlace base + un enlace por servicio + botón de copiar
- [ ] Mismo contenido de confirmación enviado por email
- [ ] Ruta dinámica `/[code]/[service?]` funcionando según la sección 3
- [ ] Código adjunto al envío de contacto y a la apertura del calendario, cuando exista
- [ ] Build verificado sin errores de consola
