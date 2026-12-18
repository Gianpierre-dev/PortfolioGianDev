---
name: Portfolio Gianpierre Terrazas
description: Sitio de servicios y portfolio de un desarrollador full stack que construye sistemas de gestión para empresas peruanas.
colors:
  brand-blue: "oklch(54.6% 0.245 262.881)"
  brand-blue-deep: "oklch(48.8% 0.243 264.376)"
  brand-blue-light: "oklch(70.7% 0.165 254.624)"
  whatsapp-green: "oklch(52.7% 0.154 150.069)"
  whatsapp-green-deep: "oklch(44.8% 0.119 151.328)"
  night-ink: "oklch(13% 0.028 261.692)"
  ink: "oklch(21% 0.034 264.665)"
  slate-text: "oklch(44.6% 0.03 256.802)"
  slate-muted: "oklch(55.1% 0.027 264.364)"
  hairline: "oklch(92.8% 0.006 264.531)"
  paper-mist: "oklch(98.5% 0.002 247.839)"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.25
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label-mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.625
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  section-y: "80px"
  card: "24px"
  gutter: "16px"
components:
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "16px 32px"
  button-whatsapp-hover:
    backgroundColor: "{colors.whatsapp-green-deep}"
  button-primary:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.brand-blue-deep}"
  button-outline-dark:
    textColor: "{colors.brand-blue-light}"
    rounded: "{rounded.lg}"
    padding: "16px 32px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: Portfolio Gianpierre Terrazas

<!-- Documentado desde el código y el sitio en vivo (scan mode). El nombre de la North Star y el lenguaje descriptivo los propuso el agente sin entrevista: el usuario pidió avanzar sin preguntas. Revisarlos cuando convenga. -->

## Overview

**Creative North Star: "El Expediente Claro"**

El sitio se comporta como un expediente bien ordenado que un contador o el dueño de una pyme puede revisar en minutos: qué se ofrece, qué ya está en producción y cómo contactar. La claridad pesa más que la expresión. Superficies blancas y gris niebla, tinta azul pizarra para el texto, un solo azul de marca para la acción y la identidad, y un hero nocturno que funciona como portada.

La densidad es media: secciones con aire generoso (80 px de margen vertical), contenido en columnas acotadas (máx. 1024–1152 px) y listas que privilegian la lectura antes que la decoración. Los proyectos se presentan como filas de un registro (ficha, estado, captura o ficha del sistema), no como una galería de tarjetas. El verde de WhatsApp es el único segundo color con permiso, porque es el canal de contacto.

**Key Characteristics:**
- Inter en todo el sitio, jerarquía por peso y tamaño, nunca por color decorativo.
- Un azul de marca para acción, enlaces activos y detalles; un verde reservado a WhatsApp.
- Hero oscuro en ambos temas; el resto del sitio sigue el tema claro u oscuro del visitante.
- Bordes finos y radios suaves en lugar de sombras; la profundidad casi no se usa.
- Monoespaciada solo para datos: años, numeración de pasos y listas de tecnologías.

## Colors

Paleta fría y sobria: neutros azul pizarra de Tailwind, un azul eléctrico de marca y el verde de WhatsApp como excepción funcional.

### Primary
- **Azul Expediente** (`brand-blue`): botones primarios, filtro activo, enlaces y estados activos de la navegación, íconos de sección y el punto de la línea de tiempo. Su versión profunda (`brand-blue-deep`) es el hover. En el hero y en modo oscuro se usa la variante clara (`brand-blue-light`) para texto destacado y botones de contorno.

### Secondary
- **Verde Canal** (`whatsapp-green`): exclusivo de los accesos a WhatsApp (navbar, botón principal del hero, llamado de Servicios, "Consultar" de proyectos privados, tarjeta de contacto). Es más oscuro que el verde oficial de la marca para cumplir el contraste AA con texto blanco. Hover en `whatsapp-green-deep`.

