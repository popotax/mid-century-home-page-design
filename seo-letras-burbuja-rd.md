# Plan SEO de sammenstudios.com: posicionarse con "letras burbuja" en RD

**Fecha:** 30 de noviembre de 2026
**Analizado:** la versión publicada hoy de https://sammenstudios.com. Revisé el HTML de cada ruta, la abrí con Chromium simulando a Googlebot móvil y revisé `robots.txt`, `sitemap.xml` y los datos estructurados. También hice búsquedas reales de las palabras clave.

---

## 0. Resumen en 30 segundos

La web mejoró mucho desde el análisis anterior:
- ya tiene meta description, canonical y Open Graph;
- tiene `robots.txt` con sitemap y una página 404 de verdad;
- usa el WhatsApp real y tiene precios redondos en RD$;
- tiene páginas de producto estáticas (`/perros/gala`, `/perros/duna`) con schema `Product`.

**Pero hoy Google no puede posicionar ninguna página de letras burbuja**, por tres motivos:

1. **Todas las rutas de sección apuntan su canonical a la portada.** Pasa en `/bubble-letters`, `/personaliza`, `/perros`, `/como-pedir`, `/nosotros` y `/preguntas`: todas dicen `<link rel="canonical" href="https://sammenstudios.com/">`. Con eso le estás pidiendo a Google que **no las indexe** y que use la portada en su lugar.
2. **Al renderizarlas, todas son la misma página.** Googlebot ejecuta JavaScript y ve la portada desplazada hasta una sección, con el mismo H1 ("Cosas bonitas para tu casa y tu perro.") y el mismo texto. El H1 y el texto propios de cada ruta solo existen dentro de `<noscript>`, y Google prácticamente ignora ese contenido.
3. **No hay una página real de "letras burbuja"**, solo una sección de la portada. Además, la URL está en inglés (`/bubble-letters`) y la palabra clave "letras burbuja" aparece **solo 2 veces** en el texto visible de la portada.

**Sobre la competencia** (búsquedas hechas el 30/11/2026):
- Al buscar "letras burbuja RD", los resultados son **generadores de letras para copiar y pegar** (ⓐⓑⓒ), no tiendas. Por ejemplo: letrasbonitas.com.es, letrasbonitas.pro, generadordeletrasonline.com y tipos-de-letras.org.
- Al buscar "letras burbuja Santo Domingo", "imanes de letras con nombre RD" o "letras para cuarto de bebé RD", **no apareció ningún taller dominicano**: solo Shein, Etsy, eBay y Zazzle.
- **Conclusión:** hay muy poca competencia local que vencer. El reto es otro: Google entiende "letras burbuja" como "fuente para copiar". Por eso hay que dominar las variantes con intención de compra ("letras burbuja con nombre", "letras burbuja 3D", "imanes de letras burbuja") y las búsquedas locales ("en RD", "Santo Domingo").

> **Expectativa honesta:** nadie puede garantizar el puesto #1. Para la búsqueda exacta "letras burbuja", Google probablemente seguirá mostrando generadores, porque es lo que busca la mayoría. En cambio, **"letras burbuja con nombre", "letras burbuja RD/Santo Domingo", "imanes de letras burbuja" y "letras 3D con nombre RD" son alcanzables en el top 3** en pocos meses si se hace lo de este documento, porque hoy no compite nadie local.
>
> Mis búsquedas no se hicieron con Google. Las posiciones reales hay que medirlas en Google Search Console.

---

## 1. Diagnóstico técnico (por prioridad)

