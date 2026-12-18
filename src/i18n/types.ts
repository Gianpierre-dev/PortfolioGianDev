// Interfaz del diccionario de traducciones. El español (es.ts) es la fuente de
// verdad del shape; en.ts debe implementar exactamente las mismas keys.

export type Idioma = 'es' | 'en';

export interface DiccionarioNav {
  inicio: string;
  about: string;
  servicios: string;
  proyectos: string;
  habilidades: string;
  contacto: string;
  rolLogo: string;
  irInicio: string;
  navegacionPrincipal: string;
  cambiarTema: string;
  cambiarTemaClaro: string;
  cambiarTemaOscuro: string;
  cambiarIdioma: string;
  abrirMenu: string;
  cerrarMenu: string;
}

// Nombres accesibles de enlaces y botones que solo muestran un ícono.
export interface DiccionarioA11y {
  saltarContenido: string;
  github: string;
  linkedin: string;
  email: string;
  whatsapp: string;
  nuevaPestana: string;
  // Prefijo del alt del avatar; el nombre se concatena en el componente.
  fotoPerfil: string;
}

// Textos de los accesos a WhatsApp (navbar, portada, servicios, proyectos
// privados y contacto). Los mensajes son el primer texto que recibe Gian.
export interface DiccionarioWhatsapp {
  cta: string;
  mensajeGeneral: string;
  // Se completa con el título del proyecto: "...un sistema como {título}."
  mensajeProyecto: string;
  // Línea tenue bajo los botones de WhatsApp (portada y servicios). Solo
  // compromisos confirmados por Gian (los mismos de contact.garantias).
  garantia: string;
}

export interface DiccionarioHero {
  titularPre: string;
  titularDestacado: string;
  titularPost: string;
  areas: string;
  // Prueba en formato ficha (campo · valor), en la misma forma que los sistemas privados.
  prueba: CampoFicha[];
  ctaProyectos: string;
  ctaCV: string;
}

export interface DiccionarioAboutStats {
  experiencia: string;
  proyectos: string;
}

export interface DiccionarioAbout {
  titulo: string;
  subtitulo: string;
  bioParrafos: string[];
  stats: DiccionarioAboutStats;
  experienciaTitulo: string;
  // Botón (solo en celular) que muestra los cargos plegados.
  verTodaExperiencia: string;
  verMenosExperiencia: string;
}

export interface ServicioTraducido {
  titulo: string;
  beneficio: string;
  // Experiencia laboral que respalda el servicio, además de sus proyectos.
  respaldo?: string;
}

export interface PasoProceso {
  titulo: string;
  descripcion: string;
}

export interface DiccionarioServicios {
  titulo: string;
  subtitulo: string;
  // Orden fijo: planillas/RRHH, SUNAT, estudios contables, web corporativa.
  items: ServicioTraducido[];
  // Etiquetas de los campos de respaldo de cada servicio.
  campoPrueba: string;
  campoExperiencia: string;
  procesoTitulo: string;
  procesoSubtitulo: string;
  pasos: PasoProceso[];
  cta: string;
}

export interface DiccionarioProjects {
  titulo: string;
  subtitulo: string;
  // Aclaración de términos locales (SUNAT, planilla) para lectores extranjeros.
  // Solo existe en los idiomas que la necesitan.
  notaContexto?: string;
  status: {
    live: string;
    development: string;
  };
  privadoBadge: string;
  // Encabezado de la ficha de los sistemas privados.
  fichaTitulo: string;
  // Bloque plegado con la nota técnica y el stack de cada proyecto.
  detallesTecnicos: string;
  // Pregunta sobre el botón de WhatsApp que cierra la sección.
  ctaCierre: string;
  // Enlace de regreso que aparece en la fila al llegar desde un servicio.
  volverServicios: string;
  // Encabezados de los grupos de proyectos de clientes.
  grupoSistemas: string;
  grupoSitios: string;
  // Sustantivo del conteo accesible de cada grupo: "(3 proyectos)".
  proyectosContados: string;
  // Prefijo de la antigüedad del último push: "Código actualizado hace 2 meses".
  actualizado: string;
  // Bloque plegable con los proyectos propios (sincronizados desde GitHub).
  otrosTitulo: string;
  otrosDescripcion: string;
  // Etiqueta bajo el enlace de Servicios cuando la prueba es un proyecto propio.
  repoPropio: string;
  consultar: string;
  verDemo: string;
  codigo: string;
  // Prefijo del alt de la captura; el título del proyecto se concatena.
  capturaAlt: string;
  estrellas: string;
  forks: string;
}

