# CONTEXTO — Landing de la masterclass de Lucas Foscaldi

Documento vivo. Se actualiza después de cada fase. Si otra persona u otra
cuenta de Claude continúa el proyecto, empieza por aquí (y por `AGENTS.md`).

Última actualización: 2026-12-12, ronda de feedback del cliente (ver el final del documento).
implementación). QA en curso.

---

## 1. Propósito

Landing de conversión para tráfico pago (Meta Ads: Instagram y Facebook) de
la **masterclass gratuita y en vivo** de Lucas Foscaldi:

> Cómo superar los USD 10.000 mensuales trabajando con pocos clientes como
> Director de Marca Personal. Martes 15 de diciembre, 19 h (Argentina).

Un objetivo: **reservar el lugar** (registro en 2 pasos).

Es un proyecto independiente: no comparte identidad, componentes ni conceptos
con ATV, Juan IA, Leverage ni otros proyectos de la agencia.

## 2. Fuentes del copy (verdad única)

| Fuente | Uso |
| --- | --- |
| https://foscaldi.com/clase/ (leída el 2026-12-11) | Promesa, bajada, programa (5 capítulos), biografía, 5 testimonios, textos del formulario, fecha y hora (`EVENT_DATE = 2026-12-15T19:00:00-03:00`) |
| https://foscaldi.com/gracias | Detalle de los 2 regalos, pasos posteriores al registro, grupo de WhatsApp y calendario |
| Captura `screencapture-foscaldi-clase-2026-12-11-23_29_59` | Composición y dirección visual de referencia |
| Brief del 2026-12-11 (rediseño premium) | Requisitos de diseño, conversión, performance y QA |

**Conflicto resuelto:** la beta local anterior (2026-11-20) era otra oferta:
"CLASE", con solicitud de ingreso y formulario de aplicación. El brief y la
página publicada definen la masterclass, así que la landing es de la
masterclass. No se mezclaron las ofertas. La beta de CLASE completa (código,
docs y README) quedó en `_respaldo/beta-clase-2026-11-20.tar.gz`.

Todo el copy vive en `src/app/(lucas-foscaldi)/content.ts`. No se agregaron
promesas, cifras ni testimonios. Lo único nuevo es el aviso de resultados no
típicos en la sección de alumnos, que requiere aprobación (ver
`PENDIENTES-CLIENTE.md`).

## 3. Identidad de marca

Formal, elegante, minimalista: autoridad, experiencia de negocio,
sofisticación. Referencia: revista de negocios premium, no curso online.

## 4. Dirección creativa: "Editorial nocturno"

- **Color:** monocromo. Negro profundo `#090909`, carbón `#1a1a1a`, papel
  cálido `#f2eee8`. El único color funcional es el punto rojo de "En vivo"
  (`#e0352b`).
- **Tipografía (actualizada el 2026-12-12):** Cormorant Garamond solo en
  redonda y mayúsculas para los titulares. El énfasis manuscrito usa **Biro
  Script Plus**, que reemplaza a la itálica de Cormorant. Todos los números
  van en **Helvetica Now Display Regular**: las piezas numéricas (10.000,
  contador, índices) y los dígitos dentro de la serif (`unicode-range` 0-9,
  `size-adjust` 88 %). Las fuentes son archivos del cliente, recortadas a
  Latin-1 en `_fonts/` (53 KB + 24 KB).
- **Grano:** capa fija con ruido SVG claro y oscuro sobre toda la página
  (opacidad 0,16). Se mueve a saltos lentos y queda quieta con reduced-motion.
- **Tipografía (versión original):**
  - Cormorant Garamond (serif de la marca en la página publicada) para los
    titulares, en mayúsculas, con itálica solo para el énfasis.
  - Manrope para el texto, el formulario y las etiquetas (versalitas con
    0,22 em de espaciado).
  - Se retiraron Instrument Serif y Courier Prime de la beta de CLASE.
- **Fotografía:** blanco y negro con contraste natural (`.lf-bn`) para todas
  las fotos. El video (VSL y testimonios) queda en color: lo vivo, en color;
  lo documental, en blanco y negro.
- **Composición:** cada sección tiene su propia composición, sin repetir el
  mismo fondo. Filetes finos de 1 px, esquinas de 2 a 3 px y sombras profundas
  solo en el video y el formulario.
- **Movimiento:** sutil, con propósito y sin librerías (CSS + 3
  IntersectionObserver).

## 5. Estructura final

