import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { SITE_URL } from '@/lib/site';
import { ASUNTO_POR_DEFECTO, MAXIMOS_CONTACTO } from '@/lib/contacto-limites';

// Los límites de envío viven en memoria del módulo: cada prueba importa una
// copia nueva de la ruta para empezar con los contadores en cero.
async function cargarRuta() {
  vi.resetModules();
  return import('./route');
}

const DATOS_VALIDOS = {
  name: 'Ana Pérez',
  email: 'ana@empresa.com',
  subject: 'Sistema de planillas',
  message: 'Necesito un sistema para mi estudio contable.',
};

interface OpcionesPeticion {
  cuerpo?: unknown;
  ip?: string;
  origen?: string | null;
  tipo?: string;
}

function peticion({ cuerpo = DATOS_VALIDOS, ip = '200.48.1.10', origen = SITE_URL, tipo = 'application/json' }: OpcionesPeticion = {}) {
  const headers: Record<string, string> = { 'content-type': tipo, 'x-real-ip': ip };
  if (origen) headers.origin = origen;
  return new NextRequest(`${SITE_URL}/api/contacto`, {
    method: 'POST',
    headers,
    body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
  });
}

async function leer(respuesta: Response) {
  return { estado: respuesta.status, cuerpo: await respuesta.json() };
}

