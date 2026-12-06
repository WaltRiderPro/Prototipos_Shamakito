# Prompts para Gemini: nuevos flujos de Shamakito (solo front)

Cómo usarlo:

1. Abre un chat nuevo en Gemini y adjunta la carpeta del proyecto (o, como mínimo, `js/app.js`, `css/styles.css`, `index.html`, `login.html`, `registro.html`, `carrito.html`, `producto.html`, `checkout.html`, `pedidos.html`, `perfil.html`, `favoritos.html`, `direcciones.html` y `configuracion.html`).
2. Pega el **Prompt 1** completo. Cuando Gemini termine, pásame su respuesta (o aplica los archivos y avísame) para revisarla.
3. Solo después de mi revisión, pega el **Prompt 2** en el mismo chat. Luego el **Prompt 3**.

Antes de empezar, confirma en git los cambios actuales. Así, si una fase sale mal, se puede volver atrás.

---

## Prompt 1: contexto, reglas y Fase 1 (sesión simulada)

```
Actúa como desarrollador front-end senior. Vas a extender un prototipo web de alta fidelidad. Trabajarás por fases; en este mensaje solo harás la FASE 1. No adelantes trabajo de fases futuras.

## 1. Contexto del proyecto

Shamakito E.I.R.L. es una tienda en línea de juguetes Montessori y mobiliario infantil en madera (Chiclayo, Perú). El prototipo es SOLO FRONT y debe seguir siéndolo: HTML + CSS + JavaScript vanilla, sin frameworks, sin backend, sin npm, sin build, sin servicios externos. Todo dato se simula en localStorage.

Archivos:
- 14 páginas: index.html, index-backup.html (respaldo, no tocar), catalogo.html, producto.html, carrito.html, checkout.html, pedidos.html, perfil.html, favoritos.html, direcciones.html, configuracion.html, login.html, registro.html, design-system.html.
- css/styles.css: estilos y tokens del Design System v2 en :root.
- js/app.js: un solo archivo. Se inicializa en DOMContentLoaded llamando a initPageTransitions, initNavigation, initAppleHomeAnimations, initCatalogPage, initProductDetailPage, initCartPage, initCollapsibleAddressBoxes, initLiveFormValidation, initCheckoutPage, initOrdersPage, initFavoritesPage, initProfilePage. Cada init sale temprano si su página no está presente.

Lo que ya existe y NO debes romper:
- Catálogo de productos en la constante SHAMAKITO_PRODUCTS.
- Carrito en localStorage "shamakito_cart_v1" (getCart, saveCart, addToCart, updateCartBadges).
- Favoritos en "shamakito_favs_v1" (getFavorites, saveFavorites, toggleFavoriteId).
- Cupón en "shamakito_coupon_v1" (SHAMAKITO10 = 10 % de descuento).
- Control de cantidad SUMAS con recálculo del total, caja contraíble de dirección guardada en el checkout, botones con estados Hover/Pressed/Disabled/Loading, showToast(), navigateWithTransition(url), drawer móvil.

Problema actual: no existe la sesión. La cabecera de todas las páginas muestra siempre al usuario "Fabricio" (enlace .user-pill con .user-initial "F"), el login y el registro solo navegan a perfil.html sin validar nada, cualquiera entra al checkout y "Cerrar sesión" no cierra nada.

## 2. Reglas de trabajo (aplican a TODAS las fases)

1. Solo front: HTML, CSS y JS vanilla. Nada de React, Vue, Tailwind, jQuery, librerías ni CDNs nuevos.
2. Reutiliza el Design System existente: variables de :root (--text-primary, --action-cta, --action-cta-hover, --action-pressed, --surface-*, --border-*, --state-*, --radius-*, --shadow-*, --font-heading Fredoka, --font-body ABeeZee) y las clases existentes (.btn, .btn-cta, .btn-outline, .btn-back-secondary, .shk-field-card, .shk-input-box, .login-input, .checkout-panel, etc.). No inventes colores ni fuentes. No uses hex sueltos si existe el token.
3. Íconos solo en SVG inline, con el mismo estilo de trazo de los existentes (stroke="currentColor", stroke-width 2, aria-hidden="true"). Nada de emojis.
4. Textos en español de Perú, tono cálido y claro, moneda "S/". Sin textos de diseño visibles para el cliente (nada de "Default", "Hover", "Open", "Demostrativo").
5. Accesibilidad: contraste AA, labels asociados a cada input, mensajes de error con aria-live="polite", foco visible, modales con role="dialog", aria-modal="true", cierre con Esc y foco atrapado, áreas táctiles de 48 x 48 px como mínimo.
6. Responsive: escritorio 1440 px, tablet 768 px, móvil 375 px.
7. No reescribas código que no hace falta tocar. Mantén nombres de funciones, clases e ids existentes. Agrega funciones nuevas con nombres en español o en el mismo estilo del archivo, dentro de js/app.js, y llámalas desde el DOMContentLoaded.
8. Todo acceso a localStorage va dentro de try/catch, igual que getCart().
9. Seguridad: esto es una SIMULACIÓN. Las contraseñas de prueba se guardan en localStorage solo para la demo; deja un comentario en el código que lo diga. Nunca pidas ni guardes datos reales de tarjeta. Las redirecciones con ?redirect= solo aceptan nombres de página internos que terminen en .html y estén en una lista permitida (evita redirecciones abiertas).

Formato de tu respuesta en cada fase:
- Lista de archivos modificados o creados.
- Para cada archivo, el código completo de las partes nuevas o cambiadas, indicando con claridad dónde va cada bloque (después de qué función o de qué etiqueta). Si un HTML nuevo es corto, entrégalo completo.
- Lista de pruebas manuales para verificar la fase (pasos y resultado esperado).
- Lista de dudas o decisiones que tomaste por tu cuenta.

## 3. Modelo de datos simulado (definirlo en la Fase 1, usarlo en todas)

localStorage:
- "shamakito_users_v1": arreglo de usuarios
  { id, nombre, email, password, creado (ISO), esDemo (bool), edadHijo (string|null), direcciones: [ { id, etiqueta, direccion, distrito, referencia, principal (bool) } ], favoritos: [ids de producto] }
- "shamakito_session_v1": { userId, nombre, email, inicio (ISO), recordar (bool) } o ausente si no hay sesión.
  Si recordar es false, guarda la sesión en sessionStorage en lugar de localStorage.
- "shamakito_orders_v1": arreglo de pedidos (se usa en la Fase 2).
- "shamakito_order_seq_v1": número del último pedido (se usa en la Fase 2).

Usuario demo sembrado la primera vez que carga cualquier página (si no existe):
- nombre "Fabricio Cabrera Medina", email "demo@shamakito.pe", password "Demo1234", esDemo true, con dos direcciones: "Casa · Av. Los Álamos 123, dpto. 201 · Miraflores, Lima" (principal) y "Taller / Oficina · San Isidro, Lima".

## 4. FASE 1: sesión simulada, cabecera, páginas privadas y login real

### 4.1 Utilidades de sesión (js/app.js)
Crea: getUsers(), saveUsers(), seedDemoUser(), getSession(), setSession(user, recordar), clearSession(), getCurrentUser(), isLoggedIn(), findUserByEmail(email), safeRedirect(target) (valida contra la lista permitida y devuelve "perfil.html" si no es válida).

### 4.2 Cabecera según la sesión (todas las páginas)
En vez de editar a mano las 14 cabeceras, crea renderSessionHeader() y llámala desde initNavigation():
- Sin sesión: reemplaza la .user-pill por dos botones: "Iniciar sesión" (login.html?redirect=<página actual>) y "Crear cuenta" (registro.html), con los estilos de .nav-pill existentes.
- Con sesión: la .user-pill muestra la inicial y el primer nombre del usuario real y abre un menú desplegable accesible (botón con aria-expanded) con: Mi perfil, Mis pedidos, Mis favoritos, Mis direcciones, Configuración y Cerrar sesión.
- En el drawer móvil, el enlace a login.html cambia igual: "Iniciar sesión" o "Cerrar sesión".
- Cerrar sesión: clearSession(), showToast("Cerraste sesión"), y si la página actual es privada, navega a index.html.
- En perfil.html y pedidos.html, reemplaza con JS el saludo "¡Hola, Fabricio!", el correo y la inicial del avatar por los datos del usuario en sesión.

### 4.3 Páginas privadas
perfil.html, pedidos.html, direcciones.html, configuracion.html y checkout.html requieren sesión. Crea requireAuth() que se ejecute al inicio: si no hay sesión, navega a login.html?redirect=<página actual> sin mostrar el contenido privado ni un instante (oculta el body hasta validar). favoritos.html NO es privada.

### 4.4 Login real (login.html)
- Quita los valores precargados ("TuCorreo@gmai.com" y la contraseña falsa) y corrige los textos: "¡Hola de nuevo!", "Correo electrónico", "¿Olvidaste tu contraseña?", "Iniciar sesión".
- Validación en vivo con los estados del Design System (Focus, Success, Error): correo con formato válido y contraseña no vacía.
- Botón para mostrar/ocultar la contraseña (SVG de ojo, aria-label que cambie).
- Casilla "Mantener mi sesión iniciada" (recordar).
- Al enviar: botón en estado Loading 600–900 ms; si el correo no existe o la contraseña no coincide, mensaje general "Correo o contraseña incorrectos" (no digas cuál de los dos falló); si es correcto, setSession y navega a safeRedirect(parámetro redirect).
- Si ya hay sesión y se entra a login.html, redirige a perfil.html.
- Muestra debajo del formulario una nota discreta: "Cuenta de prueba: demo@shamakito.pe / Demo1234".
- Por ahora, "¿Olvidaste tu contraseña?" puede quedar apuntando a recuperar.html aunque la página se crea en la Fase 3.

### 4.5 Criterios de aceptación de la Fase 1
- Con localStorage vacío, la cabecera muestra "Iniciar sesión" y "Crear cuenta" en todas las páginas.
- Entrar a pedidos.html sin sesión lleva a login.html?redirect=pedidos.html; al ingresar con la cuenta demo, vuelve a pedidos.html.
- login.html?redirect=https://otro-sitio.com termina en perfil.html.
- Credenciales incorrectas muestran el error sin recargar la página.
- Cerrar sesión desde el menú funciona en escritorio y en el drawer móvil.
- Carrito, favoritos, cupón y SUMAS siguen funcionando igual que antes.
```