| # | Sección | Archivo | Composición | Movimiento |
| --- | --- | --- | --- | --- |
| 1 | Hero | `_sections/Hero.tsx` | Una pantalla exacta (100svh) en todos los tamaños: barra superior → titular ("USD" + "10.000" en Helvetica con degradé gris) → **VSL en ventana macOS** (`VideoVsl`, una sola instancia) → CTA (abre el popup) + nota con icono de video + fichas de horario con banderas SVG. Escena del estudio en B/N sin velo (en móvil, foto vertical y velo oscuro). Promesa, video y CTA forman un bloque compacto (huecos iguales de 16 px en móvil y hasta 28 px en escritorio, sin `space-between`); el alto que sobra queda arriba y abajo del bloque. El ancho de la ventana se calcula con `svh` (`.lf-hero__video .lf-ventana`): en escritorio más angosta que el contenido, en móvil todo el ancho. Tamaños del titular con `min(vw, svh)`. **Pantallas bajas:** con alto ≤ 44 rem (704 px) se ocultan las fichas de horario; con ≤ 33 rem, también la nota. El botón siempre queda dentro de la primera pantalla | Entrada del titular por líneas. "10.000" cuenta en ~1,3 s. "Director de Marca Personal" se escribe. La ventana del video carga casi plana (5°, escala 0,975) y se aplana por completo con los primeros 45 % de pantalla de scroll (`animation-timeline: scroll(root)`, respaldo rAF; plana con reduced-motion). Paralaje del fondo |
| 2 | Registro | `_sections/Registro.tsx` | Ya sin video (pasó al hero). Filete fino que separa del hero, formulario en papel y, en escritorio, ficha del evento (hora rotando por país, `HoraPaises.tsx`) y cuenta regresiva. En móvil, el formulario va primero. Se quitó el efecto "el video cede" | Tablero split-flap cada 5 s (quieto con reduced-motion) |
| 3 | Programa | `_sections/Programa.tsx` + `ProgramaLista.tsx` | Índice fotográfico: marco sticky con la foto y el número del capítulo activo, y la lista numerada de los 5 capítulos. El 05 muestra los 2 regalos como dos fichas. En móvil, cada capítulo lleva su foto | Fundido cruzado de fotos y resaltado del capítulo en el centro de la pantalla. Sin secuestro del scroll En celular (< 768 px, con movimiento permitido) los 5 capítulos son tarjetas apiladas tipo mazo: cada una es sticky y la siguiente sube y se apila encima; las anteriores asoman arriba, achicadas y oscurecidas (`ProgramaPila.tsx`, `.lf-pstack`, `view-timeline` por tarjeta y `timeline-scope`; respaldo rAF con `--p`). Con reduced-motion, lista simple. Tablet conserva el carrusel |
| 4 | Tira | `_sections/Tira.tsx` | "4 años viajando por el mundo…": dos filas de fotos en sentidos opuestos | Marquesina lenta (70 y 85 s), con pausa al pasar el mouse. Con reduced-motion, una fila quieta y deslizable |
| 5 | Lucas | `_sections/Lucas.tsx` | Página "de revista" en papel: nombre a todo el ancho ("LUCAS" / *Foscaldi*), con el retrato en B/N al lado del apellido. **La biografía se muestra completa siempre** (se quitó "Leer más" y `LeerMas.tsx`). En escritorio el retrato es sticky y acompaña la lectura. En móvil, foto arriba y texto debajo | El nombre se cierra desde los lados y el retrato se revela |
| 6 | Alumnos | `_sections/Alumnos.tsx` + `AlumnosVitrina.tsx` | Caso destacado (video y resultado en serif) con el índice de los 5 casos, que muestra nombre y cambio de rol. Lleva el aviso de resultados no típicos | Fundido al cambiar de caso. Sin autoplay |
| 7 | Cierre + pie (fusionados) | `_sections/Final.tsx` + `AjusteFinal.tsx` | Un solo bloque: foto de Dubái en B/N y, encima, texto **centrado y corto**: titular en serif, una línea manuscrita y el CTA (abre el popup). En escritorio el texto va arriba, sobre el cielo, sin tapar a Lucas; en celular va abajo, al alcance del pulgar. Pie en la base. Queda debajo de la landing (sticky, `bottom: 0`, detrás de `<main>`): al terminar "Casos reales" el contenido sube como una cortina. Si no entra en la pantalla, `AjusteFinal` lo devuelve al flujo normal | La foto se acerca y el texto sube mientras se descubre (línea de tiempo = salida de `<main>`, `timeline-scope`) |
| — | Barra fija | `_components/BarraFija.tsx` | CTA abajo en móvil y arriba en escritorio. Se esconde en el hero, el formulario y el cierre | Deslizamiento |

El CTA del hero lleva con scroll suave al formulario en línea (`#registro`); todos los demás ("Reservar mi lugar") abren el **popup de registro** (`RegistroPopup.tsx`: modal centrado con vidrio en todos los tamaños, con el mismo `RegistroForm`). El formulario en línea (`#registro`) se mantiene como tarjeta del
formulario, a un scroll del hero.

## 6. Arquitectura técnica

- Next.js 16.4.6 (App Router), React 19.2, Tailwind 4 y TypeScript. Sin
  dependencias nuevas.
- Landing en `src/app/(lucas-foscaldi)/`, que sirve `/` y `/gracias`.
- Estilos en `landing.css`, bajo `.lp-lucas-foscaldi` y dentro de
  `@layer components`.
- Fuentes en `fonts.ts` (`next/font`), aplicadas solo en el layout de la
  landing.
- Componentes cliente: `VideoVsl`, `RegistroForm`, `Contador`,
  `CifraContador`, `ProgramaLista`, `AlumnosVitrina`, `BarraFija`,
  `Grano`, `AjusteFinal` y, para celular, `ProgramaCarrusel`,
  `AlumnosGaleria`, `RevelarFoto` y `CarruselControles` (con el hook
  `useCarrusel`). El resto son Server Components.
