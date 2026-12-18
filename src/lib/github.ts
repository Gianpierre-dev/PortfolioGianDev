const GITHUB_API_URL = 'https://api.github.com';
const USERNAME = 'Gianpierre-dev';
const TIMEOUT_GITHUB_MS = 5_000;
// Una hora: un cambio en GitHub se ve en el sitio como máximo una hora después,
// sin redesplegar.
const REVALIDAR_SEGUNDOS = 3600;

// Solo los repositorios con este topic aparecen en el portfolio. Es una lista
// de inclusión: el perfil tiene repos de práctica, personales y de clientes que
// no deben publicarse, así que nada aparece sin marcarlo a propósito.
export const TOPIC_PORTFOLIO = 'portfolio';

interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  // Último push de código. updated_at también cambia con stars o ediciones de
  // la descripción, así que no refleja actividad real.
  pushed_at: string;
  private: boolean;
  fork: boolean;
  archived: boolean;
}

// Repositorio publicado en la sección de proyectos propios.
export interface RepoPortfolio {
  nombre: string;
  titulo: string;
  descripcion: string | null;
  urlCodigo: string;
  urlSitio: string | null;
  temas: string[];
  lenguaje: string | null;
  estrellas: number;
  forks: number;
  ultimoPush: string;
}

// Sin token, la API permite 60 req/h por IP (compartida en Railway). Con
// GITHUB_TOKEN (opcional, sin permisos: solo lee datos públicos) sube a 5000.
function construirHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: 'application/vnd.github+json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// "TeachGenius_Frontend" → "TeachGenius Frontend". El diccionario puede
// reemplazar este título por uno traducido.
export function humanizarNombreRepo(nombre: string): string {
  return nombre.replace(/[-_]+/g, ' ').trim();
}

function textoONull(valor: string | null): string | null {
  const limpio = valor?.trim();
  return limpio ? limpio : null;
}

function aRepoPortfolio(repo: GitHubApiRepo): RepoPortfolio {
  return {
    nombre: repo.name,
    titulo: humanizarNombreRepo(repo.name),
    descripcion: textoONull(repo.description),
    urlCodigo: repo.html_url,
    urlSitio: textoONull(repo.homepage),
    temas: (repo.topics ?? []).filter((tema) => tema !== TOPIC_PORTFOLIO),
    lenguaje: repo.language,
    estrellas: repo.stargazers_count,
    forks: repo.forks_count,
    ultimoPush: repo.pushed_at,
  };
}

function esPublicable(repo: GitHubApiRepo): boolean {
  return !repo.private && !repo.fork && !repo.archived && (repo.topics ?? []).includes(TOPIC_PORTFOLIO);
}

// Repositorios marcados con el topic "portfolio", del push más reciente al más
// antiguo. Se ejecuta en el servidor: una sola llamada a la API, cacheada una
// hora, en lugar de una llamada por visitante. Si GitHub falla, la página se
// genera sin la sección en lugar de romperse.
export async function getReposPortfolio(): Promise<RepoPortfolio[]> {
  try {
    const response = await fetch(`${GITHUB_API_URL}/users/${USERNAME}/repos?type=owner&per_page=100`, {
      headers: construirHeaders(),
      signal: AbortSignal.timeout(TIMEOUT_GITHUB_MS),
      next: { revalidate: REVALIDAR_SEGUNDOS },
    });

    if (!response.ok) {
      throw new Error(`GitHub respondió ${response.status}`);
    }

    const repos: GitHubApiRepo[] = await response.json();
    return repos
      .filter(esPublicable)
      .map(aRepoPortfolio)
      .sort((a, b) => Date.parse(b.ultimoPush) - Date.parse(a.ultimoPush));
  } catch (error) {
    console.error('Error al obtener los repositorios de GitHub:', error);
    return [];
  }
}