| # | Problema | Dónde | Impacto | Arreglo |
|---|---|---|---|---|
| P0 | El canonical de las secciones apunta a la portada | `/bubble-letters`, `/personaliza`, `/perros`, `/como-pedir`, `/nosotros`, `/preguntas` | Google no indexa esas URLs | Que cada página apunte a sí misma (canonical autorreferente) |
| P0 | El contenido renderizado es el mismo en todas las rutas; el H1 propio solo está en `<noscript>` | Todas las secciones | Contenido duplicado y sin relevancia propia | Páginas reales y prerenderizadas, con su propio H1 y texto visible (ver §3) |
| P0 | No existe una página de letras burbuja en español | – | Nada que posicionar | Crear `/letras-burbuja/` y redirigir con 301 `/bubble-letters` hacia ella |
| P1 | El sitemap solo tiene 3 URLs | `/sitemap.xml` | Google tarda en descubrir el resto | Incluir todas las páginas indexables, con `lastmod` |
| P1 | "Letras burbuja" aparece solo 2 veces visible en la portada; el H1 no la incluye | `/` | Relevancia baja para la palabra clave | Reescribir el H1 y los textos (ver §3.2) |
| P1 | El HTML sin JS tiene 361 marcadores `{{ }}` de plantilla | Todas las secciones | Bots sin JS (WhatsApp, Bing en parte, IA) ven plantilla | Prerenderizar (SSG) |
| P1 | El schema es mínimo: solo `Organization` en la portada; sin `LocalBusiness`, sin `Product` de letras, sin `FAQPage` ni `BreadcrumbList` | – | Sin resultados enriquecidos ni señal local | Ver §3.4 |
| P2 | `/pagar` es indexable | `/pagar` | Página sin valor en el índice | `noindex` y quitarla del sitemap |
| P2 | `og:image` es `.webp` y no mide 1200×630 | Todas | La vista previa en WhatsApp e Instagram puede salir mal | JPG de 1200×630 por página |
| P2 | Las páginas Gala y Duna tienen solo unas 86 palabras; precios mal formateados ("RD$2,249.6"); offers sin `availability` ni envío | `/perros/gala`, `/perros/duna` | Contenido escaso | Ampliar el texto, usar "RD$2,249.60" y completar el schema |
| P2 | No hay datos de dónde está el taller (dirección o zona) | – | Señal local débil | Perfil de Empresa en Google y NAP consistente (ver §4) |
| – | La marca no aparece al buscar "sammenstudios" (con un buscador que no es Google) | – | Puede no estar indexada aún | Dar de alta en Search Console y enviar el sitemap |

---

## 2. Estrategia de palabras clave

### 2.1 La intención de búsqueda manda

"Letras burbuja" tiene **dos intenciones**:

| Intención | Qué quiere la persona | Quién gana hoy | Qué hacer |
|---|---|---|---|
| Informativa | Copiar letras ⓐⓑⓒ o aprender a dibujarlas | Generadores Unicode | Capturarla con una herramienta propia: el **simulador 3D** como "Generador de letras burbuja 3D" (ver §3.3) |
| Comercial / local | Comprar letras físicas con un nombre | Nadie local | Página principal de producto + Google Business Profile |

### 2.2 Mapa de palabras clave por página

Valida el volumen en Google Keyword Planner y, a las 4–6 semanas, en Search Console. Las variantes están pensadas para cómo se busca en RD ("nevera", "RD", "Santo Domingo", "Santiago").

| URL | Palabra clave principal | Secundarias |
|---|---|---|
| `/` | regalos personalizados en RD | letras burbuja con nombre, accesorios personalizados para perros RD |
| **`/letras-burbuja/`** | **letras burbuja con nombre** | letras burbuja RD, letras burbuja 3D, letras burbuja Santo Domingo, bubble letters RD, letras infladas, letras 3D con nombre |
| `/letras-burbuja/imanes-nevera/` | imanes de letras para nevera | letras magnéticas con nombre, imán con nombre personalizado RD |
| `/letras-burbuja/nombre-pared-cuarto-bebe/` | nombre en letras para pared de bebé | letras para cuarto de niños RD, decoración cuarto bebé con nombre |
| `/letras-burbuja/repisa/` | letras decorativas con nombre | letras de pie para repisa, nombre decorativo 3D |
| `/generador-letras-burbuja-3d/` (el simulador) | generador de letras burbuja 3D | letras burbuja para escribir tu nombre, diseñar letras burbuja |
| `/regalos/baby-shower/` | regalo personalizado baby shower RD | regalo con nombre del bebé |
| `/regalos/dia-de-las-madres/` | regalo día de las madres RD personalizado | (temporada: último domingo de mayo) |
| `/regalos/navidad/` | regalos de navidad personalizados RD | adornos navideños con nombre |
| `/perros/...` | comedero elevado para perro RD | comedero personalizado con nombre, collar con nombre para perro |

**Reglas:**
- Una palabra clave principal por URL; no repitas la misma en dos páginas.
- Usa "letras burbuja" en plural y en singular ("letra burbuja") de forma natural.
- Incluye "bubble letters" una vez por página, porque mucha gente en RD usa el anglicismo.
- **No crees páginas casi idénticas por ciudad** (`/letras-burbuja-santiago`, `/letras-burbuja-la-romana`…) sin contenido propio, porque Google las penaliza como páginas puerta. Mejor una sección "Envíos a Santo Domingo, Santiago y todo el país", con tiempos y costos reales, dentro de `/letras-burbuja/` y `/envios/`.

