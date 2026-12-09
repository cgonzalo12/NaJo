# Najo — Landing page consultorio odontológico

Landing de una sola página para Najo (odontología integral y belleza facial), Florencio Varela.
Objetivo principal: que el visitante escriba por WhatsApp para pedir turno o por una urgencia.

## Fuente de contenido
- Todo texto, dato y link sale de CONTENIDO.md. No inventar tratamientos, reseñas, títulos ni datos.
- Si algo figura como [A COMPLETAR] o [CONFIRMAR], dejar un placeholder visible y avisarme.
- Las reseñas son solo las reales que estén en CONTENIDO.md, sin editarlas.

## Stack
HTML + CSS + JavaScript vanilla. Sin frameworks ni build step.
Deploy en Netlify desde la rama main.

## Estructura
- index.html
- css/styles.css (todo el CSS acá, nada inline)
- js/main.js (menú mobile, scroll suave, año del footer; nada más salvo que lo pida)
- assets/logo/ (SVG) y assets/img/ (WebP ya optimizados)

## Marca
- Verde agua #68C1B4 (principal, botones, acentos)
- Gris oscuro #313131 (texto y fondos oscuros)
- Gris claro #ACB5BC (texto secundario, bordes)
- Fondo blanco o blanco cálido; mucho aire, estética limpia y luminosa
- Definir los colores como variables CSS en :root
- Logos: najo-logo-horizontal.svg en el header; najo-logo-horizontal-fondo-oscuro.svg sobre fondos oscuros; najo-logo-vertical.svg para usos verticales
- Tipografía: una sans geométrica redondeada que acompañe al logo (proponer opciones de Google Fonts antes de elegir)
- Tono: cercano, profesional, tranquilizador. Español rioplatense (vos).

## Reglas técnicas
- Mobile-first; probar a 375px, 768px y 1280px
- HTML semántico (header, nav, main, section, footer), un solo h1
- Accesibilidad: alt descriptivo en imágenes, contraste AA (ojo: texto blanco sobre #68C1B4 da contraste 2,1:1 y no pasa AA en ningún tamaño; en botones verdes usar texto #313131, que da 6,1:1, o un verde más oscuro), foco visible, botones con texto claro
- Imágenes con width/height y loading="lazy" (salvo la del hero)
- Links externos con rel="noopener"
- SEO: title, meta description, Open Graph, favicon y datos estructurados Dentist (ver CONTENIDO.md)
- Usar solo las imágenes de assets/img/. Nunca la foto original de la tomografía.

## Flujo de trabajo
Investigar → proponer plan → esperar mi aprobación → implementar → verificar → proponer commit.
- Nunca hacer commit ni push sin mi aprobación.
- Una sección por rama (feat/hero, feat/tratamientos, etc.).
- Al terminar cada sección, decirme qué revisar en el navegador.