export interface DiccionarioSkills {
  titulo: string;
  subtitulo: string;
  categorias: {
    frontend: string;
    backend: string;
    database: string;
    tools: string;
  };
}

export interface DiccionarioContact {
  titulo: string;
  subtitulo: string;
  infoTitulo: string;
  infoTexto: string;
  // Compromisos confirmados por Gian (PRODUCT.md); no agregar otros sin confirmación.
  garantias: string[];
  labels: {
    email: string;
    telefono: string;
    ubicacion: string;
    horario: string;
  };
  valores: {
    ubicacion: string;
    horario: string;
  };
  descripciones: {
    email: string;
    // En pantallas táctiles el email abre el cliente de correo en vez de copiarse.
    emailTactil: string;
    telefono: string;
    telefonoTactil: string;
    ubicacion: string;
    horario: string;
  };
  badgeCopiar: string;
  formTitulo: string;
  formAviso: string;
  form: {
    nombre: string;
    email: string;
    asunto: string;
    mensaje: string;
    nombrePlaceholder: string;
    emailPlaceholder: string;
    asuntoPlaceholder: string;
    mensajePlaceholder: string;
    enviar: string;
    enviando: string;
    // Etiqueta del campo trampa contra bots (no visible).
    trampa: string;
    // Marca de los campos que se pueden dejar vacíos.
    opcional: string;
    // Pista bajo el campo Mensaje con el mínimo requerido.
    mensajeAyuda: string;
  };
  validaciones: {
    nombreRequerido: string;
    nombreMin: string;
    emailRequerido: string;
    emailInvalido: string;
    asuntoMin: string;
    mensajeRequerido: string;
    mensajeMin: string;
  };
  mensajes: {
    copiado: string;
    exito: string;
    error: string;
    limite: string;
  };
}

export interface DiccionarioFooter {
  descripcion: string;
  navegacionTitulo: string;
  navegacion: {
    about: string;
    servicios: string;
    proyectos: string;
    habilidades: string;
    contacto: string;
  };
  contactoTitulo: string;
  ubicacion: string;
  copyright: string;
  disponible: string;
}

export interface ExperienciaTraducida {
  position: string;
  description: string;
  period: string;
}

export interface ProyectoTraducido {
  title: string;
  // Qué problema resuelve y para quién, en lenguaje de negocio.
  description: string;
  // Una línea técnica breve; el stack completo vive en los datos del proyecto.
  technicalNote: string;
  // Ficha del sistema: campos concretos y verificables. Los sistemas privados
  // la muestran en lugar de la captura que no pueden publicar.
  ficha?: CampoFicha[];
}

export interface CampoFicha {
  campo: string;
  valor: string;
}

// Textos traducidos de un proyecto propio sincronizado desde GitHub. Son
// opcionales: sin ellos, la fila usa el nombre y la descripción del repo.
export interface RepoTraducido {
  title?: string;
  description?: string;
  technicalNote?: string;
}

export interface Diccionario {
  nav: DiccionarioNav;
  a11y: DiccionarioA11y;
  whatsapp: DiccionarioWhatsapp;
  hero: DiccionarioHero;
  about: DiccionarioAbout;
  servicios: DiccionarioServicios;
  projects: DiccionarioProjects;
  skills: DiccionarioSkills;
  contact: DiccionarioContact;
  footer: DiccionarioFooter;
  // Keyed por company (personal.ts mantiene company y los textos de respaldo).
  experiencias: Record<string, ExperienciaTraducida>;
  // Keyed por id de proyecto (data/proyectos.ts mantiene stack, sitio y captura).
  proyectos: Record<string, ProyectoTraducido>;
  // Keyed por nombre exacto del repositorio en GitHub.
  repos: Record<string, RepoTraducido>;
}