---

## 3. Implementación

### 3.1 Arreglos técnicos inmediatos

**a) Canonical autorreferente.** Cada página debe apuntar a su propia URL:

```html
<!-- en /letras-burbuja/ -->
<link rel="canonical" href="https://sammenstudios.com/letras-burbuja/">
```

**b) Páginas reales, no anclas.** Cada URL tiene que servir su propio HTML ya renderizado: su H1, su texto, sus imágenes y su schema visibles **sin depender de `<noscript>` ni de que el JS haga scroll a una sección**. Ya lo hacéis bien en `/perros/gala`, que es HTML estático de 3 KB; hay que aplicar ese mismo patrón al resto. El simulador 3D puede seguir cargándose dentro de la página como mejora progresiva.

**c) Redirecciones** (archivo `_redirects` de Cloudflare Pages):

```
/bubble-letters        /letras-burbuja/           301
/personaliza           /generador-letras-burbuja-3d/ 301
```

**d) `robots.txt`.** Mantén lo que tiene y añade:

```
Disallow: /pagar
```

Añade también `<meta name="robots" content="noindex,follow">` en `/pagar`.

**e) `sitemap.xml` completo:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://sammenstudios.com/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/letras-burbuja/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/letras-burbuja/imanes-nevera/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/letras-burbuja/nombre-pared-cuarto-bebe/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/letras-burbuja/repisa/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/generador-letras-burbuja-3d/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/regalos/navidad/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/perros/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/perros/gala</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/perros/duna</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/como-pedir/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/envios/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/preguntas/</loc><lastmod>2026-12-01</lastmod></url>
  <url><loc>https://sammenstudios.com/nosotros/</loc><lastmod>2026-12-01</lastmod></url>
