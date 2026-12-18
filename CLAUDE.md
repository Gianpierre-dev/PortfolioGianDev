# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Portfolio personal de Gianpierre Terrazas — sitio one-page construido con Next.js 15 (App Router), React 19, TypeScript y Tailwind CSS 4. Deploy en Railway (https://portfolio-gian-production.up.railway.app). El público objetivo son clientes potenciales (empresas peruanas, estudios contables, pymes), no reclutadores.

## Comandos

```bash
npm run dev     # Desarrollo con Turbopack (http://localhost:3000)
npm run build   # Build de producción (output: standalone)
npm start       # Servir build de producción
npm run lint      # ESLint (eslint-config-next)
npm run typecheck # tsc --noEmit
npm test          # Vitest (src/**/*.test.ts)
```

Las pruebas cubren la ruta `/api/contacto` (validación, límites, campo trampa, errores de Resend), la sincronización con GitHub (`src/lib/github.ts`) y las utilidades de `src/lib/utils.ts`. El workflow `.github/workflows/ci.yml` corre lint, tipos y pruebas en cada push a main y en cada PR.

Nota: aunque las convenciones globales de `C:\dev\CLAUDE.md` indican pnpm, este proyecto usa npm (no hay pnpm-lock.yaml; el README documenta npm).

## Arquitectura

Es una single page: `src/app/page.tsx` (server component) compone todas las secciones en orden (SkipLink → Navbar → Hero → About → Services → Projects → Skills → Contact → Footer). No hay rutas adicionales de UI.

- `src/app/page.tsx` — obtiene en el servidor los repos sincronizados desde GitHub y los pasa como props a Services y Projects.
- `src/components/sections/` — secciones de la página (Hero, About, Services, Projects, Skills, Contact). Son client components con animaciones de Framer Motion.
- `src/components/` — Navbar, Footer, SkipLink, ThemeProvider y SmoothScroll (Lenis + `MotionConfig reducedMotion="user"`).
- `src/components/ui/` — primitivas reutilizables (Button, IconoWhatsapp, etc.). La navegación interna son enlaces `<a href="#seccion">` que usan `esClicDeNavegacionPropia` + `scrollToSection`; no botones.
- `src/i18n/` — diccionarios ES/EN (`es.ts` es la fuente de verdad del shape, `types.ts` la interfaz). Todo texto visible va aquí; el español es neutro con tuteo.
- `src/data/personal.ts` — datos personales (nombre, título, email, skills, experiencia). Cambios de contenido van aquí, no en los componentes.
- `src/data/proyectos.ts` — trabajo para clientes, curado a mano (stack, sitio, captura, estado). Nunca enlaza repositorios. Los textos viven en el diccionario i18n (`proyectos`), keyed por id.
- `src/lib/github.ts` — sincroniza los proyectos propios desde GitHub (username `Gianpierre-dev`): publica solo los repos públicos, no forks ni archivados, con el topic `portfolio`. Título, descripción, sitio (`homepage`), temas, estrellas y último push salen del repo; el diccionario (`repos`, keyed por nombre exacto del repo) puede traducir el título, la descripción y la nota técnica. Usa `next: { revalidate: 3600 }`: un cambio en GitHub se ve en el sitio en menos de una hora, sin redesplegar. Solo se llama desde el servidor.
- `src/lib/email.ts` — `urlWhatsapp(mensaje)` arma los enlaces `wa.me` con mensaje pre-escrito (navbar, hero, servicios, proyectos privados, contacto) y `enviarFormularioContacto` envía el formulario a `/api/contacto`.
- `src/app/api/contacto/route.ts` — envía el formulario por correo con la API REST de Resend (sin SDK). Valida en servidor, tiene campo trampa (`sitioWeb`) y límite de 3 envíos por IP cada 10 min en memoria. Sin `RESEND_API_KEY` responde 503 y el formulario ofrece WhatsApp.
- `src/lib/site.ts` — URL canónica (`SITE_URL`) y textos SEO. Fuente única para metadataBase, sitemap, robots y JSON-LD.
- `src/app/opengraph-image.tsx` y `src/app/twitter-image.tsx` — imagen de previsualización generada con `next/og` (`src/lib/og-imagen.tsx`).
- `src/types/index.ts` — tipos compartidos (Skill, ContactForm, SocialLink, etc.).

## Convenciones

- Tema claro/oscuro con `next-themes` (`ThemeProvider` en `src/components/`), variante `dark:` por clase (ver `globals.css`); todo estilo nuevo debe incluir variantes `dark:`. El hero es oscuro en ambos temas.
- Iconos: Lucide React; los íconos decorativos llevan `aria-hidden` y los enlaces solo-ícono un `aria-label` del diccionario (`t.a11y`).
- Formularios con react-hook-form (ver Contact), con `aria-invalid` y `aria-describedby` en los errores.
- `next.config.ts` define las cabeceras de seguridad (X-Frame-Options, nosniff, Referrer-Policy, una CSP mínima sin `script-src`, HSTS y Permissions-Policy) y desactiva `X-Powered-By`. Si se agregan imágenes remotas, declarar sus dominios ahí (`images.remotePatterns`).
- El hero no tiene animación de entrada: sus acciones deben llegar visibles en el HTML del servidor.

## Variables de entorno

- `NEXT_PUBLIC_SITE_URL` — URL pública del sitio. Se inyecta en build; si falta, se usa el dominio de Railway (ver `src/lib/site.ts`). No definir defaults en `next.config.ts` (un default a localhost terminaba en og:image).
- `GITHUB_TOKEN` — opcional (token sin permisos); sube el límite de la API de GitHub de 60 a 5000 req/h.
- `RESEND_API_KEY` — necesaria para que el formulario de contacto envíe correos.
- `CONTACTO_EMAIL_DESTINO` — opcional; por defecto el email de `personal.ts`. Sin dominio verificado en Resend, solo puede ser el email de la cuenta de Resend.
- `CONTACTO_EMAIL_REMITENTE` — opcional; requiere dominio verificado (por defecto `onboarding@resend.dev`).
- La imagen OG carga Inter desde `src/assets/fonts/` con `fs`; `next.config.ts` la incluye vía `outputFileTracingIncludes` para el output standalone.