- Imágenes con `next/image` e imports estáticos de `_assets/*.webp`. La
  miniatura del VSL es remota (`remotePatterns` de Panda en `next.config.ts`).
  Calidades permitidas: `[75, 85]`.

### Cambios al núcleo (compatibles y documentados)

| Archivo | Cambio |
| --- | --- |
| `src/lib/site.ts` | `requireConsent: false` (como la página publicada) y `passthroughAnswers`, que mantiene las claves que GHL ya mapea |
| `src/lib/leads/server/webhook.ts` | Además de `answer_*`, envía con su clave original las respuestas listadas en `passthroughAnswers`. Nunca pisan claves del núcleo |
| `src/lib/analytics.ts` | `trackLead` acepta `value` y `currency`. Nuevo `trackCustomEvent` (fbq `trackCustom` + dataLayer) |
| `src/lib/leads/useLeadForm.ts` | `submit(fields, conversion)` con valor y eventos propios. `thanksPath` admite una URL absoluta (navega con recarga completa) |
| `src/lib/tracking-config.ts`, `Tracking.tsx` y `ConsentGatedScripts.tsx` | Proveedor Atribu (`NEXT_PUBLIC_ATRIBU_KEY`) como marketing, con el parche de `sendBeacon` de la página publicada |
| `src/content/ui.ts` | Mensajes de validación adaptados a la masterclass |
| `next.config.ts` | `remotePatterns` (Panda) y `qualities: [75, 85]` |
| `.env.example` / `.env.local` | `NEXT_PUBLIC_ATRIBU_KEY` (vacía) |

## 7. Integraciones existentes (preservadas)

| Integración | En la página publicada | En la landing nueva |
| --- | --- | --- |
| Registro | `fetch` del navegador directo al webhook de GHL; redirección a `/gracias` a los 1,5 s aunque el envío no haya terminado | `useLeadForm` → `/api/leads` (validación en el servidor) → webhook de GHL (`LEADS_WEBHOOK_URL`). Éxito solo con confirmación de entrega |
| Campos | name, email, phone, revenue_range, revenue_floor, calificado, page, utm_*, fbclid, fbp, fbc, referrer, event_id | Las mismas claves en el primer nivel del payload, más las del núcleo |
| Teléfono | Normalización a internacional (+549…, 0 y 15, código escrito a mano) | Misma lógica (`telefonoCompleto`), más la corrección de República Dominicana con número completo |
| Calificación | Facturación ≥ USD 1.500 → `calificado: "si"` y evento `LeadCalificado` | Igual |
| Meta Pixel | `Lead` (value = piso de facturación, USD) y `trackCustom LeadCalificado` (eventID + "-cal") | Igual, disparados después de confirmar la entrega. También van a dataLayer (`generate_lead`, `LeadCalificado`) |
| Atribu | Tracker con `ATRIBU_INTERCEPT_FBQ` y parche de beacon | Igual, vía `NEXT_PUBLIC_ATRIBU_KEY`, con consentimiento |
| Página de gracias | https://foscaldi.com/gracias | La misma (`LANDING.thanksPath`). También quedó una `/gracias` local con lo esencial |
| VSL | PandaVideo `49ad7f0d-…`, autoplay silenciado con aviso "Pulse aquí" | Mismo video, con fachada: la miniatura carga primero y el reproductor de Panda se monta al tocar play (sonido por gesto del visitante) |
| Contador | `EVENT_DATE` | Mismo dato. Desaparece al empezar la clase |
| Honeypot | `website` | `website` → `hp` del núcleo |

**Sin verificar en producción:** la entrega real a GHL, el Pixel y Atribu (no
hay IDs cargados en local y no se enviaron registros reales). Ver
`PENDIENTES-CLIENTE.md`.

## 8. Decisiones de responsive

- Mobile-first. El hero ocupa como máximo `100svh`; la cifra escala con `vw`
  y topes. "mensuales trabajando / con pocos clientes como" van en dos líneas
  fijas: el tamaño de esas líneas se limita a `(100vw − 2 × margen) / 14`, así
  que la línea más larga entra entera desde 320 px.
- En móvil, el formulario aparece antes que la ficha del evento, y el VSL
  justo después del CTA del hero.
- Programa: en celular y tablet (< 1024 px) es un índice de los 5 temas más
  una fila de tarjetas que se deslizan (ver "Experiencia móvil premium").
  En escritorio sigue el índice fotográfico sticky.
- Alumnos: en celular y tablet, galería de un caso por vez; en escritorio,
  la vitrina de siempre.
- Tira: las alturas bajan en móvil y el contenido se puede tocar sin
  interferir con el scroll vertical.
- Lucas: el nombre escala con `17.5vw`, el retrato va a todo el ancho y los
  hitos pasan a una columna.
- Barra fija: abajo en móvil (con `safe-area`) y arriba en escritorio.
- Campos con 16 px o más (sin zoom en iOS), `inputMode` y `autoComplete`
  correctos, y el selector de país nativo.

## 9. Movimiento y accesibilidad

- Todo el movimiento depende de `prefers-reduced-motion: no-preference`. Lo
  ligado al scroll está además dentro de `@supports (animation-timeline:
  view())`: sin soporte, el contenido se ve en su estado final.