---

## Prompt 2: Fase 2 (comprar con sesión, pedidos reales)

```
Fase 1 revisada y aprobada. Ahora haz SOLO la FASE 2, con las mismas reglas, modelo de datos y formato de respuesta del primer mensaje.

## FASE 2: sesión obligatoria para comprar, checkout por usuario, confirmación y pedidos reales

### 2.1 Modal "Inicia sesión para continuar"
Crea un componente reutilizable openAuthGateModal(redirect) construido con JS (role="dialog", aria-modal, foco atrapado, Esc y clic en el fondo para cerrar). Contenido: título "Inicia sesión para continuar con tu compra", texto "Tu carrito se guarda mientras ingresas", botones "Iniciar sesión" (login.html?redirect=checkout.html) y "Crear cuenta" (registro.html?redirect=checkout.html), y un enlace "Seguir comprando".
Se abre cuando alguien SIN sesión:
- pulsa "Proceder al pago" en carrito.html (#checkoutBtn);
- pulsa "Comprar ahora" en producto.html (#detailBuyNowBtn): primero agrega el producto al carrito con la cantidad elegida y luego abre el modal;
- pulsa cualquier enlace a checkout.html (por ejemplo en el drawer).
El carrito es del navegador ("shamakito_cart_v1"), así que se conserva tras iniciar sesión.

### 2.2 Checkout según el usuario (checkout.html)
- Carrito vacío: no renderices un producto por defecto (hoy se usa "caja-de-encaje" como respaldo; elimínalo). Muestra un estado vacío con botón "Ir al catálogo" y deshabilita "Confirmar pedido".
- La caja contraíble de dirección se arma con las direcciones del usuario en sesión. La principal aparece seleccionada.
- Usuario sin direcciones: oculta la caja contraíble y muestra abierto el formulario de dirección (etiqueta, dirección exacta, distrito/ciudad, referencia), con validación obligatoria y casilla "Guardar esta dirección para próximas compras" (marcada por defecto).
- El correo de contacto se precarga con el correo del usuario en sesión.
- El método de pago es simulado: Yape/Plin, Tarjeta Visa/MC o Pago contra entrega. Si se elige tarjeta, NO muestres campos de número, fecha ni CVV: solo la nota "Pago simulado. En este prototipo no se ingresan datos de tarjeta".
- Envío: "Envío a domicilio" gratis desde S/ 100 y S/ 10 por debajo; "Recojo en tienda" gratis. El total = subtotal − cupón + envío, y se actualiza al cambiar de opción.

### 2.3 Confirmar pedido
Al pulsar "Confirmar pedido" (con validaciones aprobadas):
- Genera el código con "shamakito_order_seq_v1": SHK-<año actual>-<número de 3 dígitos>, empezando en 002 (el 001 ya existe en el historial demo).
- Guarda el pedido en "shamakito_orders_v1": { codigo, userId, fecha ISO, items [{ id, qty, precio }], subtotal, descuento, cupon, envio, total, direccion, metodoEnvio, metodoPago, estado: "preparacion", historial: [{ estado, fecha }] }.
- Si corresponde, guarda la dirección nueva en el usuario.
- Vacía el carrito, mantiene el estado Loading en el botón y navega a pedido-confirmado.html?codigo=<código>.

### 2.4 Página nueva pedido-confirmado.html
Copia la cabecera, el drawer y el pie de checkout.html. Es privada (requireAuth). Muestra: ícono de check, "¡Gracias por tu compra, <nombre>!", el código del pedido, la fecha estimada de entrega (Lima 1–2 días hábiles, provincias 3–5), el resumen de productos y totales, la dirección y el método de pago, y los botones "Ver mis pedidos" y "Seguir comprando". Si el código no existe o es de otro usuario, muestra "No encontramos ese pedido" con un enlace a Mis pedidos.

### 2.5 Mis pedidos con datos reales (pedidos.html)
- Siembra para el usuario demo los pedidos que hoy están escritos en el HTML (incluidos SHK-2026-001 y SHK-1048) dentro de "shamakito_orders_v1", con sus estados actuales.
- Renderiza las tarjetas desde los pedidos del usuario en sesión, del más reciente al más antiguo, conservando el marcado y las clases actuales (.js-order-card, data-status, .order-status-pill, .js-toggle-timeline, .js-order-timeline) para que los filtros y la búsqueda existentes sigan funcionando. Estados: preparacion, enviados, entregados, cancelados.
- Los contadores de arriba (En preparación, Enviados, Entregados) se calculan desde los datos.
- Un pedido en "preparacion" muestra el botón "Cancelar pedido", que pide confirmación en un modal, cambia el estado a "cancelados" y agrega el evento al historial.
- Si llega ?nuevo=<código>, resalta esa tarjeta y desplázate hasta ella.
- Usuario sin pedidos: estado vacío con ilustración SVG simple, el texto "Aún no tienes pedidos" y el botón "Explorar productos".

### 2.6 Criterios de aceptación de la Fase 2
- Sin sesión, "Proceder al pago" y "Comprar ahora" abren el modal; tras ingresar se llega al checkout con el mismo carrito.
- Dos compras seguidas generan SHK-2026-002 y SHK-2026-003, y ambas aparecen arriba en Mis pedidos.
- El usuario demo ve su historial; un usuario nuevo ve el estado vacío.
- Ningún flujo guarda datos de tarjeta.
```

