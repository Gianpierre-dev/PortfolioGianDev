// Trabajo para clientes, curado manualmente: es la prueba principal del sitio.
// Nunca enlaza repositorios: el código es del cliente y el sitio promete
// confidencialidad. Los sistemas privados se documentan con su ficha; los
// sitios públicos, con su captura y el sitio en vivo.
// Los textos (título, descripción, nota técnica y ficha) viven en el
// diccionario i18n, keyed por id. Aquí solo permanecen los datos técnicos.
// Los proyectos propios no están aquí: se sincronizan desde GitHub
// (src/lib/github.ts, repos con el topic "portfolio").

export type EstadoProyecto = 'live' | 'development';

export interface ProyectoBase {
  id: number;
  status: EstadoProyecto;
  tech: string[];
  private: boolean;
  // Sitio en vivo; solo los proyectos públicos lo tienen.
  sitio?: string;
  // Captura del sitio en vivo (public/images/proyectos, 1280x800).
  imagen?: string;
}

// Ancla de la fila del proyecto: la usan los enlaces de Servicios hacia su prueba.
export function idAnclaProyecto(id: number): string {
  return `proyecto-${id}`;
}

// Ancla de la fila de un proyecto propio sincronizado desde GitHub.
export function idAnclaRepo(nombreRepo: string): string {
  return `repo-${nombreRepo.toLowerCase()}`;
}

// El orden del array es el orden en pantalla: primero lo que está en producción.
export const proyectos: ProyectoBase[] = [
  {
    id: 2,
    status: 'live',
    tech: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'Turborepo'],
    private: true,
  },
  {
    id: 3,
    status: 'live',
    tech: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'Tailwind CSS', 'Railway'],
    private: true,
  },
  {
    id: 1,
    status: 'development',
    tech: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'Tailwind CSS', 'Railway', 'Wasabi S3'],
    private: true,
  },
  {
    id: 9,
    status: 'live',
    tech: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'S3', 'JWT'],
    private: false,
    sitio: 'https://valentinobenites.com',
    imagen: '/images/proyectos/valentino-benites.webp',
  },
  {
    id: 12,
    status: 'live',
    tech: ['Astro', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'S3'],
    private: false,
    sitio: 'https://editorialhtb.com',
    imagen: '/images/proyectos/human-touch-books.webp',
  },
  {
    id: 10,
    status: 'live',
    tech: ['Astro', 'Tailwind CSS'],
    private: false,
    sitio: 'https://tienda-production-3860.up.railway.app',
    imagen: '/images/proyectos/tlacuache-store.webp',
  },
  {
    id: 11,
    status: 'live',
    tech: ['AlpineJS', 'Tailwind CSS', 'SEO'],
    private: false,
    sitio: 'https://mrsif.com.pe',
    imagen: '/images/proyectos/mr-sif.webp',
  },
];