- Sin secuestro del scroll, sin pantallas de carga y sin contenido oculto por
  JavaScript.
- Un `<h1>`. Cada campo con `<label>`. Errores con `aria-invalid` y
  `aria-describedby`. Paso anunciado con `aria-live` y foco gestionado al
  cambiar de paso.

## 10. Pruebas

Ver la sección "Resultados de QA" (se completa al final de la fase 5).

- `tsc --noEmit`: ✔ sin errores (2026-12-11).
- `telefonoCompleto`: 10 casos probados (AR con y sin 9, 0 y 15; ES; CO; RD).

### Ajustes del 2026-12-12 (pedido de Bruno)

- Lucas: "Leer más" al estilo de Pilar Sousa y retrato sticky (verificado a
  1440 px y 375 px).
- Cierre y pie fusionados, con aparición tipo cortina debajo de "Casos
  reales" (verificado a 1440×900, 375×667 y 320×640). La barra fija pasó a
  medir con scroll + rAF: con IntersectionObserver, un salto de scroll dejaba
  la barra tapando el pie.
- Titular del hero en dos líneas fijas, responsive (verificado a 320, 375 y
  1280 px).

### Ajustes del 2026-12-12, segunda tanda

- Grano sutil sobre toda la página.
- Tipografías del cliente: Biro Script Plus para el énfasis y Helvetica Now
  Display para los números.
- Cierre: el texto va a la derecha desde 768 px (el degradé oscuro pasa a
  ese lado). En móvil sigue a todo el ancho.
- La foto de Lucas solo queda fija (sticky) con "Leer más" abierto. Se quitó
  la animación de zoom ligada al scroll.

### Refinamientos finales y microinteracciones (2026-12-12)

**1. Cifra animada "USD 10.000"** (`_components/CifraContador.tsx`)
- Sube de 0 a 10.000 en 1,8 s con desaceleración (ease-out exponencial). Empieza
  250 ms después de la carga, junto con la entrada del titular, y corre una sola
  vez por visita.
- El texto se escribe directo en el nodo con requestAnimationFrame, sin
  re-renders de React. Formato con punto de miles siempre (1.000–9.999
  también).
- Sin saltos: un fantasma invisible con "10.000" reserva el ancho, y el número
  animado queda pegado a "USD". Se usan cifras proporcionales: con `tnum`,
  Helvetica le daba al punto el ancho de un dígito ("10 . 000").
- El número está oculto hasta que JS toma el control, así nunca se ve
  "10.000 → 0" al hidratar. Si la hidratación tarda más de 1,5 s, o no hay JS,
  el CSS lo muestra a los 1,6 s con el valor final. Con reduced-motion se ve el
  valor final de entrada.
- Medido: ancho del titular constante (801 px a 1440) durante toda la
  animación.

**2. "Pulse aquí para activar el sonido"**
- Es el aviso del reproductor de Panda, dentro de su iframe: no se le puede
  cambiar el estilo desde la landing.
- Solución: embed con `autoplay=true&smartAutoplay=true&mutedIndicatorIcon=false`
  (parámetros documentados por Panda). Con el gesto del visitante, Panda
  reproduce CON sonido. Si el navegador lo bloquea (iOS), el aviso rojo queda
  apagado y aparece el indicador propio `.lf-sonido`: una placa negra con
  parlante en un círculo de papel, ondas que aparecen en secuencia y el texto
  "Tocá para activar el sonido". Todo el video es el área táctil.
- Al tocar, la API de Panda (api.v2.js, cargada recién al dar play) hace
  `setCurrentTime(0)` + `setVolume(1)` + `play()`. Es lo mismo que hacía el
  aviso original: arranca desde el principio con sonido.
- Verificado en Chrome: reproduce con sonido (`isMuted() = false`, volumen 1)
  y no aparece el aviso rojo. El indicador propio se revisó visualmente. Falta
  probar en un iPhone real el caso en que el audio se bloquea.

**3. Copy precautorio**
- Se quitó el aviso "Testimonios de alumnos de Lucas. Son resultados
  individuales…", que no está en foscaldi.com/clase.
- No se encontró otro texto defensivo agregado. Se mantienen los que vienen de
  la página publicada: "Al registrarte aceptás que te contactemos por email y
  WhatsApp" y "Sin costo · Cupos limitados. El acceso te llega por email".
- Divulgación de ingresos: la referencia no tiene ninguna y no hay una
  obligación legal identificada para este mercado. Queda como recomendación
  para el cliente (PENDIENTES-CLIENTE.md, punto 5), no en la página.

**4. Grano de película** (`_components/Grano.tsx` + `.lf-grano` en el CSS)
- Por qué se cortaba la versión anterior:
  - era una capa de 2,2 × 2,2 pantallas por encima de todo, con un fondo SVG
    `feTurbulence` que el navegador re-rasterizaba al moverse (y en móvil
    descartaba y volvía a pintar teselas);
  - `steps(6)` se aplicaba entre cada par de fotogramas clave, y el 100 %
    repetía al 0 %: un fotograma duplicado en cada vuelta, es decir, una pausa.
