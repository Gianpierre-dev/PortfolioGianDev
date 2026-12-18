'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useIdioma } from '@/i18n/LanguageProvider';
import IconoWhatsapp from '@/components/ui/IconoWhatsapp';
import { urlWhatsapp } from '@/lib/email';
import { EASE_SITE } from '@/lib/motion';
import { scrollToSection } from '@/lib/utils';
import type { RepoPortfolio } from '@/lib/github';
import type { Diccionario, Idioma } from '@/i18n/types';
import { idAnclaProyecto, idAnclaRepo, proyectos, type EstadoProyecto, type ProyectoBase } from '@/data/proyectos';
import { ArrowLeft, ChevronDown, ExternalLink, Github, Star, Lock, GitBranch } from 'lucide-react';

// Un solo indicador de estado por fila: punto + etiqueta. Azul (el acento del
// sitio) para lo que está en producción; gris para el resto. El verde queda
// reservado para WhatsApp.
const statusStyles: Record<EstadoProyecto, { dot: string; text: string }> = {
  live: { dot: 'bg-blue-600 dark:bg-blue-400', text: 'text-blue-700 dark:text-blue-400' },
  development: { dot: 'bg-gray-400', text: 'text-gray-600 dark:text-gray-400' }
};

// Pasado este plazo no se muestra "Código actualizado hace…".
const DIAS_ACTUALIZACION_RECIENTE = 90;

// Enlaces de acción con área táctil de 44 px de alto como mínimo.
const CLASES_ENLACE = 'inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

const FILA_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_SITE } }
};

interface ProjectsProps {
  // Repos con el topic "portfolio". Se obtienen en el servidor (page.tsx →
  // src/lib/github.ts, cache de 1 h), nunca desde el navegador.
  repos: RepoPortfolio[];
}

// Antigüedad del último push en lenguaje natural ("hace 3 días").
function formatearAntiguedad(iso: string, idioma: Idioma, ahora: number): string {
  const dias = Math.round((ahora - new Date(iso).getTime()) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat(idioma, { numeric: 'auto' });

  if (dias < 30) return rtf.format(-dias, 'day');

  const meses = Math.round(dias / 30);
  if (meses < 12) return rtf.format(-meses, 'month');

  return rtf.format(-Math.round(meses / 12), 'year');
}

// La hora actual se toma tras el montaje: si se calculara durante el render,
// el HTML del servidor y el del cliente podrían diferir (hydration mismatch).
function useAhora(): number | null {
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    setAhora(Date.now());
  }, []);

  return ahora;
}

