# Análisis de sammenstudios.com

**Fecha del análisis:** 26 de noviembre de 2026
**Sitio:** https://sammenstudios.com, tienda de una sola página de *Sammens Studios* (letras burbuja impresas en 3D y accesorios personalizados para perros, pedidos por WhatsApp, precios en RD$).

**Cómo lo analicé:**

- Descargué el HTML, los scripts, el CSS, `robots.txt` y las cabeceras HTTP, y leí el código fuente.
- Abrí la página en Chromium (Playwright) en tres configuraciones:
  - escritorio a 1440 px;
  - iPhone 13;
  - móvil con 4G lenta simulada (1,6 Mbps y 150 ms) y la CPU 4 veces más lenta.
- La abrí también sin JavaScript, para ver lo que ven los bots que no ejecutan JS.
- Revisé la accesibilidad con axe-core.
- Probé el flujo real: simulador, carrito y botón "Enviar pedido por WhatsApp".

---

## Resumen ejecutivo

Las ventas no funcionan ahora mismo. Todos los botones de WhatsApp, también el de "Enviar pedido", apuntan a un número de prueba (`wa.me/5210000000000`). El sitio no tiene carrito ni pagos propios, así que **hoy no puede entrar ningún pedido por la web**. Es lo primero que hay que arreglar, y se corrige en 5 minutos.

El diseño es muy bueno. La marca es coherente, el simulador 3D de letras es diferencial, la guía de tallas de los comederos (por peso y raza) es excelente y la accesibilidad está por encima de la media. Los problemas son de **acabado y de puesta en producción**:

- Hay enlaces vacíos y datos de prueba.
- Las reseñas son incoherentes con el país.
- Los precios son conversiones de pesos mexicanos.
- La página tarda en móvil porque todo depende de JavaScript y de librerías 3D externas.
- El SEO técnico es casi inexistente: sin meta description, sin Open Graph, sin sitemap, sin datos estructurados y con una sola URL.

| Área | Estado | Nota |
|---|---|---|
| Embudo de venta (WhatsApp) | 🔴 Roto | Número placeholder en los 5 enlaces |
| Confianza / legal | 🔴 Débil | Políticas, redes y reseñas sin contenido real |
| Rendimiento móvil | 🟠 Mejorable | LCP de unos 7,4 s con 4G lenta simulada; 3,1 MB por visita |
| SEO técnico | 🟠 Muy básico | Solo tiene `<title>`; el contenido depende de JS |
| Diseño / UX | 🟢 Muy bueno | Detalles por pulir en móvil |
| Accesibilidad | 🟢 Bueno | 1 sola infracción en axe |

---

## 1. Bugs encontrados (ordenados por gravedad)

### 🔴 Críticos

**1. El número de WhatsApp es un placeholder.**
Los 5 enlaces de WhatsApp llevan a `https://wa.me/5210000000000`: el botón del final, los dos del pie, el del menú móvil y **"Enviar pedido por WhatsApp" del carrito**. Lo comprobé añadiendo productos al carrito: el mensaje del pedido se genera bien, pero va a un número que no existe.
- Dónde: en `index.html`, `D = { whatsapp: '5210000000000', … }` y el `default` de `data-props`.
- Arreglo: poner el número real en formato internacional sin `+` ni espacios. Para República Dominicana sería `1809XXXXXXX`, `1829XXXXXXX` o `1849XXXXXXX`. Después, probarlo desde un móvil.

**2. Los enlaces de Instagram y TikTok no llevan a ningún sitio (`href="#"`).**
Son el canal natural de este negocio y hoy no se pueden visitar.

**3. Las páginas de políticas no existen.**
"Envíos", "Cambios y devoluciones", "Privacidad" y "Términos" apuntan a `#`. Eso resta confianza. Además, son obligatorias si algún día quieres usar Google Merchant Center, anuncios de catálogo en Meta o una pasarela de pago.

### 🟠 Altos

**4. La página no se ve hasta que se descarga todo el JavaScript, incluido el 3D.**
El contenido está dentro de `<x-dc>`, que queda oculto (`display:none`) hasta el evento `DOMContentLoaded`. Ese evento espera a los 4 módulos 3D, que a su vez cargan three.js desde `cdn.jsdelivr.net`. Después se descarga React desde `unpkg.com` y solo entonces se pinta la página. Medido con 4G lenta simulada: **el contenido principal aparece a unos 7,4 s**; Google considera bueno menos de 2,5 s. Si unpkg o jsdelivr fallan, o los bloquea un adblock o una red corporativa, **la tienda no aparece**.