- Ahora:
  - dos PNG de 160 px (6 KB cada uno) en una capa `position: fixed` del tamaño
    de la pantalla, recortada a su superficie con `clip-path: inset(0)`;
  - deriva lineal continua de 24 s y 31 s en direcciones distintas, que recorre
    múltiplos exactos de 160 px (el bucle no se nota), solo con `transform`;
  - en móvil, una sola textura; con reduced-motion, quieta;
  - un IntersectionObserver apaga la capa de las superficies fuera de pantalla
    (`display: none`), sin estado de React.
- Capas: el grano va en z-index −1 DENTRO de cada superficie (hero, contenido
  oscuro, página de Lucas en variante oscura, bloque final). El texto, el
  formulario, los botones, las fotos y los videos quedan por encima y limpios.
- Medido a 1280 px: 180 frames seguidos con 6,9 ms de promedio (144 Hz), sin
  frames largos, y solo 2 animaciones de grano activas a la vez.

**5. Pie en móvil**
- Primera fila: LUCAS FOSCALDI a la izquierda, "Privacidad | Cookies" a la
  derecha. Segunda fila: "© 2026. Todos los derechos reservados." centrado.
- Desde 768 px, una sola fila como antes.
- Verificado a 320 px: sin desborde, 83 px de alto. En escritorio, 54 px.

### Ajustes del hero (2026-12-12, noche)

- La fecha ("Martes 15 de diciembre") pasó a la barra superior, junto a "En
  vivo". En celular dice "En vivo · 15 dic".
- Se quitó del hero la línea "Martes 15 de diciembre · 19 h ARG · Masterclass
  gratuita". Lo gratuito sigue en "Acceso 100% gratuito · Clase en vivo",
  debajo del CTA. El contenido del hero subió (menos aire arriba).
- Horarios del hero en fichas (`Horarios variante="badges"`): entrada
  escalonada después del CTA y un brillo tenue que las recorre de a una cada
  7 s. Con hover, suben 2 px. En el registro y en el cierre siguen como lista.
- Grano con menos densidad: un tercio de los píxeles con punto, contra todos
  antes. También tiene menos opacidad.

### Cierre y pie simplificados (2026-12-12)

- Del cierre se quitaron la etiqueta "Masterclass gratuita · En vivo", la nota
  "Acceso 100% gratuito · Clase en vivo" y los horarios. Quedan la frase y el
  CTA.
- Del pie se quitaron los enlaces "Privacidad | Cookies", a pedido. Las rutas
  `/privacidad` y `/cookies` siguen existiendo. Si se activa el banner de
  cookies o algún mercado lo exige, conviene volver a enlazarlas (ver
  PENDIENTES-CLIENTE.md, punto 6). El pie ahora tiene marca y ©, en una fila
  desde 480 px y apiladas y centradas en celulares.

### Experiencia móvil premium (2026-12-12)

Objetivo: que en el celular la página no sea "el escritorio apilado", sino una
secuencia pensada para el pulgar, con el formulario como punto de llegada. El
escritorio no se rediseñó: cada cambio vive en media queries de celular o en
componentes que solo se muestran por debajo de 1024 px (`.lf-solo-movil` /
`.lf-solo-escritorio`).

**Hero.** En celular la foto de fondo es otra (`capitulo-regalos`: Lucas en su
escritorio de noche), porque el centro de la escena del estudio queda negro en
vertical. Se resuelve con `getImageProps` + `<picture>` y
`media="(max-width: 767px)"`: cada dispositivo descarga una sola foto. Al
cargar, la foto se acerca de 1,12 a 1 (2,8 s; solo sin reduced-motion). La
cifra animada USD 10.000 se mantiene. Los horarios quedan siempre en 2 + 2.

**Del video al formulario.** Al salir de pantalla, el video se achica y se
apaga (`animation-timeline: view()`, escala 0,9 y opacidad 0,25), así el
formulario queda solo como protagonista. El formulario no tiene animaciones
ni nada encima. El CTA del hero lleva a `#registro` con 24 px de aire.

**Píldora flotante "Reservar mi lugar".** Abajo, centrada, con `safe-area`.
Aparece cuando el CTA del hero salió de la pantalla. Se esconde mientras haya
en pantalla: el CTA del hero, el video, el formulario, la galería de
testimonios (para no tapar controles) o el botón propio de una sección
(`data-barra="movil"`, solo < 1024 px, para no apilar dos botones iguales).
Desde el final de "Casos reales" queda escondida: el cierre tiene su botón.

**Programa.** Índice con los 5 temas a la vista (se entiende todo sin tocar
nada); cada tema es un botón que lleva a su capítulo. Debajo, tarjetas
editoriales con scroll-snap nativo: foto B/N 4:5, número grande en Helvetica,
tema, título y texto aprobado. La siguiente tarjeta asoma por el borde. Pie
con contador "01 / 05", barra de progreso y flechas de 44 px. La tarjeta de
regalos usa foto 4:3 porque tiene el doble de texto: así las cinco miden
parecido y no queda un hueco bajo las demás. Al deslizar, la tarjeta que sale
se achica un poco (`view(inline)`, opcional).

**Lucas.** El retrato pasa a todo el ancho y sube debajo del nombre:
"Foscaldi" queda montado sobre la foto con `mix-blend-mode: difference`
(se lee en blanco sobre la foto y en negro sobre el papel). La foto se revela
una sola vez al entrar (recorte + escala; `RevelarFoto`), y se omite si ya
estaba en pantalla al cargar o con reduced-motion. El "Leer más" no cambió.