</urlset>
```

Usa una sola forma de URL: con barra final o sin ella, pero siempre la misma, y redirige la otra.

**f) Imagen para compartir:** un `og-letras-burbuja.jpg` de 1200×630 en JPG (con letras reales y el texto "Letras burbuja con tu nombre · RD") para `/letras-burbuja/`, y una imagen distinta por página.

### 3.2 La página principal: `/letras-burbuja/`

**Head:**

```html
<title>Letras burbuja con nombre en RD | Imanes, pared y repisa | Sammens Studios</title>
<meta name="description" content="Letras burbuja 3D con tu nombre, hechas a mano en Santo Domingo. Imanes para nevera, letras de pared y de repisa en 30 colores, desde RD$175 por letra. Envíos a todo RD.">
```

**H1:** `Letras burbuja con nombre, hechas a mano en RD`

**Estructura del contenido** (600–900 palabras de texto real, con fotos reales):

1. **Intro (2–3 frases):** qué son (letras 3D infladas, tipo globo, impresas en 3D y terminadas a mano en Santo Domingo), para quién son y el CTA "Diseña tu nombre" que lleva al generador.
2. **H2 "Tipos de letras burbuja":** imán para nevera, letra de pared y letra de repisa. Cada una con foto, una frase y su precio "desde", enlazando a su subpágina.
3. **H2 "Tamaños y precios en RD$":** tabla con 5/8/11/15 cm a RD$175/295/525/975, pedido mínimo RD$600 y envío gratis desde RD$1,500 en Santo Domingo (RD$2,500 en el interior). Las tablas en HTML real ayudan a salir en fragmentos destacados.
4. **H2 "30 colores y 2 acabados":** paleta, glossy y mate, y colecciones (Soft Rainbow, Navidad…).
5. **H2 "Ideas para regalar letras burbuja":** baby shower, cuarto de niños, Día de las Madres, Navidad y cumpleaños, enlazando a las páginas de regalos.
6. **H2 "Cómo se hacen":** fotos del taller (impresora, barniz, nombres). Esto demuestra experiencia propia, algo que Google valora (E-E-A-T).
7. **H2 "Envíos a Santo Domingo, Santiago y todo el país":** tiempos reales (3 días hábiles hasta 6 letras; 7–10 días en 15 cm), costo, express RD$500 y envío gratis desde RD$1,500 (RD$2,500 en el interior).
8. **H2 "Preguntas frecuentes sobre letras burbuja":** 5–7 preguntas en texto visible y marcadas con `FAQPage`:
   - ¿Qué son las letras burbuja?
   - ¿De qué material son?
   - ¿Cuánto cuesta un nombre en letras burbuja?
   - ¿Los imanes aguantan?
   - ¿Hacen envíos a Santiago?
   - ¿Puedo poner espacios, tildes o la Ñ?
   - ¿Cuánto tardan?
9. **Reseñas reales** de clientes, con provincia y foto.
10. **CTA final:** "Diseña tu nombre en 3D" y "Pedir por WhatsApp".

**Imágenes:**
- Nombra los archivos con la palabra clave: `letras-burbuja-iman-nevera-luna.webp`, `letras-burbuja-pared-cuarto-bebe-diego.webp`, `letras-burbuja-taller-santo-domingo.webp`.
- Escribe un `alt` descriptivo y natural, por ejemplo: "Letras burbuja rosas con el nombre ALMA sobre una repisa".

**Enlazado interno:** desde la portada, el menú, el pie, las páginas de regalos y el blog, enlaza a `/letras-burbuja/` con textos como "letras burbuja con nombre" y "letras burbuja en RD", no solo "Bubble Letters". Cambia también la etiqueta del menú a **"Letras burbuja"**.

**Portada (`/`):**
- Cambia el H1 a algo como *"Letras burbuja con nombre y cosas bonitas para tu perro, hechas en RD"*. Si el diseño lo pide, deja "Cosas bonitas para tu casa y tu perro" como frase visual y añade la palabra clave en el subtítulo y en el H2.
- Asegúrate de que "letras burbuja" aparezca de forma natural 4–6 veces en el texto visible (hoy solo 2).

### 3.3 Capturar la búsqueda informativa: "Generador de letras burbuja 3D"

Hoy la primera página de "letras burbuja" es de generadores de texto. Tú ya tienes **algo mejor: un generador 3D**.

- Convierte `/personaliza` en `/generador-letras-burbuja-3d/`.
- **Title:** "Generador de letras burbuja 3D gratis: escribe tu nombre | Sammens Studios".
- **H1:** "Generador de letras burbuja 3D".
- Añade 300–500 palabras de texto: cómo usarlo, qué son las letras burbuja, diferencia entre letras Unicode y letras físicas, y el CTA "¿Te gustó? Te la imprimimos en 3D".
- Añade botones de **"Descargar imagen PNG"** y **"Compartir mi diseño"**, con un enlace que guarde el nombre y los colores en la URL. Así la gente comparte tu web y consigues enlaces y menciones de forma natural.
- Atrae tráfico que hoy se va a los generadores Unicode, y una parte terminará comprando.

### 3.4 Datos estructurados (JSON-LD)

**En todas las páginas: `LocalBusiness`** (usa el subtipo `Store`). Si no quieres publicar la dirección exacta, pon solo ciudad y provincia más `areaServed`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://sammenstudios.com/#negocio",
  "name": "Sammens Studios",
  "description": "Taller en Santo Domingo de letras burbuja 3D con nombre y accesorios personalizados para perros.",
  "url": "https://sammenstudios.com/",
  "logo": "https://sammenstudios.com/assets/icono-512.png",
  "image": "https://sammenstudios.com/assets/og-letras-burbuja.jpg",
  "telephone": "+1-809-510-9779",
  "priceRange": "RD$175 - RD$3,000",
  "currenciesAccepted": "DOP",
  "paymentAccepted": "Transferencia bancaria",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Santo Domingo",
    "addressRegion": "Distrito Nacional",
    "addressCountry": "DO"
  },
  "areaServed": { "@type": "Country", "name": "República Dominicana" },
  "sameAs": [
    "https://www.instagram.com/TU_USUARIO",
    "https://www.tiktok.com/@TU_USUARIO",
    "https://www.facebook.com/TU_PAGINA"
  ]
}
</script>
```

Antes de publicarlo, revisa `addressRegion` y `paymentAccepted` y pon tus redes reales.