### Neutral
- **Tinta Nocturna** (`night-ink`): fondo del hero, siempre oscuro, y fondo de secciones en modo oscuro.
- **Tinta** (`ink`): títulos y texto principal en modo claro; fondo de tarjetas y secciones en modo oscuro.
- **Pizarra** (`slate-text`): párrafos y descripciones.
- **Pizarra Tenue** (`slate-muted`): metadatos, años, notas técnicas y listas de tecnologías.
- **Línea** (`hairline`): bordes de tarjetas, separadores de filas y campos.
- **Niebla** (`paper-mist`): fondo de las secciones alternas (Servicios, Sobre mí, Stack) y de las tarjetas de contacto.
- **Papel** (`paper`): fondo base y de tarjetas en modo claro.

### Named Rules
**The One Voice Rule.** El azul es la única voz de marca. Ningún componente nuevo introduce un tercer color de acento.

**The Green Means WhatsApp Rule.** El verde solo aparece donde un toque abre WhatsApp. Usarlo para "éxito" decorativo o para otro canal confunde al visitante.

**The Alternating Ground Rule.** Las secciones alternan Papel y Niebla para marcar el ritmo; dos secciones contiguas del mismo fondo necesitan un separador explícito (borde superior de 1 px).

## Typography

**Display Font:** Inter (con -apple-system, Segoe UI, sans-serif)
**Body Font:** Inter
**Label/Mono Font:** monoespaciada del sistema (ui-monospace, SF Mono, Menlo)

**Character:** Una sola familia neutra y muy legible que no compite con el contenido; la monoespaciada aporta el tono de "registro técnico" solo donde hay datos.

### Hierarchy
- **Display** (700, 3rem desde sm, 1.875rem en móvil, interlineado 1.25): solo la propuesta de valor del hero, con la frase central en azul claro.
- **Headline** (700, 2.25rem, 1.1): títulos de sección (Servicios, Proyectos, Sobre mí, Contacto).
- **Title** (600, 1.125–1.25rem, 1.55): títulos de servicios, proyectos, cargos y pasos.
- **Body** (400, 1rem–1.125rem, 1.6): bio y subtítulos de sección; máximo ~70 caracteres por línea.
- **Body Small** (400, 0.875rem, 1.625): descripciones de servicios, proyectos y experiencia.
- **Label Mono** (400, 0.75rem): numeración de pasos (01–04), conteos y stacks separados por " · ".

### Named Rules
**The Data-Only Mono Rule.** La monoespaciada marca datos (fechas, numeración, tecnologías). Nunca títulos ni párrafos.

## Layout

Página única con secciones apiladas. Contenedores centrados con margen lateral de 16 px en móvil, 24 px en tablet y 32 px en desktop; un solo ancho máximo de 1152 px (`max-w-6xl`) para la navbar, todas las secciones y el footer, de modo que todos los encabezados comparten el mismo borde izquierdo. Las columnas más angostas se limitan dentro de ese contenedor (por ejemplo, `max-w-prose` en textos), nunca con un contenedor centrado distinto. Margen vertical de sección de 80 px (56 px en Stack).