**Casos reales.** Galería de un caso por vez, con el siguiente asomando,
contador, progreso y flechas. Sin autoplay. Al cambiar de caso o salir de
pantalla, el video se pausa. Los videos no se descargan hasta acercarse: solo
el activo y el siguiente piden metadatos (`preload`). Sobre el video,
`touch-action: pan-y pinch-zoom` evita que un gesto sobre los controles mueva
la galería.

**Rendimiento.** Animaciones solo con `transform`, `opacity` y `clip-path`.
El estado de los carruseles se escribe en el DOM (atributos y una variable
CSS) desde un `requestAnimationFrame`, sin re-renderizar React al deslizar.
Imágenes con `loading="lazy"` salvo la del hero; la foto del cierre lleva
`fetchPriority="low"` porque está fija detrás del contenido y el navegador la
considera visible desde el inicio. Ojo al medir en local: al recargar, Chrome
saca de su caché en memoria todas las fotos ya vistas y parece que el lazy
loading no funciona. Con caché vacía, a 390 px solo bajan la foto del hero, la
miniatura del video y la del cierre.

**Accesibilidad.** Pistas con `tabIndex=0` (se recorren con las flechas del
teclado) y `aria-label`; botones del índice con `aria-current`; flechas de 44
px con nombre accesible ("Capítulo: siguiente"). El contador y la barra son
decorativos (`aria-hidden`): cada caso se anuncia como "2 de 5: nombre" y cada
capítulo tiene su título.
Si el foco de teclado entra al cierre antes de descubrirlo, la página baja
hasta el final (`AjusteFinal`).

**QA hecho (dev server, navegador de escritorio emulando el ancho):**

- 320×568, 360×740, 375×667, 390×844, 393×852, 414×896, 430×932 y 480×854:
  sin desborde horizontal, CTA del hero dentro de la primera pantalla en
  todos, horarios en 2 + 2, nombre de Lucas sin cortes, cierre completo
  (a 320×568 también).
- 768×1024 (tablet): carruseles de celular con tarjetas más anchas, hero de
  escritorio. 1440×900: componentes y efectos de escritorio sin cambios.
- Carrusel del programa: índice → capítulo 3, flechas hasta el 5, contador y
  progreso correctos, sin desborde.
- Galería: al pasar al caso 2 se pausa el 1; `preload` en activo + siguiente.
- Formulario: errores en los 3 campos y foco en el primero; paso 2 con foco en
  la facturación; `/api/leads` recibe teléfono normalizado
  (`+5491123456789`), `revenue_range`, `revenue_floor`, `calificado` y
  `page`. En local responde error porque no hay webhook configurado (a
  propósito): se muestra el aviso y se conservan los datos. No se envió
  ningún registro a GHL.
- Interactuar con carruseles, galería, "Leer más" y videos no genera ninguna
  llamada de red ni evento. Los UTM se guardan (`ls-attribution-v1`).

**Sin medir:** LCP, CLS e INP reales y el build de producción. Hay que correr
`npm run check` en Windows y medir con Lighthouse en el preview.

### Ajustes del hero, programa y cierre (2026-12-12, madrugada)

- **Hero:** se quitó la bajada "Dejá de cobrar…" (la frase sigue en el
  cierre). El hero mide una pantalla más lo que el video se monta sobre él
  (`--lf-solapa`), así que el video ya no asoma en la primera pantalla en
  ningún tamaño (verificado de 320×568 a 2560×1440). El bloque del CTA quedó
  más abajo (más aire bajo el titular) y el contenido se centra en la pantalla
  visible. En notebooks bajas (1366×625, 1536×730) el titular se limita
  también por el alto (`vh`) para que el botón entre en la primera pantalla;
  en celulares y monitores grandes no cambia.
- **"100% gratuito"** resaltado en la nota del CTA del hero: papel, negrita y
  subrayado fino.
- **Cifra USD 10.000:** ahora sube de 9.000 a 10.000 en 3,2 s (antes de 0 en
  1,8 s). Solo giran las últimas cifras y la forma del número casi no cambia.
- **Programa:** sin la etiqueta "Programa de la clase". "TODO LO QUE INCLUYE"
  a la izquierda y "la masterclass" a su derecha en la misma línea en
  escritorio (el tamaño se ajusta al ancho con `cqi`); en celular y tablet el
  manuscrito baja y se apoya a la derecha.
- **Cierre:** mientras se descubre, el texto y el botón ya no pasan por encima
  del pie (se recorta el área del cierre y el texto aparece recién desde el
  40 % del recorrido). El fondo del pie sigue transparente.

## 11. Próximos pasos exactos

1. Revisar la experiencia móvil en un celular real (iPhone y Android):
   deslizar las tarjetas, la galería y los videos, y la píldora flotante.
2. `npm run check` y `npm run smoke` en la máquina Windows. El entorno de
   Claude no puede compilar: los binarios nativos de `node_modules` son de
   Windows y no hay acceso a npm.
3. Resolver `PENDIENTES-CLIENTE.md` (webhook, Pixel/Atribu/consentimiento y
   fotos).