**5. Sin JavaScript, el sitio muestra la plantilla en bruto.**
Los bots que no ejecutan JS ven, por ejemplo:
- textos de plantilla como `{{ t.name }}`, `{{ p.name }}`, `{{ f.q }}` y `{{ z.priceText }}`: 57 en total;
- imágenes rotas: hay peticiones 404 a `/{{ t.photo }}` y `/{{ d.photo }}`.

Esos bots incluyen los que generan las vistas previas de WhatsApp, Facebook e Instagram, varios buscadores y los rastreadores de IA. En la versión sin JS no aparecen nombres de producto, precios ni respuestas de las preguntas frecuentes.

**6. El país no es coherente: República Dominicana o México.**
- El pie dice "Precios en pesos dominicanos (RD$)", pero el teléfono de prueba lleva el prefijo 52 de México.
- Las reseñas son de Ciudad de México, Guadalajara, Monterrey, Puebla, Querétaro y Mérida.
- Las preguntas frecuentes y el mensaje de pedido piden "código postal", que en RD casi no se usa. Es mejor pedir provincia, ciudad y sector.
- Los precios son conversiones de MXN multiplicadas por 3,04. El propio código lo dice: *"El carrito anterior guardaba precios en pesos mexicanos"*. Por ejemplo, 45 MXN se convirtió en RD$136.80, 75 en RD$228 y 790 en RD$2,401.60.

**7. Las reseñas no parecen reales.**
- Son 6 reseñas, todas de 5 estrellas, sin fecha ni foto, y de ciudades mexicanas.
- Dos mencionan productos que la tienda no vende: "la guirnalda para el cuarto del bebé" y "un nombre en marco".
- Un cliente dominicano lo nota enseguida, y publicar reseñas inventadas tiene riesgo legal por publicidad engañosa.

### 🟡 Medios

**8. Los datos del hero no coinciden con la tienda.** El hero dice "3 tamaños", pero hay **4** (Chica, Mediana, Grande y XL). También dice "+30 colores", cuando son exactamente 30.

**9. Los precios "Desde" son engañosos.**
- La tarjeta de repisa dice "Desde RD$182.40" y la de pared "Desde RD$212.80". Ambos se calculan con la talla **Chica**, que según la propia tabla es solo para imán.
- Una letra de pared Grande cuesta en realidad RD$410.40.

**10. El simulador borra los espacios, las tildes y los números.**
- Si escribes "Begoña José", el resultado es **"BEGOÑAJOSE"**.
- No se puede hacer "MAITE YULIED", que es justo lo que aparece en la foto del taller, ni "JOSÉ", "MAMÁ", "2026" o "TE AMO".
- Se pierden ventas y también la posibilidad de vender piezas extra (corazones, estrellas, números).
- Arreglo: en `sanitize()`, permitir el espacio (`/[^A-ZÑÁÉÍÓÚÜ ]/g`), no quitar las tildes y valorar si se aceptan dígitos.

**11. El producto y su modelo 3D no coinciden.** La "Torre giratoria de premios" se describe como "Tres pisos que gira…", pero el modelo 3D (`rodillo`) es un rodillo horizontal sobre una base.

**12. El formato de los precios no es uniforme.** Aparecen a la vez "RD$2,280" y "RD$1,276.80", "RD$136.80" o "+RD$273.60". Los decimales raros vienen de la conversión desde MXN y dan sensación de poco cuidado.

**13. La página 404 está vacía.** Cualquier URL que no existe devuelve una respuesta 404 de 0 bytes, es decir, una pantalla en blanco sin enlace a la tienda.

**14. El subdominio `www.sammenstudios.com` no respondió en mis pruebas** (error 502 al conectar). Probablemente falta el registro DNS. Conviene añadirlo y redirigirlo con un 301 al dominio sin `www`, porque mucha gente lo escribe así.

**15. En móvil, el botón de compra queda lejos de la vista previa.** En el simulador, el precio y "Agregar al carrito" aparecen después de la paleta de 30 colores. Mientras eliges colores no ves ni el diseño ni el precio. Lo resolvería una barra fija abajo con el total y el botón.

**16. Accesibilidad.** axe-core solo encontró 1 infracción grave: el carrusel de reseñas (`#sm-reviews`) no se puede desplazar con el teclado. Se arregla con `tabindex="0"` y un `aria-label`. Los selectores de color miden 40 px; está bien, aunque 44 px sería lo ideal en móvil.

### ⚪ Técnicos (bajos)