**En `/letras-burbuja/`: `Product` + `FAQPage` + `BreadcrumbList`:**

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "name": "Letras burbuja 3D con nombre",
      "description": "Letras burbuja impresas en 3D y terminadas a mano en Santo Domingo. Imán para nevera, letra de pared o de repisa, en 30 colores y acabado glossy o mate.",
      "image": ["https://sammenstudios.com/assets/letras-burbuja-iman-nevera-luna.webp"],
      "brand": { "@type": "Brand", "name": "Sammens Studios" },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "DOP",
        "lowPrice": "175",
        "highPrice": "975",
        "offerCount": "4",
        "availability": "https://schema.org/InStock",
        "seller": { "@id": "https://sammenstudios.com/#negocio" }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "¿Cuánto cuesta un nombre en letras burbuja en RD?",
          "acceptedAnswer": { "@type": "Answer", "text": "Desde RD$175 por letra en 5 cm. Un nombre de 4 letras en 8 cm cuesta RD$1,180. Pedido mínimo RD$600 y envío gratis en Santo Domingo desde RD$1,500 (RD$2,500 en el interior)." } },
        { "@type": "Question", "name": "¿De qué material son las letras burbuja?",
          "acceptedAnswer": { "@type": "Answer", "text": "Las imprimimos en 3D con PLA, un material de origen vegetal, y les damos el acabado a mano en nuestro taller de Santo Domingo." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://sammenstudios.com/" },
        { "@type": "ListItem", "position": 2, "name": "Letras burbuja", "item": "https://sammenstudios.com/letras-burbuja/" }
      ]
    }
  ]
}
</script>
```

Notas sobre este schema:
- Las respuestas del `FAQPage` tienen que ser **idénticas al texto visible** de la página.
- **No añadas `aggregateRating` hasta tener reseñas reales** publicadas en la página. Marcar reseñas inventadas va contra las normas de Google.
- Valida todo con la [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results).

**En `/perros/gala` y `/perros/duna`:** añade a cada `Offer` las propiedades `"availability": "https://schema.org/InStock"` y `shippingDetails`. Para la talla L, que está "Próximamente", usa `PreOrder` o déjala fuera. Corrige también el formato de los precios (`RD$2,249.60`).

---

## 4. SEO local: la palanca más fuerte para aparecer "en RD"

Para búsquedas con intención local, Google muestra primero el **mapa con 3 negocios** (el *local pack*) y después los resultados normales. Hoy ningún taller de letras burbuja ocupa ese espacio en RD.

1. **Crear y verificar el Perfil de Empresa en Google** (Google Business Profile):
   - **Categoría principal:** "Tienda de regalos". Secundarias: "Tienda de artículos de decoración" y "Tienda de accesorios para mascotas", o la más cercana disponible.
   - **Negocio de zona de servicio** si no atiendes al público: Distrito Nacional, Santo Domingo Este/Oeste/Norte, Santiago, etc.
   - **Descripción** con "letras burbuja con nombre" de forma natural.
   - **Productos:** "Letras burbuja – imán", "Letras burbuja – pared", "Comedero elevado Gala"… con precio y enlace a cada URL.
   - **Fotos reales:** taller, producto terminado y clientes. Sube algunas cada semana.
   - **Publicaciones** semanales con ofertas de temporada (Navidad ahora).
   - **Enlace a la web** con UTM: `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
2. **Reseñas en Google:** pide una reseña por WhatsApp tras cada entrega, con el enlace directo. Si el cliente menciona "letras burbuja" y su ciudad por su cuenta, mejor, pero no lo exijas ni lo guiones. Responde a todas.
3. **NAP consistente:** el mismo nombre ("Sammens Studios"), teléfono (+1 809-510-9779) y ciudad en la web, en Google, en Instagram, en TikTok, en Facebook y en directorios como Páginas Amarillas RD.
4. **Bio de Instagram y TikTok:** "Letras burbuja con nombre 🫧 hechas a mano en Santo Domingo · Envíos a todo RD", con enlace a `/letras-burbuja/`. Instagram es donde más se busca este producto en RD, y esos perfiles también salen en Google.

---

## 5. Autoridad (enlaces y menciones)

Un dominio nuevo sin enlaces tarda en subir. Con 10–20 menciones locales de calidad basta para este nicho.