- **Hero:** 2 columnas desde lg (`1.35fr · 1fr`): a la izquierda propuesta de valor, línea de áreas, nombre con su prueba en formato ficha (tres campos «En producción · Proyectos · Trato» separados por filetes), botones y la línea de garantías; a la derecha la foto circular (288–320 px). En móvil la foto va arriba y el texto se centra. Fondo liso, sin grilla decorativa.
- **Encabezados de sección:** alineados a la izquierda, sobre la misma retícula que el contenido (no centrados).
- **Servicios:** registro de filas separadas por filetes, con el mismo lenguaje que la ficha: a la izquierda título y beneficio; a la derecha (22rem desde md) el campo "Experiencia" si existe (va primero: es trabajo en producción) y luego "Prueba" (enlaces a la fila del proyecto, con su estado debajo; resaltan la fila en azul unos segundos). Sin íconos ni tarjetas. Los cuatro servicios tienen el mismo peso. Proceso en 4 columnas desde lg y el botón de WhatsApp al final.
- **Proyectos:** filas de registro con grilla `ficha (flexible) · captura o ficha del sistema y accesos (16rem)` desde md; en móvil, una columna con la captura antes de los accesos. Los proyectos de clientes se agrupan bajo dos encabezados h3 con conteo («Sistemas de gestión» y «Sitios web y tiendas»), sin ocultar ninguno; los títulos de fila son h4. "Código actualizado hace…" solo aparece si el último cambio tiene menos de 90 días. En los sistemas privados "Consultar" es un enlace verde con ícono (no un botón con borde) y va en la columna izquierda, para que no quede hueco frente a la ficha. «Sitios web y tiendas» usa filas compactas: miniatura de 10rem solo desde md, nombre con estado, una frase y «Ver sitio». En todas las filas, la nota técnica y el stack van plegados en «Detalles técnicos» (`details` nativo, cerrado por defecto y sin animación): el cliente decide sin ellos y el lector técnico los encuentra. La sección cierra con una pregunta y el botón de WhatsApp.
- **Sobre mí:** bio con dos cifras al costado (17rem) como ficha (`dl` con filetes, sin tarjetas ni íconos) y experiencia a lo ancho en 2 columnas. En celular se ven los 3 cargos más recientes y un botón "Ver toda la experiencia" que también vuelve a plegar.
- **Stack:** registro de filas «categoría · tecnologías» separadas por filetes (categoría de 10rem a la izquierda desde sm, tecnologías en monoespaciada unidas por " · "). Sin tarjetas ni íconos.
- **Capturas de proyectos en celular:** recortadas a 2:1 desde la parte superior; desde md se muestran completas.
- **Contacto:** 2 columnas desde lg y los dos medios con el mismo peso: a la izquierda garantías, WhatsApp y email como tarjetas, y Horario/Ubicación como lista simple; a la derecha el formulario, con borde fino y sin sombra. El asunto es opcional.
- **Fila de proyecto en celular:** cabecera, luego la ficha, y al final "Consultar" y «Detalles técnicos» plegado: la evidencia va antes de la tecnología. Las filas de sitios no muestran miniatura en celular.
- **Navbar:** fija, transparente sobre el hero y con fondo translúcido al hacer scroll.

### Named Rules
**The No-Orphan-Column Rule.** En desktop ninguna columna puede terminar mucho antes que su vecina: si el contenido es desigual, se reorganiza la grilla en vez de dejar el hueco.

## Elevation & Depth

Sistema plano con bordes. La profundidad se comunica con bordes de 1 px y cambios de fondo entre secciones; las sombras se reservan para dos casos: la barra de navegación al hacer scroll y los botones del hero. El formulario de contacto no lleva sombra: tiene el mismo peso que la tarjeta de WhatsApp.

### Named Rules
**The Border-Before-Shadow Rule.** Una tarjeta nueva lleva borde fino, no sombra. La sombra señala algo flotante (navbar) o la acción principal de la portada.

## Shapes

Radios suaves y consistentes: 6 px en el botón del formulario, 8 px en campos, 12 px en botones del hero y del navbar, 16 px en tarjetas de servicios y filas de proyectos, y píldora completa en insignias. El estado de un proyecto es un punto de 6 px con su etiqueta: azul para "En producción", gris para el resto. La foto del hero es circular con un anillo azul tenue. Las capturas de proyectos tienen esquinas de 8 px y borde fino.

## Components

### Buttons
- **Shape:** 12 px en el hero y el navbar, 8 px en secciones y 6 px en el formulario.
- **WhatsApp (acción principal):** Verde Canal con texto blanco y logo oficial de WhatsApp; en el hero, 16×32 px de padding y texto 18 px semibold.
- **Primario:** Azul Expediente con texto blanco; hover en el azul profundo.
- **Contorno sobre oscuro:** borde de 2 px en azul claro y texto azul claro, sin fondo; solo en el hero.
- **Focus:** anillo de 2 px del color del botón con separación de 2 px. Los enlaces de texto (Prueba, Consultar, Volver) también llevan anillo, no solo subrayado.

### Chips
- **Insignias:** "Privado" en gris, en píldora con ícono de 12 px. No hay filtros de proyectos.

### Cards / Containers
- **Corner Style:** 8 px (contacto, ficha del sistema y capturas). Servicios y Stack no usan tarjetas.
- **Background:** Papel en modo claro, Tinta en modo oscuro; tarjetas de contacto en Niebla. Solo las acciones van en tarjeta; los datos informativos (horario, ubicación) van como lista.
- **Shadow Strategy:** sin sombra (ver Elevation & Depth).
- **Border:** 1 px en Línea.
- **Internal Padding:** 24 px (servicios), 20 px (contacto), 16 px horizontal (ficha del sistema).

