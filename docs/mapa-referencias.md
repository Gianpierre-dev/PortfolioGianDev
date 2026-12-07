# Mapa de referencias de diseño

**Propósito.** Reunir referencias reales y revisadas que muestren cómo otros sitios que venden software a empresas transmiten confianza, para corregir los problemas que señalaron las críticas recientes del portfolio. Cada fila dice qué tomar, qué no tomar y qué cambio concreto implica en el sitio.

> **Capturas.** Los nombres de archivo citados viven en `.playwright-mcp/referencias/` (carpeta local, no versionada). Se tomaron el 07/12/2026 a 1440×900 (las del sitio actual también a 390×844). El documento se entiende sin abrirlas.

## Punto de partida (sitio actual)

Medido en vivo el 07/12/2026:

- A 390 px la página mide unos 13 000 px: **15,4 pantallas de celular**. Proyectos ocupa 5,2 pantallas, Servicios 2,8, Contacto 2,3, Sobre mí 2,2, Stack 0,7 y la portada 1,2.
- La foto del hero tiene un estante y una pared de fondo; en el círculo se lee como foto casual (`actual-hero-1440.png`, `actual-hero-390.png`).
- Los sistemas privados se presentan con descripción funcional, ficha del sistema y una línea de tecnologías; no dicen qué cambió para el cliente (`actual-proyecto-privado-1440.png`, `actual-proyecto-privado-390.png`).
- Servicios ya usa el registro de filas con «Experiencia» y «Prueba» (`actual-servicios-1440.png`, `actual-servicios-390.png`).

## Referencias elegidas

| Referencia | URL | Por qué está |
|---|---|---|
| thoughtbot (portada y caso CloseKnit Health) | https://thoughtbot.com · https://thoughtbot.com/case-studies/closeknit-health | Consultora de software B2B: la mejor estructura de caso revisada (ficha cliente · servicios · descripción, resultado primero, cita del cliente). |
| Basecamp | https://basecamp.com | Tono llano, sin jerga, para dueños de negocio; la sección «¿Qué cambió para mejor desde que usas Basecamp?» es exactamente el ángulo que falta en los casos. |
| Stripe (versión en español) | https://stripe.com/es-us | Jerarquía de titular en dos tonos y fórmula de título de caso «Cliente + verbo + resultado». |
| Nubox (Chile) | https://www.nubox.com | Software contable y de remuneraciones para pymes y contadores de Latinoamérica: mismo público que el portfolio; habla de cumplimiento normativo y acompañamiento. |
| Planet Argon | https://www.planetargon.com | Consultora chica que vende mantenimiento a empresas: preguntas frecuentes que atacan la desconfianza («¿Puedo hablar con tus clientes actuales?») y proceso de inicio en tres pasos. |
| Paco Coursey | https://paco.me | Contraejemplo de longitud: una persona entera presentada en una pantalla con texto, sin animación. Sirve para Sobre mí y para recortar. |

## Hero

| Referencia | Qué tomar | Qué NO tomar | Cambio en el portfolio |
|---|---|---|---|
| thoughtbot (`thoughtbot-hero.png`) | Retratos recortados sobre fondo liso, encuadre de hombros, mirada a cámara: la persona se ve profesional sin traje ni oficina. Titular corto que habla de riesgo («cuando hay mucho en juego, la experiencia importa») y una sola acción. | Los bloques de color saturado detrás de cada retrato, la cuadrícula decorativa y el botón rojo: el sistema prohíbe un tercer acento y la grilla de fondo. | `Hero.tsx`: mantener el círculo pero con una foto nueva sobre fondo liso (gris o azul muy oscuro que se funda con `night-ink`). Hasta tener la foto nueva, recortar la actual más cerrada para que el estante quede fuera del círculo. Ver «Contenido que necesita Gianpierre». |
| Stripe (`stripe-hero.png`) | Titular en dos tonos: la afirmación en tinta y la explicación en gris en el mismo bloque, lo que permite un titular largo sin gritar. | El degradado de colores, la tira de logos de clientes famosos y el contador del PIB mundial: son espectáculo y prueba que no se tiene. | `Hero.tsx` y `src/i18n/es.ts`: el subtítulo actual (lista de áreas) puede pasar a la segunda parte del titular en gris, y liberar una línea de altura en celular. |
| Basecamp (`basecamp-hero.png`) | Lenguaje de dueño de negocio, sin tecnicismos: «la plataforma más sencilla y directa». | Las capturas del producto inclinadas y el video: no hay capturas publicables de los sistemas privados. | `src/i18n/es.ts`: revisar que el hero no use palabras técnicas; «sitios con panel de administración propio» se entiende mejor como «sitios que tú mismo actualizas». |