---

## Prompt 3: Fase 3 (usuarios nuevos)

```
Fase 2 revisada y aprobada. Ahora haz SOLO la FASE 3, con las mismas reglas, modelo de datos y formato de respuesta.

## FASE 3: registro, bienvenida, estados vacíos y recuperar contraseña

### 3.0 Correcciones de la revisión de las Fases 1 y 2
Al probar con un usuario nuevo (sin direcciones ni pedidos) todavía aparecen datos fijos del usuario demo. Corrígelos leyendo siempre del usuario en sesión:
- Agrega al modelo de usuario el campo opcional telefono (string|null) y puntos (número; 0 para usuarios nuevos, 680 para el demo).
- perfil.html: la tarjeta "Familia exploradora · 680 puntos" y su barra deben calcularse con usuario.puntos (usuario nuevo: 0 puntos y el texto de cuánto falta para el primer cupón). El teléfono "+51 999 888 777" sale de usuario.telefono (si no hay, "Agrega tu teléfono"). La sección de pedidos recientes del perfil (hoy muestra SHK-1048 fijo) debe leer de "shamakito_orders_v1" y mostrar estado vacío si no hay pedidos.
- direcciones.html: renderiza la lista desde usuario.direcciones, con "Recibe: <nombre> (<teléfono>)". Permite agregar, editar, eliminar (con modal de confirmación) y marcar como principal. Si no hay direcciones, estado vacío con botón "Agregar dirección".
- configuracion.html: quita la referencia fija "(#SHK-2026-001)" del texto de notificaciones.
- checkout.html: si el usuario no tiene direcciones, el título del panel debe decir "Dirección de envío" (no "Selector de dirección guardada").
- La fecha "Miembro desde ..." debe mostrar el mes en minúscula ("diciembre de 2026").

### 3.1 Registro completo (registro.html)
Campos: nombre completo, correo electrónico, contraseña, confirmar contraseña y casilla "Acepto los términos y la política de privacidad" (enlaces "#" por ahora). Validación en vivo con los estados del Design System:
- nombre de al menos 3 caracteres;
- correo con formato válido y que no exista en "shamakito_users_v1" ("Este correo ya tiene una cuenta. ¿Quieres iniciar sesión?" con enlace);
- contraseña de al menos 8 caracteres con al menos una letra y un número, y un indicador de seguridad de 3 niveles (débil, media, fuerte) que no dependa solo del color: agrega el texto del nivel;
- confirmación igual a la contraseña;
- términos aceptados.
Botón "Crear cuenta" deshabilitado hasta que todo sea válido. Al enviar: estado Loading, crea el usuario (sin direcciones, sin favoritos, esDemo false), inicia sesión y navega a bienvenida.html, conservando el parámetro redirect si venía de la compra.

### 3.2 Página nueva bienvenida.html
Privada. Copia cabecera, drawer y pie de perfil.html. Contenido:
- "¡Bienvenido a Shamakito, <nombre>!" y un texto corto sobre el método Montessori.
- Tarjeta con el cupón de primera compra BIENVENIDA15 (15 % de descuento, solo en el primer pedido del usuario) y un botón "Copiar código". Agrega este cupón a la lógica existente sin romper SHAMAKITO10.
- Pregunta opcional "¿Qué edad tiene tu peque?" con píldoras 0–1 año, 1–3 años, 3–6 años y 6+ años. Al elegir, guarda edadHijo en el usuario y muestra 3 productos recomendados del catálogo (usa los existentes; si los productos no tienen edad, agrega un campo edad a SHAMAKITO_PRODUCTS con valores razonables).
- Botones "Explorar productos" y, si venía de una compra, "Volver a mi carrito".

### 3.3 Estados vacíos coherentes
Diseña estados vacíos con el mismo patrón visual (ícono SVG en círculo de --surface-subtle, título, texto de una línea y un botón) para: carrito vacío, favoritos vacíos, direcciones vacías (con botón "Agregar dirección") y pedidos vacíos (si no se hizo en la Fase 2, reutiliza el mismo componente). Un usuario recién registrado no debe ver datos de Fabricio en ninguna página.

### 3.4 Favoritos de visitante
Un visitante puede marcar favoritos y se guardan en "shamakito_favs_v1". Al iniciar sesión o registrarse, se fusionan sin duplicados en usuario.favoritos y se limpia la clave de visitante. Con sesión, la página de favoritos y los corazones leen y escriben usuario.favoritos.

### 3.5 Página nueva recuperar.html
Mismo diseño de dos columnas que login.html. Tres pasos en la misma página:
1. Correo: si existe, avanza; si no, muestra el mismo mensaje para no revelar qué correos existen ("Si el correo está registrado, te enviamos un código").
2. Código: genera un código simulado de 6 dígitos y muéstralo en un aviso "Código de prueba: 123456" (es una simulación). Campo de 6 dígitos, opción "Reenviar código" con 30 s de espera visible.
3. Nueva contraseña con las mismas reglas e indicador del registro. Al guardar, actualiza el usuario y lleva a login.html con el aviso "Contraseña actualizada. Ya puedes iniciar sesión".
Enlaza "¿Olvidaste tu contraseña?" de login.html a esta página.

### 3.6 Criterios de aceptación de la Fase 3
- Registrar un correo existente muestra el error y el enlace a iniciar sesión.
- Un usuario nuevo llega a bienvenida.html y luego ve estados vacíos en pedidos, favoritos y direcciones.
- Los favoritos marcados como visitante aparecen en la cuenta después de registrarse.
- El flujo de recuperar contraseña permite ingresar después con la contraseña nueva.
- BIENVENIDA15 funciona solo en el primer pedido; SHAMAKITO10 sigue funcionando.
```