### Ficha del sistema
Reemplaza a la captura en los sistemas privados, en el mismo hueco de 16rem. Es un `figure` con borde de 1 px: encabezado "Ficha del sistema" separado por un filete y, debajo, filas `campo (4.25rem, 12 px) · valor` divididas por filetes, con el campo en gris y el valor en tinta semibold. Solo datos verificables (regímenes, empresas, qué emite, cantidad de pruebas); la nota técnica no se repite en la fila.

### Línea de garantías
Texto de 14 px en gris, solo bajo los botones de la portada (en Contacto los mismos compromisos van como lista): "Respondo el mismo día hábil · La primera conversación no tiene costo". Solo compromisos confirmados por Gian.

### Inputs / Fields
- **Style:** fondo blanco, borde de 1 px, radio de 8 px, padding de 12×16 px; etiqueta encima con ícono de 16 px.
- **Focus:** anillo azul de 2 px.
- **Error:** borde rojo, mensaje rojo debajo con ícono, vinculado por `aria-describedby`.

### Navigation
- **Desktop:** enlaces de texto de 16 px con fondo suave al pasar el cursor; el activo se marca en azul con una línea de 2 px debajo. A la derecha, botón compacto de WhatsApp, selector ES|EN y botón de tema.
- **Móvil:** logo `gt_`, WhatsApp solo con ícono, idioma, tema y menú desplegable.
- Una barra de progreso azul de 4 px recorre el borde superior.

### Fila de proyecto (signature)
Registro de dos columnas: ficha (título, insignias, estado, descripción de negocio y, plegados, nota técnica y stack) y, a la derecha, una captura de 1280×800 si hay sitio público o la ficha del sistema si es privado, con métricas y enlaces debajo. Cada fila tiene el ancla `proyecto-{id}` para los enlaces de Servicios. Al pasar el cursor, la fila toma fondo Niebla y el título se vuelve azul.

## Do's and Don'ts

### Do:
- **Do** usar Azul Expediente (`brand-blue`) como único acento de marca y Verde Canal solo para WhatsApp.
- **Do** alternar fondos Papel y Niebla entre secciones, con borde de 1 px si dos fondos iguales quedan contiguos.
- **Do** incluir variantes `dark:` en todo estilo nuevo; el hero se queda oscuro en ambos temas.
- **Do** mantener el contraste AA: texto blanco sobre `whatsapp-green` y no sobre el verde oficial #25D366.
- **Do** verificar cada cambio de layout en 1440 px y en 390 px.

### Don't:
- **Don't** volver a los gradientes violeta y rosa, el efecto vidrio ni los resplandores: se eliminaron de `globals.css` porque no forman parte del sistema.
- **Don't** usar verde, esmeralda o violeta para estados o avisos: el verde es solo de WhatsApp, y los avisos de éxito van en azul.
- **Don't** volver a la grilla decorativa de fondo en el hero.
- **Don't** usar animaciones decorativas en bucle (como el punto pulsante que tenía el footer).
- **Don't** dejar enlaces con menos de 44 px de alto, incluidos los del footer.
- **Don't** enlazar el repositorio de un proyecto de cliente: solo el sitio en vivo. El código público queda para los proyectos propios, que se sincronizan desde GitHub (repos con el topic `portfolio`) en filas compactas con el ancla `repo-{nombre}`.
- **Don't** repetir la línea de garantías fuera de la portada y de Contacto.
- **Don't** navegar dentro de la página sin dejar rastro: todo salto interno usa `scrollToSection`, que registra la sección en el historial (el gesto "volver" regresa al punto anterior) y la navegación usa enlaces `#seccion`.
- **Don't** volver a la burbuja flotante de WhatsApp: el acceso fijo vive en el navbar.
- **Don't** usar la monoespaciada para títulos o párrafos.
- **Don't** agregar sombras a tarjetas nuevas.
- **Don't** mostrar métricas, testimonios o logos de clientes que no existan.