## Servicios

| Referencia | Qué tomar | Qué NO tomar | Cambio en el portfolio |
|---|---|---|---|
| Nubox (`nubox-beneficios.png`) | Beneficios formulados como tranquilidad del cliente: «Cumple con la ley», «Siéntete acompañado», «Hazlo simple de verdad», cada uno con una frase concreta. Una franja «Conectados con la normativa que mueve tu negocio» que nombra a las instituciones (en Chile, DT, SII, Previred). | Las tarjetas con etiqueta verde, el pop-up de cotización que tapó la página al hacer scroll, la burbuja flotante de WhatsApp y el carrusel del hero. | `Services.tsx` y `src/i18n/es.ts`: en cada servicio, una segunda línea que diga qué normativa o institución cubre (régimen laboral, PLAME, T-Registro, portal SOL de SUNAT) solo si el sistema lo hace de verdad. Se mantiene el registro de filas sin tarjetas y con el mismo peso para los cuatro. |
| Planet Argon (sección «Here's how we start») | Proceso de inicio en tres pasos con nombre propio (alineación, hoja de ruta, arranque), que responde «¿qué pasa después de escribirte?». | Ilustraciones isométricas, tipografía con serifa gruesa y cintas de colores. | `Services.tsx`: el proceso actual de 4 pasos puede quedarse, pero con texto orientado a lo que vive el cliente («Me cuentas cómo trabajan hoy», «Te envío la propuesta», etc.) y sin plazos. |
| Stripe (`stripe-casos.png`) | Encabezado de sección en dos tonos y cada caso con una línea «Cliente + verbo + resultado» y un enlace «Lee la historia». | Fotos de banco a todo el ancho y logos de marcas grandes. | `Services.tsx`: el enlace de «Prueba» puede leerse como resultado y no como nombre de sistema, p. ej. «Un estudio contable controla sus vencimientos SUNAT → SIGEMYPE». |

## Proyectos y casos

| Referencia | Qué tomar | Qué NO tomar | Cambio en el portfolio |
|---|---|---|---|
| thoughtbot, caso CloseKnit Health (`thoughtbot-caso-ficha.png`, `thoughtbot-caso-resultado.png`) | Estructura del caso: título que describe el resultado, ficha de tres campos (Cliente · Servicios · Descripción) y, antes que cualquier detalle técnico, «El resultado» en un párrafo; luego «el problema» como pregunta y al final «qué hicimos». La tecnología aparece recién en «qué hicimos». | La cifra de mejora («10 veces más rápido») y las citas del cliente: Gianpierre no tiene métricas ni testimonios publicables. Las capturas de pantallas reales del producto. | `Projects.tsx`, `src/data/proyectos.ts` y diccionarios: en los sistemas privados agregar un campo «Qué cambió» (antes → ahora) que describa el cambio operativo verificable, p. ej. «Antes: vencimientos en una hoja de cálculo · Ahora: alerta antes de cada fecha límite». Va antes de la ficha técnica. Cada frase la confirma Gianpierre; no se infiere. |
| Basecamp (`basecamp-que-cambio.png`) | Preguntar «¿qué cambió para mejor?» y resaltar la frase del cambio dentro del texto. Es el ángulo que pide el empresario. | Las estrellas, el muro de testimonios y el «más de 1000 testimonios»: no existen y no se inventan. | Mismo campo «Qué cambió» de la fila anterior. Si algún cliente autoriza una frase propia, cabe aquí con nombre y cargo; si no, el campo queda con la descripción de Gianpierre. |
| Paco Coursey (`paco-inicio.png`) | Lista de proyectos como nombre subrayado + una frase, en columnas; caben nueve entradas en media pantalla. | La estética de blog personal para desarrolladores y la ausencia de llamado a la acción. | `Projects.tsx`: el grupo «Sitios web y tiendas» puede pasar a filas compactas (nombre, una frase, enlace al sitio, captura pequeña o ninguna en celular). Es el recorte más grande disponible: Proyectos ocupa hoy 5,2 pantallas de celular. |
| — (decisión del sitio) | — | — | Mover la línea de tecnologías de cada fila a un `details` «Detalles técnicos» cerrado por defecto, sin animación. El empresario no la lee; el técnico que la busca la encuentra. |

## Sobre mí

| Referencia | Qué tomar | Qué NO tomar | Cambio en el portfolio |
|---|---|---|---|
| Paco Coursey (`paco-inicio.png`) | Presentación en dos párrafos cortos, en primera persona, con los empleadores anteriores nombrados dentro del texto. Ancho de lectura angosto. | Las cursivas con serifa y el tono de artesano: el público pide sobriedad, no estilo. | `About.tsx`: bio de dos párrafos que nombre los cargos reales (Tech Lead en STI GOLD, etc.) y deje la lista completa de experiencia plegada también en desktop. |
| Basecamp (sección «Remember when companies cared about service?») | Presentar el servicio directo como valor: quién atiende, cómo responde. | El tono nostálgico y las ilustraciones. | `About.tsx`: el campo «Trato: Directo conmigo» de la portada se explica aquí en una frase (hablas con quien programa, sin intermediarios). |
| thoughtbot (`thoughtbot-hero.png`) | La persona como prueba: rostro visible, fondo limpio. | Equipo de varias personas: Gianpierre trabaja solo y el sitio no debe sugerir lo contrario. | Usar la misma foto profesional del hero o una segunda en contexto de trabajo, si Gianpierre la tiene. |

## Contacto

| Referencia | Qué tomar | Qué NO tomar | Cambio en el portfolio |
|---|---|---|---|
| Planet Argon (`planetargon-preguntas.png`) | Bloque «Las preguntas que más escucho» con 5 preguntas plegables, separadas por filetes, junto a los botones de contacto. Incluye «¿Puedo hablar con tus clientes actuales?», que da prueba social sin publicar testimonios. | La ilustración de «Q&A», los botones en mayúsculas y la página aparte de preguntas. | `Contact.tsx` (o una sección corta antes de Contacto) con `details`/`summary` nativos y filetes, sin animación: ¿De quién es el código? (100 % del cliente, confirmado) · ¿Qué pasa con los datos de mi empresa? (acuerdo de confidencialidad, confirmado) · ¿Cuánto cuesta? (se define en la propuesta tras la primera conversación, sin costo; no se publican precios) · ¿Qué pasa después de la entrega? (soporte: a confirmar) · ¿Puedo hablar con un cliente tuyo? (referencias a pedido: a confirmar). |
| Nubox (`nubox-hero.png`) | La palabra «acompañamiento» y la promesa de estar al día con la normativa. | La burbuja flotante de WhatsApp (el sistema la eliminó a propósito), el botón naranja y el pop-up. | `src/i18n/es.ts`: la lista de compromisos de Contacto puede sumar «Estoy al tanto de los cambios de SUNAT y de la normativa laboral» solo si Gianpierre lo asume como compromiso. WhatsApp y formulario siguen con el mismo peso. |

## Lo que se descartó

- **Linear** (`linear-hero.png`): el titular entra desenfocado y aparece con animación; a 1440 px la primera pantalla se ve borrosa hasta que termina. Es producto para equipos técnicos y apuesta al movimiento, justo lo que hay que reducir.
- **10Pines** (Argentina, https://www.10pines.com): portada con foto de equipo bajo un filtro verde y portafolio en tarjetas con fotos de banco (`10pines-hero.png`, `10pines-portfolio.png`). Lo único rescatable son sus casos en PDF de una página, útiles para que un contador los reenvíe a sus socios; queda como idea para después.

## Contenido que necesita Gianpierre

El diseño no resuelve estos puntos; sin ellos, los cambios quedan a medias.

1. **Foto profesional**: hombros arriba, fondo liso (pared clara o gris), luz frontal, ropa sobria. Reemplaza `public/images/profile.webp`.
2. **«Qué cambió» por cada sistema privado**: una frase antes → ahora por sistema (SIGEMYPE, RRHH Multiempresa, Planillas Multiempresa), contada por Gianpierre y verificable. Sin cifras que no se puedan sostener.
3. **Permiso de clientes**: saber si algún cliente acepta (a) ser nombrado por rubro o razón social, (b) dar una frase con su nombre y cargo, o (c) atender una llamada de referencia. Con solo (c) ya se puede publicar la pregunta frecuente de referencias.
4. **Soporte después de la entrega**: qué se ofrece y en qué términos, para responder esa pregunta frecuente sin inventar.
5. **Compromiso normativo**: confirmar si se publica que los sistemas se mantienen al día con cambios de SUNAT y de la normativa laboral.
6. **Qué servicios cubren qué normativa**: lista exacta (régimen laboral, PLAME, T-Registro, portal SOL, libros electrónicos) para la segunda línea de cada servicio.