- **Prensa local de estilo de vida y emprendimiento:** Listín Diario, Diario Libre, El Caribe, El Día y Acento. El Caribe ya publicó sobre la tendencia de [letras decorativas](https://www.elcaribe.com.do/gente/estilo/letras-el-accesorio-que-conquista-la-decoracion/). Propón la historia: "pareja dominicana imprime en 3D letras burbuja con su perro Brownie".
- **Colaboraciones:**
  - organizadoras de baby shower y decoradoras de cuartos infantiles;
  - tiendas de bebés;
  - veterinarias, peluquerías caninas y *pet shops* (para comederos y collares);
  - influencers de maternidad y mascotas de RD.

  Pide que te enlacen a la URL concreta (`/letras-burbuja/`).
- **Directorios y marketplaces:** Páginas Amarillas RD, la Fan Page de Facebook, Pinterest (pines de cada diseño enlazando a la web) y Google Maps.
- **Contenido que se comparte solo:** el generador 3D con "compartir mi diseño" y vídeos del proceso en TikTok o Reels con el enlace en la bio.

---

## 6. Contenido y calendario

| Cuándo | Página / artículo | Palabra clave |
|---|---|---|
| **Ya (diciembre)** | `/regalos/navidad/`: adornos y nombres navideños, con fecha límite de pedido | regalos de navidad personalizados RD |
| Enero | Blog: "Ideas de regalo para baby shower con el nombre del bebé" | regalo baby shower RD |
| Enero | Blog: "Qué son las letras burbuja (y cómo tener las tuyas en 3D)" | qué son las letras burbuja |
| Febrero | `/regalos/san-valentin/` | regalo personalizado San Valentín RD |
| Marzo | Blog: "Cómo decorar el cuarto de los niños con su nombre" | decoración cuarto niños nombre |
| **Abril–mayo** | `/regalos/dia-de-las-madres/` (en RD es el último domingo de mayo) | regalo día de las madres RD |
| Julio–agosto | Regreso a clases: etiquetas e imanes con nombre | – |
| Siempre | Blog para perros: "¿A qué altura debe estar el comedero de tu perro?" | altura comedero perro |

Publica 2 piezas al mes como mínimo. Cada una debe enlazar a `/letras-burbuja/` o a la página de producto correspondiente.

---

## 7. Medición

1. **Google Search Console:** verifica el dominio, envía `sitemap.xml` y pide la indexación de `/letras-burbuja/` con "Inspeccionar URL". Revisa cada semana **Rendimiento → Consultas** filtrando por "burbuja".
2. **Bing Webmaster Tools:** importa la configuración desde Search Console (son 5 minutos).
3. **GA4:** registra el evento de clic en "Enviar pedido por WhatsApp" como conversión, para saber qué páginas y búsquedas venden.
4. **KPIs a 90 días:**
   - `/letras-burbuja/` indexada;
   - top 10 en "letras burbuja con nombre" y "letras burbuja RD";
   - aparición en el *local pack* para "letras burbuja Santo Domingo";
   - más de 15 reseñas en Google;
   - clics orgánicos semanales en aumento.

---

## 8. Plan de 30 / 60 / 90 días

| Plazo | Tareas |
|---|---|
| **Semana 1** | Canonical autorreferente en todas las secciones. Crear `/letras-burbuja/` como página real prerenderizada (§3.2), con 301 desde `/bubble-letters`. Sitemap completo. `noindex` en `/pagar`. Schema `Store` + `Product` + `FAQPage`. Imagen OG en JPG. Search Console y envío del sitemap. Crear el Perfil de Empresa en Google. |
| **Semanas 2–4** | Subpáginas: imanes, pared/cuarto de bebé y repisa. `/generador-letras-burbuja-3d/` con texto y botón de compartir. `/regalos/navidad/`. Pedir reseñas a todos los clientes recientes. Bios de redes. Páginas Amarillas. |
| **Días 30–60** | Ampliar Gala y Duna. Primeros 2 artículos del blog. Contactar 5 colaboradores (baby shower, veterinarias, influencers). Nota de prensa local. Pinterest. |
| **Días 60–90** | Revisar Search Console: qué consultas entran y en qué posición. Reforzar las páginas en posiciones 5–15 con más texto, preguntas frecuentes y enlaces internos. Preparar Día de las Madres desde abril. |

---

### Fuentes de la investigación de resultados (30/11/2026)

- Resultados para "letras burbuja RD", dominados por generadores Unicode:
  - [letrasbonitas.com.es](https://letrasbonitas.com.es/burbuja/)
  - [letrasbonitas.pro](https://letrasbonitas.pro/letras-de-burbuja/)
  - [generadordeletrasonline.com](https://generadordeletrasonline.com/letras-burbuja/)
  - [tipos-de-letras.org](https://tipos-de-letras.org/letras-de-burbuja/)
- Resultados para imanes y letras con nombre en RD, sin talleres locales:
  - [eBay RD](https://do.ebay.com/b/Handmade-Acrylic-Refrigerator-Magnets/20644/bn_90853295)
  - [Shein](https://m.shein.com/ec/Customized-Refrigerator-Magnets-c-11135.html)
  - [Etsy](https://www.etsy.com/listing/4405064696)
- Prensa local sobre la tendencia: [El Caribe](https://www.elcaribe.com.do/gente/estilo/letras-el-accesorio-que-conquista-la-decoracion/)