- **Caché desaprovechada.** Todos los recursos propios se sirven con `Cache-Control: public, max-age=0, must-revalidate`, así que en cada visita se revalidan unas 45 peticiones. Como ya versionáis con `?v=`, se puede poner caché de un año (`immutable`) con un archivo `_headers` de Cloudflare Pages.
- **`bubble-letters.glb` pesa 1,6 MB y se sirve sin comprimir.** Es más de la mitad del peso de la página.
- **No hay cabeceras de seguridad** (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Content-Security-Policy`).
- **three.js se carga por import map sin integridad (SRI).** React sí la tiene.
- **`/favicon.ico` da 404** (solo existe el favicon SVG). Tampoco hay `apple-touch-icon`, `manifest` ni `theme-color`.
- **El `<title>` y los `<link>` están dentro del `<body>`.** El JS los mueve después al `<head>`, pero los bots sin JS los encuentran en un lugar inválido.
- **Algunas imágenes no declaran `width` y `height`** (fotos del taller). El impacto en CLS es bajo: medí 0,044.
- **No hay errores de JavaScript en consola.** ✅

---

## 2. Rendimiento

| Métrica | Escritorio (red rápida) | Móvil (4G lenta + CPU 4x) | Objetivo de Google |
|---|---|---|---|
| Primer contenido (FCP) | 1,1 s | 3,7 s | < 1,8 s |
| Contenido principal (LCP) | 1,1 s | **7,4 s** | < 2,5 s |
| Bloqueo del hilo (TBT aprox.) | 0,26 s | **0,94 s** | < 0,2 s |
| Estabilidad visual (CLS) | 0,044 | 0,006 | < 0,1 ✅ |
| Peso total | 3,1 MB, 60 peticiones | igual | – |
| Tiempo de respuesta del servidor (TTFB) | 0,13 s | 0,42 s | ✅ |

**En qué se va el peso:** el modelo 3D `.glb` ocupa 1,6 MB (52 %), las imágenes 0,9 MB, el JavaScript 0,46 MB (three.js unos 310 KB) y la fuente 39 KB. Por ejemplo, `familia-brownie.webp` pesa 332 KB y mide 1448 px, pero se muestra a 612 px o menos.

**Recomendaciones, por impacto:**

1. **Generar el HTML al publicar** (prerender/SSG, por ejemplo con Vite + React y renderizado estático, o Astro). El texto, los precios y las fotos tienen que estar en el HTML y no depender de JS. Arregla a la vez el rendimiento, el SEO y la vista previa en redes.
2. **Cargar el 3D solo cuando haga falta.** Primero se muestra la foto o el SVG y three.js se importa dinámicamente (`import()`) cuando la sección se acerca a la pantalla o al tocarla. Las librerías no deben retrasar `DOMContentLoaded`.
3. **Alojar React y three.js en vuestro dominio, empaquetados.** Así no se depende de unpkg ni de jsdelivr y se ahorran 2 conexiones a otros dominios.
4. **Optimizar el `.glb`** con `gltf-transform optimize` (meshopt o Draco, texturas en WebP o KTX2). Debería bajar a menos de 300 KB.
5. **Usar caché de un año para `/assets/*` y `/web/*`** con `_headers`, e imágenes con `srcset`/`sizes`.
6. **Precargar la fuente** (`<link rel="preload" as="font">` para Nunito y DynaPuff).

---

## 3. SEO

### Estado actual

| Elemento | Estado |
|---|---|
| `<title>` | ✅ "Sammens Studios · Hecho a mano, en casa, con mucho amor", aunque no incluye palabras clave de producto |
| Meta description | ❌ No existe |
| Open Graph / Twitter Card | ❌ No existen: el enlace compartido en WhatsApp o Instagram no muestra imagen ni descripción |
| Canonical | ❌ No existe |
| Datos estructurados (JSON-LD) | ❌ No existen |
| `sitemap.xml` | ❌ 404 |
| `robots.txt` | ⚠️ Solo comentarios de Cloudflare (señales de contenido), sin reglas y sin `Sitemap:` |
| H1 / jerarquía de títulos | ✅ Buena: un único H1 y H2/H3 lógicos |
| Atributos `alt` | ✅ Muy buenos y descriptivos |
| `lang="es"` | ✅ |
| Contenido indexable sin JS | ❌ Solo plantillas `{{ }}` |
| Arquitectura | ❌ Una sola URL para todos los productos |

**Marca y dominio:** la marca es **Sammens** Studios, pero el dominio es **sammen**studios.com (le falta una "s"). Quien escriba el nombre de memoria puede no llegar. Si está disponible, compra `sammensstudios.com` y redirígelo con un 301.

**Indexación:** en una búsqueda por la marca no apareció el sitio. Mi buscador no es Google, así que esto no prueba nada; hay que confirmarlo en **Google Search Console**.

**Oportunidad:** busqué "letras burbuja personalizadas República Dominicana" y "comedero elevado personalizado Santo Domingo", y no apareció ningún proveedor local. Los resultados son de Etsy, eBay, Zazzle y Mercado Libre de otros países. **La competencia en SEO local parece baja.**

### Plan SEO

**Técnico (una vez):**

1. Prerender/SSG (ver Rendimiento 1).
2. Añadir en el `<head>`:
   ```html
   <meta name="description" content="Letras burbuja 3D personalizadas con nombre (imán, repisa o pared) y comederos y collares personalizados para perros. Hechos a mano en República Dominicana. Pide por WhatsApp.">
   <link rel="canonical" href="https://sammenstudios.com/">
   <meta property="og:type" content="website">
   <meta property="og:title" content="Sammens Studios · Letras burbuja y cosas bonitas para tu perro">
   <meta property="og:description" content="Diseña tu nombre en 3D, elige colores y pide por WhatsApp.">
   <meta property="og:image" content="https://sammenstudios.com/assets/og-1200x630.jpg">
   <meta property="og:locale" content="es_DO">
   <meta name="twitter:card" content="summary_large_image">
   <meta name="theme-color" content="#8C1C3A">
   <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
   ```
3. JSON-LD con `Organization`/`LocalBusiness` (nombre, logo, WhatsApp, redes, zona de servicio), `Product` con `Offer` en `DOP` para cada producto y `FAQPage` con las 7 preguntas.
4. `sitemap.xml`, la línea `Sitemap:` en `robots.txt`, y dar de alta el sitio en Google Search Console y Bing Webmaster Tools.
5. **Perfil de Empresa en Google** (Google Business Profile) como negocio con zona de servicio. Es lo que más ayuda en búsquedas locales.

**Arquitectura (varias páginas en lugar de una):**

- `/letras-burbuja/` y subpáginas: `/letras-burbuja/iman-nevera/`, `/letras-burbuja/nombre-pared-cuarto-bebe/`, `/letras-burbuja/repisa/`
- `/perros/comedero-elevado-personalizado/`, `/perros/collar-con-nombre/`, `/perros/juguetes/`
- `/envios/`, `/cambios-y-devoluciones/`, `/privacidad/`, `/terminos/`, `/nosotros/`
- `/blog/`

**Palabras clave a trabajar.** Son propuestas: valida el volumen en Google Keyword Planner o Search Console.
- letras burbuja personalizadas, letras 3D con nombre, nombre para pared de bebé, letras para cuarto de niños, imanes de letras para nevera
- regalo personalizado República Dominicana / Santo Domingo / Santiago, regalo para baby shower RD, regalo Día de las Madres RD
- comedero elevado para perro, comedero personalizado con nombre, collar con nombre para perro, placa para perro personalizada

**Contenido (blog):** ya tienes material para estos artículos:
- "Ideas de regalo para baby shower con el nombre del bebé"
- "Cómo decorar el cuarto de los niños con su nombre"
- "¿A qué altura debe estar el comedero de tu perro?", con la guía de tallas por peso y raza que ya tienes en el sitio
- "Cómo hacemos una letra burbuja", con las fotos del taller, que son de lo mejor del sitio

---

## 4. Cómo vender más (conversión)

**1. Arreglar el WhatsApp hoy** y probar un pedido completo desde el móvil.

**2. Dar más confianza.**
- Sustituye las 6 reseñas por **reseñas reales** con nombre, provincia y foto del producto en casa. Valen capturas de WhatsApp o Instagram (con permiso) o reseñas de Google.
- Muestra las **formas de pago** (transferencia, tarjeta con link de pago, etc.) y cómo se paga el 50 %.
- Publica el **costo de envío por zona o provincia** y quién lo hace.
- Activa los enlaces a redes y las páginas de políticas.

**3. Fotos reales de producto.**
- El código tiene campos de foto "pendientes" para los productos de perro, como `'comedero lento con croquetas, vista desde arriba'`. Hoy solo se ve el modelo 3D sobre un fondo de color.
- Las fotos de "Probado por perros de verdad" y las de las letras (LUNA, ALMA, DIEGO) parecen renders o imágenes generadas. Si lo son, ese titular es arriesgado. Cámbialas por fotos de clientes, o cambia el texto.
- Las fotos del taller y la de la familia con Brownie transmiten "hecho a mano" mucho mejor. Usa más fotos así.

**4. Precios.**
- Redondea los precios convertidos de MXN, por ejemplo:
  - letras: RD$140 / 230 / 335 / 490;
  - grabado: RD$275;
  - comedero M: RD$2,395.
- Crea **paquetes** que suban el ticket medio:
  - "Nombre de hasta 5 letras por RD$X";
  - "Combo con el nombre de tu perro: comedero + collar con placa";
  - envío gratis desde cierto importe.

**5. Simulador.**
- Permite espacios, tildes y números, y piezas decorativas (corazón, estrella, dinosaurio; ya aparecen en tus fotos) como extras de pago.
- Añade una **barra fija en móvil** con el total y el botón "Agregar al carrito".
- Añade un botón **"Compartir mi diseño"** (un enlace con el diseño guardado en la URL). La gente se lo manda a su pareja o a su familia antes de comprar, y eso da tráfico gratis.

**6. Mensaje de WhatsApp.**
- El formato actual es bueno. Cambia "código postal" por "provincia / ciudad / sector" e incluye el enlace al diseño.
- Configura **WhatsApp Business** con catálogo, respuestas rápidas y etiquetas.
- Plantea un **link de pago** opcional para quien quiera pagar al momento.

**7. Campaña de Navidad (es urgente).**
- Hoy es 26 de noviembre y ya tienes una colección "Navidad".
- Con 10 a 15 días hábiles de producción, añade un banner del tipo **"Pide antes del 5 de diciembre para recibirlo antes de Navidad"** y destaca la colección. Ajusta la fecha a tu producción real.
- Fechas siguientes en RD: Día de San Valentín, Día de las Madres (último domingo de mayo), regreso a clases y baby showers todo el año.

**8. Medición.**
- Solo encontré Cloudflare Web Analytics. Instala **GA4 y Meta Pixel** (y TikTok Pixel si haces anuncios ahí).
- Registra estos eventos: `add_to_cart`, clic en "Enviar pedido por WhatsApp" (equivale a `begin_checkout`) y `contact`.
- Sin estos datos no sabrás qué funciona ni podrás optimizar anuncios.

**9. Captar contactos.** Ofrece un incentivo pequeño ("10 % en tu primer pedido") a cambio del WhatsApp o del email, para avisar de campañas y colecciones nuevas.

---

## 5. Lo que ya está bien (mantener)

- Una identidad visual muy cuidada y coherente (paleta, tipografía, ilustraciones 3D).
- Una propuesta de valor clara en el hero y una sección "Tres pasos y listo" que explica cómo comprar.
- Un simulador con vista previa 3D y precio en tiempo real, raro de ver en tiendas pequeñas.
- La guía de tallas del comedero por peso, raza y medidas, que reduce dudas y devoluciones.
- Preguntas frecuentes útiles.
- El carrito se guarda en `localStorage`, así que no se pierde al volver.
- Buena accesibilidad: `aria-label`, foco visible, respeto a "reducir movimiento" y una sola infracción en axe.
- Hosting en Cloudflare con HTTPS, respuesta rápida del servidor y sin errores de JS.

---

## 6. Plan de acción

| Cuándo | Qué |
|---|---|
| **Hoy (menos de 1 h)** | Número real de WhatsApp. Enlaces de Instagram y TikTok. Quitar o crear los enlaces de políticas. "3 tamaños" pasa a "4 tamaños". Retirar las reseñas inventadas. |
| **Esta semana** | Meta description y Open Graph con imagen. Páginas de envíos, cambios y privacidad. GA4 y Meta Pixel con eventos. Redondear precios. Banner de fecha límite de Navidad. Barra fija de compra en móvil. Espacios y tildes en el simulador. Formas de pago visibles. |
| **Este mes** | Prerender/SSG. 3D cargado bajo demanda. Librerías en vuestro dominio. `.glb` optimizado. Caché de un año. Página 404. `www` con redirección. JSON-LD, sitemap y Search Console. Perfil de Empresa en Google. |
| **Continuo** | Páginas por producto, blog, fotos y reseñas reales de clientes, campañas por temporada. |

---

### Limitaciones del análisis

- Las pruebas se hicieron desde un servidor en EE. UU. Las cifras de "móvil con 4G lenta" son una **simulación**, no datos de usuarios reales. Para datos reales, revisa PageSpeed Insights o Search Console cuando haya tráfico suficiente.
- En mi entorno no se pudo cargar `static.cloudflareinsights.com` (analítica de Cloudflare). Es una restricción de mi red, no un fallo del sitio.
- No pude probar la redirección de `http://` a `https://`.
- No probé el envío real del mensaje de WhatsApp, porque el número no existe.