4. Con el dominio y Vercel definidos, desplegar el preview y medir Lighthouse
   y Core Web Vitals.


---

## Ronda de feedback del cliente (2026-12-12)

| # | Cambio | Dónde |
| --- | --- | --- |
| 1-2 | "10.000": cuenta 0 → 10.000 en ~1,3 s (ease-out cúbico, una vez; SSR/sin JS/reduced-motion muestran 10.000 fijo) y degradé gris claro animado dentro de los dígitos (`lf-ola`, 9 s; quieto con reduced-motion) | `CifraContador.tsx`, `.lf-cifra__vivo` |
| 3 | Sin velo oscuro en el hero; las fichas de horario y la nota llevan fondo/sombra propios para seguir leyéndose sobre la foto clara | `Hero.tsx`, `.lf-hero__bg`, `.lf-badge` |
| 4-5 | Icono de video junto a "Clase en vivo"; banderas SVG en las fichas | `Hero.tsx`, `Flag.tsx`, `Horarios.tsx` |
| 6 | VSL en ventana macOS con inclinación 3D ligada al scroll | `VideoVsl.tsx`, `.lf-ventana` |
| 7-8 | Hora por país rotando (split-flap) y se eliminó la lista de horarios | `HoraPaises.tsx`, `Registro.tsx` |
| 9 | Palabras manuscritas que se "escriben" (máscara con borde suave, una vez): hero, "la masterclass", "En vivo.", titular de la tira, "reales". No se aplica al apellido "Foscaldi" (mix-blend en celular) ni al cierre (aparece con la cortina) | `Escrito.tsx`, `.lf-escribir` |
| 10 | CTA = botón que abre el popup. `Dialog.tsx` ganó la prop `unstyled`. La página exporta `viewport` con `viewportFit: cover` e `interactiveWidget: resizes-content` | `Cta.tsx`, `RegistroPopup.tsx`, `.lf-hoja`, `page.tsx` |
| 11 | Foto del capítulo 01 reemplazada por la de `../Fotos` (1440 px); la anterior (760 px) quedó en `_respaldo/` | `_assets/capitulo-modelo.webp` |
| 12 | Números de los capítulos con `mix-blend-mode: difference` | `.lf-indice__num`, `.lf-pmov__num` |
| 13 | Regalos como paquetes: cinta con hilo rojo, etiqueta "REGALO 01/02", icono | `Regalos.tsx`, `.lf-regalo-tarjeta` |
| 14 | "4 años viajando…" pasa a titular (h2) | `Tira.tsx`, `.lf-tira__titulo` |
| 15 | Biografía completa, sin "Leer más" | `Lucas.tsx` |
| 16 | Carátulas de los 5 testimonios (fotograma del segundo 2 con ffmpeg) | `_assets/poster-*.webp`, `_assets/posters.ts` |
| 17 | Cierre rediseñado: centrado, titular + línea manuscrita + CTA | `Final.tsx`, `.lf-final__*` |
| 18 | CTA neumórfico (píldora con sombras internas, hover que las relaja y eleva, `:active` hundido, `:focus-visible` con anillo). Crédito Uiverse (adamgiebl, MIT) en `landing.css` | `.lf-cta` |

### Pulido móvil tras las capturas del cliente (2026-12-12)

| # | Cambio | Dónde |
| --- | --- | --- |
| 1 | Hero en celular: líneas de la promesa más grandes (`5.7vw`, interlineado 1.14) y el punto de "10.000" con cuerpo propio (`<span class="lf-cifra__punto">`; el contador escribe `innerHTML` numérico) | `landing.css` (`.lf-titular__linea`, `.lf-cifra__punto`), `CifraContador.tsx` |
| 2 | "Director de Marca Personal" se monta sobre el borde superior de la ventana del video con `mix-blend-mode: difference` (solo < 768 px); mantiene la escritura | `.lf-titular__enfasis` |
| 3 | Las fichas de horario y la nota ya no se ocultan en pantallas bajas (se quitaron las media queries de alto). CTA visible a 390×844 (602 px), 360×740 (540 px) y 375×667 (526 px); fichas a 753 / 694 / 672 px (en 375×667 caen justo bajo el pliegue) | `landing.css` |
| 4 | "MIRÁ EL VIDEO" arriba a la izquierda del cuadro (abajo chocaba con los subtítulos) | `.lf-video__rotulo` |
| 5 | Tablero de horas: las casillas sobrantes giran a blanco y se pliegan a ancho 0 (opacity + width), y se reabren cuando llega un nombre más largo; reduced-motion: sin transición | `[data-vacio]` en `.lf-hora__nombre .lf-flap`, `HoraPaises.tsx` |
| 6 | Galería de viaje: ahora la mueve JS (`TiraGaleria.tsx`, rAF + transform, solo en pantalla). Toque/clic = pausa y color; arrastre = pausa + movimiento con inercia en bucle sin costura; segundo toque, botón "Pausar/Seguir" o salir de pantalla = reanuda y vuelve al blanco y negro. Botón con flechas del teclado en pausa. Reduced-motion: sin movimiento automático, se arrastra igual | `TiraGaleria.tsx`, `Tira.tsx`, `.lf-tira__*`, `content.ts` (`TIRA.control`) |
| 7 | Menos negro sobre el titular de la galería (`.lf-tira` 1,25 rem arriba en celular). La barra flotante se esconde mientras el borde de un bloque `[data-costura]` (sección de Lucas, en papel) cruza la zona de la píldora | `BarraFija.tsx`, `Lucas.tsx` |
| 8 | Cierre en celular: foto arriba a todo el ancho (540×440, recorte leve, ya no se amplía 2,5×), fundida con el negro por abajo; titular, línea manuscrita y botón centrados en el resto. Se quitó la banda negra previa (`.lf-alumnos` con menos padding inferior). La foto vive ahora dentro de `.lf-final__cierre` (en escritorio sigue absoluta a pantalla completa); `AjusteFinal` suma su alto cuando es `position: relative` | `Final.tsx`, `AjusteFinal.tsx`, `.lf-final__*` |

