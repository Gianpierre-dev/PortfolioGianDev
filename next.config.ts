import type { NextConfig } from 'next';

// Política de contenido mínima y segura: bloquea el sitio dentro de iframes,
// la etiqueta <base>, los plugins (<object>/<embed>) y los formularios que
// apunten a otro dominio. No restringe script-src: Next inyecta scripts en
// línea y una política estricta requiere nonces por petición.
const POLITICA_CONTENIDO = [
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join('; ');

const nextConfig: NextConfig = {
  output: 'standalone',
  // No anunciar el framework en la cabecera X-Powered-By.
  poweredByHeader: false,
  // Las imágenes OG leen las fuentes con fs; el output standalone solo copia
  // los archivos que detecta en imports, así que se incluyen de forma explícita.
  outputFileTracingIncludes: {
    '/opengraph-image': ['./src/assets/fonts/**'],
    '/twitter-image': ['./src/assets/fonts/**'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: POLITICA_CONTENIDO,
          },
          {
            // Railway sirve solo HTTPS: el navegador recuerda usarlo por dos años.
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          {
            // El sitio no usa ninguna de estas APIs del navegador.
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