export default function Projects({ repos }: ProjectsProps) {
  const { t, idioma } = useIdioma();
  const ahora = useAhora();

  // El trabajo para clientes es la prueba principal y se agrupa por tipo (sin
  // ocultar ninguno): primero los sistemas de gestión, luego los sitios web.
  // Los proyectos propios llegan de GitHub y quedan plegados para no diluirla.
  const sistemas = proyectos.filter((project) => project.private);
  const sitios = proyectos.filter((project) => !project.private);

  return (
    <section id="projects" className="relative py-20 bg-white dark:bg-gray-950 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t.projects.titulo}
          </h2>
          <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            {t.projects.subtitulo}
          </p>
          {t.projects.notaContexto && (
            <p className="max-w-2xl mt-3 text-sm italic text-gray-500 dark:text-gray-400">
              {t.projects.notaContexto}
            </p>
          )}
        </motion.div>

        {/* Trabajo para clientes, agrupado por tipo */}
        <GrupoProyectos titulo={t.projects.grupoSistemas} cantidad={sistemas.length} t={t}>
          {sistemas.map((project) => (
            <FilaSistema key={project.id} project={project} t={t} />
          ))}
        </GrupoProyectos>
        {/* Los sitios van en filas compactas: la captura y el sitio en vivo ya
            prueban el trabajo, y la sección ocupa menos pantallas. */}
        <GrupoProyectos titulo={t.projects.grupoSitios} cantidad={sitios.length} t={t}>
          {sitios.map((project) => (
            <FilaSitio key={project.id} project={project} t={t} />
          ))}
        </GrupoProyectos>

        {/* Proyectos propios, sincronizados desde GitHub: plegados por defecto */}
        {repos.length > 0 && (
          <details className="group/otros mt-10 rounded-2xl border border-gray-200 dark:border-gray-800">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 [&::-webkit-details-marker]:hidden">
              <span>
                {/* h3, al mismo nivel que los grupos de clientes: las filas de adentro son h4 */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t.projects.otrosTitulo}
                  <span className="ml-2 font-mono text-sm font-normal text-gray-500 dark:text-gray-400" aria-hidden="true">
                    {repos.length}
                  </span>
                  <span className="sr-only"> ({repos.length} {t.projects.proyectosContados})</span>
                </h3>
                <span className="block text-sm text-gray-600 dark:text-gray-400">
                  {t.projects.otrosDescripcion}
                </span>
              </span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 group-open/otros:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            {/* Sin animación de entrada: las filas se montan ocultas dentro del details */}
            <motion.ul
              className="divide-y divide-gray-200 dark:divide-gray-800 px-5"
              initial="visible"
              animate="visible"
            >
              {repos.map((repo) => (
                <FilaRepo key={repo.nombre} repo={repo} idioma={idioma} ahora={ahora} t={t} />
              ))}
            </motion.ul>
          </details>
        )}

        {/* Acceso a WhatsApp a mitad de página: después de la prueba, sin esperar a Contacto */}
        <div className="mt-12 flex flex-col items-start gap-3">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">{t.projects.ctaCierre}</p>
          <a
            href={urlWhatsapp(t.whatsapp.mensajeGeneral)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.whatsapp.cta} (${t.a11y.nuevaPestana})`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
          >
            <IconoWhatsapp className="w-5 h-5" />
            {t.whatsapp.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

// Un grupo de proyectos con su encabezado. Cada grupo anima su entrada al
// aparecer en pantalla.
function GrupoProyectos({ titulo, cantidad, t, children }: {
  titulo: string;
  cantidad: number;
  t: Diccionario;
  children: React.ReactNode;
}) {
  const listaRef = useRef<HTMLUListElement>(null);
  const enVista = useInView(listaRef, { once: true, amount: 0.05 });
  if (cantidad === 0) return null;

  return (
    <div className="mt-10 first:mt-0">
      <h3 className="border-b border-gray-300 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-white">
        {titulo}
        {/* El número se ve solo; el lector de pantalla oye "(3 proyectos)", no "Sistemas de gestión3" */}
        <span className="ml-2 font-mono text-sm font-normal text-gray-500 dark:text-gray-400" aria-hidden="true">{cantidad}</span>
        <span className="sr-only"> ({cantidad} {t.projects.proyectosContados})</span>
      </h3>
      <motion.ul
        ref={listaRef}
        className="divide-y divide-gray-200 dark:divide-gray-800"
        initial="hidden"
        animate={enVista ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {children}
      </motion.ul>
    </div>
  );
}

function StatusBadge({ status, t }: { status: EstadoProyecto; t: Diccionario }) {
  const config = statusStyles[status];

  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold ${config.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {t.projects.status[status]}
    </span>
  );
}

// Solo visible si se llegó desde un servicio (data-desde-servicios en la fila):
// vuelve al punto de partida.
function EnlaceVolverServicios({ t }: { t: Diccionario }) {
  return (
    <a
      href="#services"
      onClick={(evento) => {
        evento.preventDefault();
        const fila = evento.currentTarget.closest<HTMLElement>('[data-desde-servicios]');
        if (fila) delete fila.dataset.desdeServicios;
        // Si la entrada actual es el salto desde Servicios, volver restaura la
        // posición exacta; si el visitante navegó entre medio, se va a Servicios.
        const estado = window.history.state as { desdeServicios?: boolean } | null;
        if (estado?.desdeServicios) {
          window.history.back();
        } else {
          scrollToSection('services');
        }
      }}
      className="mb-2 hidden min-h-11 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 dark:hover:text-blue-300 group-data-[desde-servicios=true]:inline-flex"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {t.projects.volverServicios}
    </a>
  );
}

// La nota técnica y el stack quedan plegados: el cliente no los necesita para
// decidir y el lector técnico que los busca los encuentra. Sin animación.
function DetallesTecnicos({ tech, nota, t }: { tech: string[]; nota?: string; t: Diccionario }) {
  if (tech.length === 0 && !nota) return null;

  return (
    <details className="group/tec text-sm open:basis-full">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-md font-medium text-gray-600 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-gray-400 dark:hover:text-white [&::-webkit-details-marker]:hidden">
        {t.projects.detallesTecnicos}
        <ChevronDown
          className="h-4 w-4 transition-transform duration-200 group-open/tec:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="pb-2">
        {nota && <p className="leading-relaxed text-gray-600 dark:text-gray-400">{nota}</p>}
        {tech.length > 0 && (
          <p className="mt-1 font-mono text-xs leading-relaxed text-gray-500 dark:text-gray-400">{tech.join(' · ')}</p>
        )}
      </div>
    </details>
  );
}

function EnlaceSitio({ url, titulo, t }: { url: string; titulo: string; t: Diccionario }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.projects.verDemo}: ${titulo} (${t.a11y.nuevaPestana})`}
      className={`${CLASES_ENLACE} text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300`}
    >
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
      {t.projects.verDemo}
    </a>
  );
}