Verificado con Chrome (emulación) a 390×844, 375×667, 360×740 y 1440×900;
sin scroll horizontal. Falta probar el arrastre con un dedo real en iPhone.



### Promesa del hero, CTAs, popup, banderas y pila (2026-12-12, tarde)

- **Promesa del hero:** se probaron 3 variantes (A: todo en Cormorant con la
  cifra ~2,4×; B: lockup con la cifra en Helvetica; C: oración en minúsculas) y
  el cliente eligió la **C**: titular serif en minúsculas que se lee de corrido,
  con "USD 10.000/mes" destacado por tamaño (1,55×) y trazo, sin partirse. Texto:
  "Cómo superar los USD 10.000/mes trabajando con pocos clientes como Director de
  Marca Personal" (antes decía "mensuales"; la redacción vieja queda en un
  comentario de `content.ts`). El título SEO usa "/mes". Se borraron las
  variantes A y B y el selector `?promesa=`.
- **CTAs:** el del hero es un `<a href="#registro">` con scroll suave (instantáneo
  con reduced-motion) y foco al título del formulario (no a un campo: no abre el
  teclado). Los demás abren el popup.
- **Popup:** siempre centrado (tarjeta de hasta 88 svh, 16 px de margen, área
  segura, scroll interno) sobre un `<dialog>` del tamaño del viewport visible
  (`visualViewport` → `--lf-vvh/--lf-vvt`, así el teclado no lo desacomoda).
  Vidrio: tarjeta translúcida con `backdrop-filter` + barra superior esmerilada
  con grano. Sin arrastre para cerrar. Foco inicial en el título.
- **Código de país con bandera:** `PaisSelect.tsx` reemplaza al `<select>` (un
  `<option>` no admite SVG): combobox/listbox ARIA con teclado, escritura rápida y
  filas de 44 px. `Flag.tsx` suma las 13 banderas que faltaban (los 20 países).
- **Programa en celular:** pila de tarjetas (ver tabla). `ProgramaPin` y `.lf-ppin` se
  eliminaron.
- **Ficha "Acceso":** en celular, "100% gratuito" y debajo (más chico, apagado) "Te
  llega por email"; en escritorio, una línea con "·".
- **Galería de viaje:** sin botón Pausar/Seguir (se quitó `TIRA.control`). La
  superficie es un grupo enfocable: Enter/espacio pausan, flechas la mueven en
  pausa, anillo solo con `:focus-visible`.

### Galería, dwell de la pila y barra superior (2026-12-12, noche)

- **Galería de viaje (`TiraGaleria.tsx`):** tocar CUALQUIER foto la pasa a color
  (`data-color` en esa foto y su copia) y detiene la galería 2,5 s; después se
  reanuda sola (la foto vuelve a B/N por la transición de `filter`; la velocidad
  sube con un factor `marcha` suavizado, ~0,6 s). Un toque nuevo reinicia el
  plazo. Arrastrar: inercia y reanudación 2,5 s después de soltar. Salir de
  pantalla limpia pausa y color. Bug anterior: la pausa era un interruptor sin
  plazo y solo se limpiaba al salir por completo de pantalla. Reduced-motion: sin
  auto-scroll; el toque colorea 2,5 s. Teclado: Enter/espacio = misma pausa sobre
  la foto más cercana al centro.
- **Pila del Programa:** `--lf-espera: 42svh` (gap entre tarjetas) = tramo de
  scroll en el que la tarjeta pegada queda sola y completa antes de que suba la
  siguiente. Largo total ~+190 svh respecto de antes.
- **Barra superior (`BarraSuperior.tsx`):** marca + cuenta regresiva compacta
  (`03d 05h 43m 12s`, cifras tabulares). Oculta con el hero a la vista; luego
  aparece al bajar y se esconde al subir (umbral 8 px, rAF + scroll pasivo).
  Se esconde con el popup abierto (`useRegistroPopup().abierto`). La lógica del
  contador vive en `useCuentaRegresiva.ts` (compartida con `Contador`); al
  empezar la clase queda solo la marca. Texto estático para lectores de pantalla
  (sin aria-live). Saltos de ancla: `.lf-ancla` en `#registro` (scroll-margin).
  Coordinación con `BarraFija`: en celular una arriba y otra abajo (ambas
  finas); en escritorio, con la barra superior visible, la barra del CTA baja
  por debajo (`html[data-lf-nav]`).
