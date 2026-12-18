import type { Diccionario } from './types';

// Diccionario en español. Fuente de verdad del shape de traducciones.
export const es: Diccionario = {
  nav: {
    inicio: 'Inicio',
    about: 'Sobre mí',
    servicios: 'Servicios',
    proyectos: 'Proyectos',
    habilidades: 'Stack',
    contacto: 'Contacto',
    rolLogo: 'Full Stack Developer',
    irInicio: 'Ir al inicio',
    navegacionPrincipal: 'Navegación principal',
    cambiarTema: 'Cambiar tema',
    cambiarTemaClaro: 'Cambiar a modo claro',
    cambiarTemaOscuro: 'Cambiar a modo oscuro',
    // Empieza por el texto visible del botón (WCAG 2.5.3): funciona con control por voz.
    cambiarIdioma: 'ES | EN: cambiar idioma a inglés',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
  },
  a11y: {
    saltarContenido: 'Saltar al contenido principal',
    github: 'Perfil de GitHub',
    linkedin: 'Perfil de LinkedIn',
    email: 'Enviar un correo',
    whatsapp: 'Escribir por WhatsApp',
    nuevaPestana: 'se abre en una nueva pestaña',
    fotoPerfil: 'Foto profesional de',
  },
  whatsapp: {
    cta: 'Escríbeme por WhatsApp',
    mensajeGeneral: 'Hola Gianpierre, vi tu portfolio y quiero conversar sobre un proyecto para mi empresa.',
    mensajeProyecto: 'Hola Gianpierre, vi tu portfolio y me interesa un sistema como',
    garantia: 'Respondo el mismo día hábil · La primera conversación no tiene costo',
  },
  hero: {
    titularPre: 'Construyo sistemas web a medida que',
    titularDestacado: 'ordenan y automatizan',
    titularPost: ' el trabajo de tu empresa.',
    areas:
      'Planillas y RRHH, procesos SUNAT, sistemas para estudios contables, tiendas online y sitios con panel de administración propio.',
    prueba: [
      // Sin nombres propios: SIGEMYPE es la empresa cliente y en la portada no dice nada.
      { campo: 'En producción', valor: 'Gestión contable y RRHH multiempresa' },
      { campo: 'Proyectos', valor: '25+ completados' },
      { campo: 'Trato', valor: 'Directo conmigo' },
    ],
    ctaProyectos: 'Ver proyectos',
    ctaCV: 'Descargar CV',
  },
  about: {
    titulo: 'Sobre mí',
    subtitulo: 'Quién desarrolla tu sistema y con qué experiencia.',
    bioParrafos: [
      'Soy desarrollador full stack y trabajo con empresas peruanas que necesitan dejar atrás las hojas de cálculo y los procesos manuales: planillas, recursos humanos, inventarios y trámites con SUNAT.',
      'Me encargo del proyecto completo: entiendo tu proceso, propongo la solución, la desarrollo y la dejo funcionando en producción. Hoy también lidero el desarrollo de sistemas internos como Tech Lead en STI GOLD.',
      'Construyo con tecnologías actuales (TypeScript, NestJS, Next.js y PostgreSQL) y con pruebas automatizadas, para que el sistema sea confiable y fácil de mantener a medida que tu empresa crece.',
    ],
    stats: {
      experiencia: 'Años como full stack',
      proyectos: 'Proyectos completados',
    },
    experienciaTitulo: 'Experiencia profesional',
    verTodaExperiencia: 'Ver toda la experiencia',
    verMenosExperiencia: 'Ver menos',
  },
  servicios: {
    titulo: 'Servicios',
    subtitulo: 'Lo que puedo construir para tu empresa. Cada servicio enlaza al proyecto que lo respalda.',
    items: [
      {
        titulo: 'Sistemas de planillas y RRHH a medida',
        beneficio:
          'Calcula la planilla según el régimen laboral de cada trabajador, genera boletas y centraliza legajos, contratos y documentos del personal.',
      },
      {
        titulo: 'Automatización de procesos SUNAT',
        beneficio:
          'Descarga y clasifica de forma masiva facturas, boletas y guías de remisión del portal SUNAT, sin horas de trabajo manual ni descargas una por una.',
        respaldo: 'Automatización de consultas SUNAT como Tech Lead en STI GOLD',
      },
      {
        titulo: 'Sistemas de gestión para estudios contables',
        beneficio:
          'Cronogramas de vencimientos con alertas antes de cada fecha límite, parte diario del equipo y consultas de RUC, DNI y tipo de cambio en un solo lugar.',
      },
      {
        titulo: 'Sitios web y tiendas online',
        beneficio:
          'Web o tienda online rápida y adaptada a móviles: catálogo, carrito, pagos con Yape o Plin y pedidos por WhatsApp, lista para que tus clientes te encuentren en Google.',
      },
    ],
    campoPrueba: 'Prueba',
    campoExperiencia: 'Experiencia',
    procesoTitulo: 'Cómo trabajo',
    procesoSubtitulo: 'Un proceso claro, desde la primera conversación hasta el sistema en producción.',
    pasos: [
      {
        titulo: 'Reunión de descubrimiento',
        descripcion: 'Conversamos sobre tu proceso actual, el problema que quieres resolver y tus objetivos.',
      },
      {
        titulo: 'Propuesta y alcance',
        descripcion: 'Recibes una propuesta con el alcance y el plan de entregas definidos antes de empezar.',
      },
      {
        titulo: 'Desarrollo con entregas periódicas',
        descripcion: 'Avanzamos por etapas y revisas el sistema funcionando en cada entrega, no solo al final.',
      },
      {
        titulo: 'Despliegue y soporte',
        descripcion:
          'Publico el sistema en producción, te entrego el código fuente, que es 100 % de tu propiedad, y te acompaño con soporte después de la entrega.',
      },
    ],
    cta: 'Cuéntame tu proyecto por WhatsApp',
  },
  projects: {
    titulo: 'Proyectos',
    subtitulo:
      'Sistemas de gestión, tiendas online y sitios web; cada uno indica si está en producción o en desarrollo. Los sistemas privados se desarrollaron para empresas: no publico su código ni sus datos.',
    status: {
      live: 'En producción',
      development: 'En desarrollo',
    },
    privadoBadge: 'Privado',
    fichaTitulo: 'Ficha del sistema',
    detallesTecnicos: 'Detalles técnicos',
    ctaCierre: '¿Necesitas un sistema así para tu empresa?',
    volverServicios: 'Volver a Servicios',
    grupoSistemas: 'Sistemas de gestión',
    grupoSitios: 'Sitios web y tiendas',
    proyectosContados: 'proyectos',
    actualizado: 'Código actualizado',
    otrosTitulo: 'Proyectos propios',
    otrosDescripcion: 'Productos y herramientas que desarrollo por mi cuenta, con código público.',
    repoPropio: 'Proyecto propio, código público',
    consultar: 'Consultar',
    verDemo: 'Ver sitio',
    codigo: 'Código',
    capturaAlt: 'Captura de la página principal de',
    estrellas: 'estrellas',
    forks: 'forks',
  },
  skills: {
    titulo: 'Stack tecnológico',
    subtitulo: 'Tecnologías con las que construyo y despliego los sistemas',
    categorias: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Bases de datos',
      tools: 'Herramientas',
    },
  },
  contact: {
    titulo: 'Contacto',
    subtitulo: 'Cuéntame qué necesita tu empresa y te propongo los siguientes pasos.',
    infoTitulo: 'Escríbeme como prefieras',
    infoTexto: 'Por WhatsApp o por correo, conversamos sobre tu proceso actual y lo que quieres resolver.',
    garantias: [
      'Respondo el mismo día hábil.',
      'La primera conversación para entender tu proyecto no tiene costo.',
      'Trabajo con acuerdo de confidencialidad sobre los datos de tu empresa.',
      'El código fuente es 100 % propiedad intelectual tuya.',
    ],
    labels: {
      email: 'Email',
      telefono: 'WhatsApp',
      ubicacion: 'Ubicación',
      horario: 'Horario',
    },
    valores: {
      ubicacion: 'Perú',
      horario: '9:00 AM - 6:00 PM',
    },
    descripciones: {
      email: 'Haz clic para copiar el email',
      emailTactil: 'Toca para escribirme un correo',
      telefono: 'Haz clic para abrir el chat',
      telefonoTactil: 'Toca para abrir el chat',
      ubicacion: 'Disponible para trabajo remoto',
      horario: 'Hora de Perú (UTC-5)',
    },
    badgeCopiar: 'Copiar',
    formTitulo: 'Escríbeme por correo',
    formAviso: 'Llega directo a mi correo y te respondo a la dirección que indiques.',
    form: {
      nombre: 'Nombre',
      email: 'Email',
      asunto: 'Asunto',
      mensaje: 'Mensaje',
      nombrePlaceholder: 'Tu nombre completo',
      emailPlaceholder: 'tu@email.com',
      asuntoPlaceholder: 'Ej.: sistema de planillas',
      mensajePlaceholder: 'Cuéntame sobre tu proyecto o consulta...',
      enviar: 'Enviar mensaje',
      enviando: 'Enviando...',
      trampa: 'No completes este campo',
      opcional: 'opcional',
      mensajeAyuda: 'Mínimo 10 caracteres. Cuéntame qué necesitas resolver.',
    },
    validaciones: {
      nombreRequerido: 'El nombre es requerido',
      nombreMin: 'El nombre debe tener al menos 2 caracteres',
      emailRequerido: 'El email es requerido',
      emailInvalido: 'Revisa el email: debe tener el formato nombre@empresa.com',
      asuntoMin: 'El asunto debe tener al menos 3 caracteres',
      mensajeRequerido: 'El mensaje es requerido',
      mensajeMin: 'El mensaje debe tener al menos 10 caracteres',
    },
    mensajes: {
      copiado: 'Email copiado al portapapeles.',
      exito: 'Mensaje enviado. Te respondo el mismo día hábil en tu correo.',
      error: 'No se pudo enviar el mensaje. Mientras tanto, puedes escribirme directamente:',
      limite: 'Ya recibí tus mensajes recientes. Si necesitas algo más, escríbeme directamente:',
    },
  },
  footer: {
    descripcion:
      'Sistemas web a medida para empresas peruanas: planillas y RRHH, procesos SUNAT, estudios contables, tiendas online y sitios con panel propio.',
    navegacionTitulo: 'Navegación',
    navegacion: {
      about: 'Sobre mí',
      servicios: 'Servicios',
      proyectos: 'Proyectos',
      habilidades: 'Stack',
      contacto: 'Contacto',
    },
    contactoTitulo: 'Contacto',
    ubicacion: 'Perú',
    copyright: 'Todos los derechos reservados.',
    disponible: 'Disponible para proyectos',
  },
  experiencias: {
    'STI GOLD': {
      period: 'Enero 2026 - Presente',
      position: 'Tech Lead & Full Stack Developer',
      description:
        'Desarrollo completo de sistemas internos: arquitectura, backend, frontend y deploy. Automatización de consultas SUNAT con Playwright y APIs REST con Spring Boot y NestJS, con almacenamiento de archivos en Wasabi S3.',
    },
    JJMM: {
      period: 'Enero 2026 - Presente',
      position: 'Programador',
      description:
        'Desarrollo de software a medida para necesidades operativas de la empresa y automatización de procesos contables con Python.',
    },
    SipnasisCode: {
      period: 'Julio 2025 - Diciembre 2025',
      position: 'Full Stack Developer',
      description:
        'Desarrollo de múltiples sistemas empresariales para clientes de la agencia, participando en proyectos Full Stack bajo acuerdo de confidencialidad.',
    },
    'GALDIAZ S.A.C.': {
      period: '2024 - Julio 2025',
      position: 'Programador Informático',
      description:
        'Sistema de control de inventario y gestión de stock, automatización de tareas administrativas con Python y macros VBA, y optimización de base de datos SQL Server.',
    },
    'Mr. Sif': {
      period: '2024',
      position: 'Front-End Developer & SEO',
      description:
        'Desarrollo de interfaces web con AlpineJS y Tailwind CSS, y gestión de posicionamiento SEO y marketing digital.',
    },
    'Ingecem Perú': {
      period: '2018 - 2022',
      position: 'Desarrollador Web',
      description:
        'Desarrollo de sistema de control de inventario en C#, diseño e implementación de interfaces de usuario y apoyo en el levantamiento de requerimientos.',
    },
  },
  proyectos: {
    '1': {
      title: 'Sistema de Planillas Multiempresa',
      description:
        'Calcula la planilla de los 6 regímenes laborales privados del Perú para varias empresas a la vez: descuenta préstamos y adelantos, calcula liquidaciones de cese y emite las boletas en PDF. El cierre de cada mes se carga desde una plantilla Excel prellenada que muestra qué va a cambiar antes de aplicarse.',
      technicalNote: 'Más de 1000 pruebas automatizadas que se ejecutan antes de cada cambio.',
      ficha: [
        { campo: 'Regímenes', valor: '6 regímenes laborales privados' },
        { campo: 'Emite', valor: 'Boletas y liquidaciones' },
        { campo: 'Cierre', valor: 'Plantilla Excel prellenada' },
        { campo: 'Pruebas', valor: 'Más de 1000 automatizadas' },
      ],
    },
    '2': {
      // Empresa cliente y qué se hizo, como en los sitios públicos.
      title: 'SIGEMYPE — gestión del estudio contable',
      description:
        'Reemplaza el Excel de vencimientos que se armaba a mano y circulaba por correo: un solo cronograma SUNAT compartido por todo el equipo, con alertas desde 5 días antes de cada fecha límite, parte diario con aprobación y claves SOL guardadas cifradas.',
      technicalNote: 'Importa y exporta el cronograma en Excel, y cifra las claves SOL con AES-256.',
      ficha: [
        { campo: 'Usuario', valor: 'Estudios contables' },
        { campo: 'Alertas', valor: 'Desde 5 días antes del vencimiento' },
        { campo: 'Equipo', valor: 'Parte diario con aprobación' },
        { campo: 'Claves SOL', valor: 'Guardadas cifradas' },
      ],
    },
    '3': {
      title: 'Sistema de RRHH Multiempresa',
      description:
        'Lleva al personal de varias empresas en un solo sistema: legajos, contratos generados desde plantillas, vacaciones y photochecks. El tareo se importa desde Excel y pasa directo a la planilla y a la boleta en PDF, que se envía por correo. Cada noche marca los contratos y carnets SUCAMEC vencidos y actualiza las tasas de AFP.',
      technicalNote: 'La planilla reproduce la del cliente, comparada columna por columna, y la base se respalda cada noche.',
      ficha: [
        { campo: 'Empresas', valor: 'Varias en una instalación' },
        { campo: 'Tareo', valor: 'Importado desde Excel' },
        { campo: 'Emite', valor: 'Boletas, contratos y photochecks' },
        { campo: 'Cada noche', valor: 'Vencimientos y tasas AFP' },
      ],
    },
    '9': {
      title: 'Valentino Benites — tienda online',
      description:
        'Tienda online de carteras y accesorios artesanales hechos a pedido: catálogo por categorías, carrito, pago con Yape o Plin y envíos a todo el Perú, con un panel para que la marca administre sus productos.',
      technicalNote: 'Monorepo con frontend Next.js y API NestJS + Prisma; panel con autenticación JWT, imágenes en S3 e importación del catálogo desde Excel.',
    },
    '12': {
      title: 'Human Touch Books — sitio editorial con panel propio',
      description:
        'Sitio de una editorial peruana de textos escolares de tutoría y plan lector: catálogo por grado y línea, páginas institucionales, preguntas frecuentes y formulario de contacto. La editorial edita textos, imágenes, libros y páginas desde su propio panel, sin depender de un desarrollador.',
      technicalNote: 'Astro con renderizado en servidor, Prisma y PostgreSQL; panel con sesiones JWT revocables, imágenes optimizadas con sharp en S3, formulario con límite de intentos y pruebas automatizadas.',
    },
    '10': {
      title: "Tlacuache's Store — catálogo outlet",
      description:
        'Catálogo online de un outlet de carteras y billeteras de marca: muestra precio de outlet frente al precio de tienda, novedades y categorías, y los pedidos se cierran por WhatsApp.',
      technicalNote: 'Sitio rápido y estático con Astro y Tailwind CSS.',
    },
    '11': {
      title: 'Mr. Sif — sitio comercial',
      description:
        'Sitio comercial de un sistema de facturación electrónica para mypes: presenta beneficios, soluciones y planes, y lleva a los visitantes a solicitar una demo.',
      technicalNote: 'Interfaces con AlpineJS y Tailwind CSS, y posicionamiento SEO.',
    },
  },
  // Proyectos propios: los publica el topic "portfolio" en GitHub. Estas
  // entradas solo traducen o mejoran el título y la descripción del repo.
  repos: {
    'Sistema-de-automatizaciones-Sunat-': {
      title: 'Automatización SUNAT',
      description:
        'Descarga de forma masiva los comprobantes electrónicos (facturas, boletas y guías de remisión) del portal SUNAT y los clasifica automáticamente, sin trabajo manual.',
      technicalNote: 'Scraping con Playwright, lectura de XML UBL 2.1 e interfaz de escritorio con PySide6.',
    },
    TeachGenius_Frontend: {
      title: 'TeachGenius',
      description:
        'Plataforma educativa: los docentes crean sopas de letras sobre figuras literarias y los alumnos las resuelven desde cualquier dispositivo, contra el tiempo.',
      technicalNote: 'Backend NestJS con Prisma y frontend Astro + React.',
    },
    'Tonin-Web': {
      title: 'Tonin',
      description:
        'Producto propio: frases motivacionales según tu estado de ánimo, con música ambiental, experiencia tipo swipe y panel de administración.',
      technicalNote: 'Frontend React con Zustand; API en Java 21 + Spring Boot con JWT y almacenamiento en Wasabi S3.',
    },
  },
};
