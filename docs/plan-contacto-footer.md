# Plan: Contacto + Footer (secciones 7 y 8 de CONTENIDO.md)

Rama: `feat/contacto-footer` (desde `main`, con el PR #7 de Opiniones ya mergeado).
Estado: aprobado.

## Contacto (en la `section--dark` `#contacto` que ya existe)

- **Encabezado:** título "Pedí tu turno" y la bajada tal cual CONTENIDO.md.
- **Botones:**
  - "Pedir turno por WhatsApp": `btn--primary`, mensaje general, `target="_blank" rel="noopener"`.
  - "Llamar": `btn--secondary` en su versión para fondo oscuro, `href="tel:+5491138685402"`, sin `target`.
  - En mobile van uno al lado del otro si entran.
- **Datos en una lista de definición (`<dl>`):** Dirección, Horario y Cobertura, con el texto exacto de CONTENIDO.md
  ("atención particular, con reintegro de obras sociales", con coma).
- **Mapa:**
  - iframe con `https://www.google.com/maps?q=Buenos+Aires+3173,+Florencio+Varela,+Buenos+Aires&output=embed`
    (embed sin API key).
  - Atributos: `loading="lazy"`, `title="Mapa: Najo en Buenos Aires 3173, Florencio Varela"` y
    `referrerpolicy="no-referrer-when-downgrade"`.
  - Envoltorio con `aspect-ratio: 4 / 3`, `border-radius` igual al de las fotos y fondo de color mientras carga.
  - Debajo, el link "Cómo llegar" a `https://www.google.com/maps/dir/?api=1&destination=…`, que abre en otra
    pestaña. Lleva un texto oculto "(se abre en otra pestaña)" para lectores de pantalla.
- **Layout:**
  - Mobile: encabezado, botones y datos arriba; mapa y "Cómo llegar" abajo.
  - Desde 768px: grilla de 2 columnas, datos a la izquierda y mapa a la derecha, alineados arriba.

## Footer (continúa la franja oscura)

- **Contenido:**
  - Logo `najo-logo-horizontal-fondo-oscuro.svg` con `width`/`height` y `alt="Najo"` (el lema va al lado como texto).
  - "Odontología integral y belleza facial".
  - Un `<address>` con la dirección, WhatsApp ("+54 9 11 3868-5402", link con el mensaje general) e
    Instagram ("@odontologianajo").
  - Matrículas: "Od. Nadia Capararo `<abbr title="Matrícula Provincial">M.P.</abbr>` 25.098 ·
    Od. José Ignacio Tesone M.P. 25.099".
  - Copyright: queda el `<p>` actual con `#year`. main.js no cambia.
- **Layout:**
  - Mobile: todo apilado.
  - Desde 768px: logo y lema a la izquierda, contacto al centro, matrículas a la derecha, y una línea fina
    arriba del copyright.
- **Sin headings en el footer:** el único h1 y la jerarquía de h2 no cambian.

## Contraste AA sobre #313131

- Texto principal #f4f6f7: 11,6:1.
- Texto secundario #ACB5BC (dt, lema, copyright): 6,2:1.
- Links #68C1B4: 6,1:1.
- Botón verde con texto #313131: 6,1:1.
- Botón "Llamar" con borde y texto #f4f6f7: 11,6:1.
- Foco: anillo verde, ya definido para la franja oscura.

## Botón flotante

- El footer ya tiene un relleno inferior extra de unos 72px para el botón flotante.
- A 375px, con el scroll al final de la página, medir que el botón no se superponga con ningún texto ni link
  del footer. Si se superpone, ajustar el relleno.

## Verificación

- 375, 768 y 1280px: capturas de Contacto y del footer; sin desborde horizontal.
- Contraste calculado.
- Superposición del botón flotante (375px, scroll al final).
- Consola sin errores.
- Links externos con `target="_blank" rel="noopener"`.

## A tener en cuenta

- El mapa de Google carga contenido y cookies de terceros cuando el usuario llega a la sección.
  Con `loading="lazy"` no frena la carga inicial. Un aviso de cookies no está en CONTENIDO.md; no se agrega.