const fetchSimulado = vi.fn();

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 're_prueba');
  fetchSimulado.mockReset();
  fetchSimulado.mockResolvedValue(new Response('{"id":"1"}', { status: 200 }));
  vi.stubGlobal('fetch', fetchSimulado);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('POST /api/contacto', () => {
  it('envía el correo con los datos validados y responde 200', async () => {
    const { POST } = await cargarRuta();

    const { estado, cuerpo } = await leer(await POST(peticion()));

    expect(estado).toBe(200);
    expect(cuerpo).toEqual({ ok: true, codigo: 'enviado' });
    expect(fetchSimulado).toHaveBeenCalledTimes(1);
    const envio = JSON.parse(fetchSimulado.mock.calls[0][1].body);
    expect(envio.reply_to).toBe(DATOS_VALIDOS.email);
    expect(envio.subject).toBe(`Portfolio: ${DATOS_VALIDOS.subject}`);
  });

  it('responde 503 sin RESEND_API_KEY y no llama a Resend', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    const { POST } = await cargarRuta();

    const { estado, cuerpo } = await leer(await POST(peticion()));

    expect(estado).toBe(503);
    expect(cuerpo.codigo).toBe('no-configurado');
    expect(fetchSimulado).not.toHaveBeenCalled();
  });

  it('rechaza con 415 un cuerpo que no es JSON', async () => {
    const { POST } = await cargarRuta();

    const { estado } = await leer(await POST(peticion({ tipo: 'application/x-www-form-urlencoded', cuerpo: 'name=Ana' })));

    expect(estado).toBe(415);
    expect(fetchSimulado).not.toHaveBeenCalled();
  });

  it('rechaza con 403 un envío desde otro dominio', async () => {
    const { POST } = await cargarRuta();

    const { estado } = await leer(await POST(peticion({ origen: 'https://otro-sitio.com' })));

    expect(estado).toBe(403);
    expect(fetchSimulado).not.toHaveBeenCalled();
  });

  it('rechaza con 413 un cuerpo más grande que el máximo', async () => {
    const { POST } = await cargarRuta();
    const enorme = { ...DATOS_VALIDOS, message: 'a'.repeat(40 * 1024) };

    const { estado } = await leer(await POST(peticion({ cuerpo: enorme })));

    expect(estado).toBe(413);
  });

  it('rechaza con 400 un JSON mal formado y un JSON que no es objeto', async () => {
    const { POST } = await cargarRuta();

    expect((await POST(peticion({ cuerpo: '{"name":' }))).status).toBe(400);
    expect((await POST(peticion({ cuerpo: [DATOS_VALIDOS] }))).status).toBe(400);
  });

  it.each([
    ['nombre demasiado corto', { name: 'A' }],
    ['email sin dominio', { email: 'ana@empresa' }],
    ['mensaje demasiado corto', { message: 'Hola' }],
    ['mensaje demasiado largo', { message: 'a'.repeat(MAXIMOS_CONTACTO.mensaje + 1) }],
    ['asunto de dos caracteres', { subject: 'ab' }],
  ])('rechaza con 400: %s', async (_caso, cambio) => {
    const { POST } = await cargarRuta();

    const { estado } = await leer(await POST(peticion({ cuerpo: { ...DATOS_VALIDOS, ...cambio } })));

    expect(estado).toBe(400);
    expect(fetchSimulado).not.toHaveBeenCalled();
  });

  it('usa el asunto por defecto cuando llega vacío', async () => {
    const { POST } = await cargarRuta();

    await POST(peticion({ cuerpo: { ...DATOS_VALIDOS, subject: '   ' } }));

    const envio = JSON.parse(fetchSimulado.mock.calls[0][1].body);
    expect(envio.subject).toBe(`Portfolio: ${ASUNTO_POR_DEFECTO}`);
  });

  it('quita los saltos de línea del asunto, que va a una cabecera del correo', async () => {
    const { POST } = await cargarRuta();

    await POST(peticion({ cuerpo: { ...DATOS_VALIDOS, subject: 'Hola\r\nBcc: x@y.com' } }));

    const envio = JSON.parse(fetchSimulado.mock.calls[0][1].body);
    expect(envio.subject).not.toMatch(/[\r\n]/);
  });

  it('escapa el HTML del mensaje', async () => {
    const { POST } = await cargarRuta();

    await POST(peticion({ cuerpo: { ...DATOS_VALIDOS, message: '<script>alert(1)</script> hola' } }));

    const envio = JSON.parse(fetchSimulado.mock.calls[0][1].body);
    expect(envio.html).not.toContain('<script>');
    expect(envio.html).toContain('&lt;script&gt;');
  });

  it('responde éxito al bot que llena el campo trampa, sin enviar nada', async () => {
    const { POST } = await cargarRuta();

    const { estado, cuerpo } = await leer(await POST(peticion({ cuerpo: { ...DATOS_VALIDOS, sitioWeb: 'spam.com' } })));

    expect(estado).toBe(200);
    expect(cuerpo.codigo).toBe('enviado');
    expect(fetchSimulado).not.toHaveBeenCalled();
  });

  it('limita a 3 envíos por IP y responde 429 con Retry-After', async () => {
    const { POST } = await cargarRuta();

    for (let i = 0; i < 3; i++) expect((await POST(peticion())).status).toBe(200);
    const bloqueada = await POST(peticion());

    expect(bloqueada.status).toBe(429);
    expect(bloqueada.headers.get('Retry-After')).toBe('600');
    expect((await POST(peticion({ ip: '200.48.1.11' }))).status).toBe(200);
  });

  it('agrupa las IPv6 del mismo /64 en un solo límite', async () => {
    const { POST } = await cargarRuta();

    for (let i = 1; i <= 3; i++) {
      expect((await POST(peticion({ ip: `2800:200:e840:1::${i}` }))).status).toBe(200);
    }

    expect((await POST(peticion({ ip: '2800:200:e840:1:ffff::9' }))).status).toBe(429);
  });

  it('devuelve el cupo cuando Resend falla', async () => {
    fetchSimulado.mockResolvedValue(new Response('error', { status: 500 }));
    const { POST } = await cargarRuta();
    vi.spyOn(console, 'error').mockImplementation(() => {});

    for (let i = 0; i < 3; i++) expect((await POST(peticion())).status).toBe(502);

    fetchSimulado.mockResolvedValue(new Response('{"id":"1"}', { status: 200 }));
    expect((await POST(peticion())).status).toBe(200);
  });
});