// Fila compacta de un sitio público: miniatura desde md, nombre, estado, una
// frase y el acceso al sitio en vivo.
function FilaSitio({ project, t }: { project: ProyectoBase; t: Diccionario }) {
  const textos = t.proyectos[String(project.id)];
  if (!textos) return null;

  return (
    <motion.li id={idAnclaProyecto(project.id)} variants={FILA_VARIANTS} className="group scroll-mt-24">
      <div
        className={`-mx-4 grid grid-cols-1 gap-x-6 gap-y-1 rounded-xl px-4 py-4 transition-colors duration-700 group-data-[destacado=true]:bg-blue-50 dark:group-data-[destacado=true]:bg-blue-500/10 md:items-start ${
          project.imagen ? 'md:grid-cols-[10rem_minmax(0,1fr)]' : ''
        }`}
      >
        {project.imagen && (
          // En celular no hay miniatura: el enlace al sitio en vivo ya es la prueba.
          <div className="hidden aspect-[16/10] overflow-hidden rounded-md border border-gray-200 dark:border-gray-800 md:block">
            <Image
              src={project.imagen}
              alt={`${t.projects.capturaAlt} ${textos.title}`}
              width={320}
              height={200}
              sizes="160px"
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
        <div className="min-w-0">
          <EnlaceVolverServicios t={t} />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">{textos.title}</h4>
            <StatusBadge status={project.status} t={t} />
          </div>
          <p className="mt-1 max-w-prose text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {textos.description}
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            {project.sitio && <EnlaceSitio url={project.sitio} titulo={textos.title} t={t} />}
            <DetallesTecnicos tech={project.tech} nota={textos.technicalNote} t={t} />
          </div>
        </div>
      </div>
    </motion.li>
  );
}

// Fila de un proyecto propio sincronizado desde GitHub. El título y la
// descripción salen del repositorio; el diccionario puede reemplazarlos por
// textos traducidos (t.repos, keyed por nombre del repo).
function FilaRepo({ repo, idioma, ahora, t }: {
  repo: RepoPortfolio;
  idioma: Idioma;
  ahora: number | null;
  t: Diccionario;
}) {
  const textos = t.repos[repo.nombre];
  const titulo = textos?.title ?? repo.titulo;
  const descripcion = textos?.description ?? repo.descripcion;
  const tech = repo.temas.length > 0 ? repo.temas : repo.lenguaje ? [repo.lenguaje] : [];
  const mostrarMetricas = repo.estrellas > 0 || repo.forks > 0;
  // La antigüedad del código solo se muestra si es reciente: "hace 9 meses" en un
  // proyecto en desarrollo se lee como abandonado, aunque no lo esté.
  const mostrarActualizacion =
    ahora !== null && ahora - new Date(repo.ultimoPush).getTime() <= DIAS_ACTUALIZACION_RECIENTE * 86_400_000;

  return (
    <motion.li id={idAnclaRepo(repo.nombre)} variants={FILA_VARIANTS} className="group scroll-mt-24">
      <div className="-mx-4 rounded-xl px-4 py-4 transition-colors duration-700 group-data-[destacado=true]:bg-blue-50 dark:group-data-[destacado=true]:bg-blue-500/10">
        <EnlaceVolverServicios t={t} />
        <h4 className="text-lg font-bold text-gray-900 dark:text-white">{titulo}</h4>
        {descripcion && (
          <p className="mt-1 max-w-prose text-sm leading-relaxed text-gray-600 dark:text-gray-300">{descripcion}</p>
        )}
        {(mostrarActualizacion || mostrarMetricas) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
            {mostrarActualizacion && ahora !== null && (
              <span>
                {t.projects.actualizado} {formatearAntiguedad(repo.ultimoPush, idioma, ahora)}
              </span>
            )}
            {mostrarMetricas && (
              <>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current text-gray-400" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{repo.estrellas}</span>
                  <span className="sr-only">{t.projects.estrellas}</span>
                </span>
                <span className="flex items-center gap-1">
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{repo.forks}</span>
                  <span className="sr-only">{t.projects.forks}</span>
                </span>
              </>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-5">
          {repo.urlSitio && <EnlaceSitio url={repo.urlSitio} titulo={titulo} t={t} />}
          <a
            href={repo.urlCodigo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.projects.codigo}: ${titulo} (${t.a11y.nuevaPestana})`}
            className={`${CLASES_ENLACE} text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white`}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            {t.projects.codigo}
          </a>
          <DetallesTecnicos tech={tech} nota={textos?.technicalNote} t={t} />
        </div>
      </div>
    </motion.li>
  );
}

// Fila de un sistema privado: cabecera y descripción a la izquierda, ficha a la
// derecha. No hay captura ni repositorio que publicar.
function FilaSistema({ project, t }: { project: ProyectoBase; t: Diccionario }) {
  const textos = t.proyectos[String(project.id)];
  // Un proyecto sin textos en el diccionario no se muestra, en lugar de romper la página.
  if (!textos) return null;

  return (
    // scroll-mt deja la fila visible bajo la barra de navegación fija.
    // data-destacado lo activa el enlace de Servicios: marca la fila a la que se llegó.
    <motion.li id={idAnclaProyecto(project.id)} variants={FILA_VARIANTS} className="group scroll-mt-24">
      {/* Tres bloques: cabecera, ficha y detalle. En móvil se apilan en ese orden
          (la ficha, que es la evidencia, va antes del stack); desde md la ficha
          ocupa la derecha a lo alto de la fila. El resaltado vive en este bloque
          y no en el <li>: así los filetes entre filas quedan rectos. */}
      <div className="-mx-4 grid grid-cols-1 gap-x-8 gap-y-3 rounded-xl px-4 py-5 transition-colors duration-700 group-data-[destacado=true]:bg-blue-50 dark:group-data-[destacado=true]:bg-blue-500/10 md:grid-cols-[minmax(0,1fr)_16rem] md:grid-rows-[auto_1fr] md:gap-y-4 md:py-7">
        {/* Cabecera */}
        <div className="min-w-0 md:col-start-1 md:row-start-1">
          <EnlaceVolverServicios t={t} />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">
              {textos.title}
            </h4>
            {project.private && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-semibold text-gray-600 dark:text-gray-300">
                <Lock className="w-3 h-3" aria-hidden="true" />
                {t.projects.privadoBadge}
              </span>
            )}
            <StatusBadge status={project.status} t={t} />
          </div>

          <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {textos.description}
          </p>
        </div>

        {/* Ficha de expediente: campo y valor en filas separadas por filetes. */}
        {textos.ficha && textos.ficha.length > 0 && (
          <figure className="rounded-lg border border-gray-300 dark:border-gray-700 md:col-start-2 md:row-span-2 md:row-start-1 md:self-start">
            <figcaption className="border-b border-gray-300 dark:border-gray-700 px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300">
              {t.projects.fichaTitulo}
            </figcaption>
            <dl className="divide-y divide-gray-200 dark:divide-gray-800 px-4">
              {textos.ficha.map(({ campo, valor }) => (
                <div key={campo} className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-2 py-2 text-sm">
                  <dt className="text-xs leading-5 text-gray-500 dark:text-gray-400">{campo}</dt>
                  <dd className="font-medium text-gray-900 dark:text-gray-100">{valor}</dd>
                </div>
              ))}
            </dl>
          </figure>
        )}

        {/* Detalle: la consulta y, plegado, el stack. El dato técnico ya figura
            en la ficha, así que la nota técnica no se repite. */}
        <div className="flex min-w-0 flex-wrap items-center gap-x-5 md:col-start-1 md:row-start-2 md:self-start">
          <a
            href={urlWhatsapp(`${t.whatsapp.mensajeProyecto} ${textos.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.projects.consultar}: ${textos.title} (${t.a11y.nuevaPestana})`}
            // Enlace con ícono, no botón: el acceso sigue ahí sin sumar otro bloque verde a la página.
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-green-700 transition-colors duration-200 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
          >
            <IconoWhatsapp className="w-4 h-4" />
            {t.projects.consultar}
          </a>
          <DetallesTecnicos tech={project.tech} nota={textos.ficha ? undefined : textos.technicalNote} t={t} />
        </div>
      </div>
    </motion.li>
  );
}
