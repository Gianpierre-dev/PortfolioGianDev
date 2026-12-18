import { afterEach, describe, expect, it, vi } from 'vitest';
import { getReposPortfolio, humanizarNombreRepo, TOPIC_PORTFOLIO } from './github';

function repoApi(cambios: Record<string, unknown> = {}) {
  return {
    name: 'Tonin-Web',
    description: 'Web app de frases motivacionales',
    html_url: 'https://github.com/Gianpierre-dev/Tonin-Web',
    homepage: 'https://tonin.app',
    topics: [TOPIC_PORTFOLIO, 'react', 'zustand'],
    language: 'TypeScript',
    stargazers_count: 3,
    forks_count: 1,
    pushed_at: '2026-12-01T10:00:00Z',
    private: false,
    fork: false,
    archived: false,
    ...cambios,
  };
}

function simularRespuesta(cuerpo: unknown, status = 200) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(new Response(JSON.stringify(cuerpo), { status })),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('getReposPortfolio', () => {
  it('devuelve solo los repos públicos con el topic portfolio, sin forks ni archivados', async () => {
    simularRespuesta([
      repoApi(),
      repoApi({ name: 'Feliz-Cumple', topics: [] }),
      repoApi({ name: 'Fork-Ajeno', fork: true }),
      repoApi({ name: 'Viejo', archived: true }),
      repoApi({ name: 'Privado', private: true }),
    ]);

    const repos = await getReposPortfolio();

    expect(repos.map((repo) => repo.nombre)).toEqual(['Tonin-Web']);
  });

  it('mapea los datos del repo y quita el topic portfolio de los temas', async () => {
    simularRespuesta([repoApi()]);

    const [repo] = await getReposPortfolio();

    expect(repo).toEqual({
      nombre: 'Tonin-Web',
      titulo: 'Tonin Web',
      descripcion: 'Web app de frases motivacionales',
      urlCodigo: 'https://github.com/Gianpierre-dev/Tonin-Web',
      urlSitio: 'https://tonin.app',
      temas: ['react', 'zustand'],
      lenguaje: 'TypeScript',
      estrellas: 3,
      forks: 1,
      ultimoPush: '2026-12-01T10:00:00Z',
    });
  });

  it('normaliza la descripción y el sitio vacíos a null', async () => {
    simularRespuesta([repoApi({ description: '  ', homepage: '' })]);

    const [repo] = await getReposPortfolio();

    expect(repo.descripcion).toBeNull();
    expect(repo.urlSitio).toBeNull();
  });

  it('ordena por el último push, del más reciente al más antiguo', async () => {
    simularRespuesta([
      repoApi({ name: 'Antiguo', pushed_at: '2025-01-01T00:00:00Z' }),
      repoApi({ name: 'Reciente', pushed_at: '2026-12-10T00:00:00Z' }),
    ]);

    const repos = await getReposPortfolio();

    expect(repos.map((repo) => repo.nombre)).toEqual(['Reciente', 'Antiguo']);
  });

  it('devuelve una lista vacía si GitHub responde con error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    simularRespuesta({ message: 'API rate limit exceeded' }, 403);

    expect(await getReposPortfolio()).toEqual([]);
  });

  it('devuelve una lista vacía si la petición falla', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('timeout')));

    expect(await getReposPortfolio()).toEqual([]);
  });
});

describe('humanizarNombreRepo', () => {
  it('cambia guiones y guiones bajos por espacios', () => {
    expect(humanizarNombreRepo('Sistema-de-automatizaciones-Sunat-')).toBe('Sistema de automatizaciones Sunat');
    expect(humanizarNombreRepo('TeachGenius_Frontend')).toBe('TeachGenius Frontend');
  });
});
