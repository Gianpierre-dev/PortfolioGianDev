import { describe, expect, it } from 'vitest';
import { esClicDeNavegacionPropia, isValidEmail, rutaCV } from './utils';

const CLIC_NORMAL = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };

describe('esClicDeNavegacionPropia', () => {
  it('resuelve el clic izquierdo sin modificadores con scroll propio', () => {
    expect(esClicDeNavegacionPropia(CLIC_NORMAL)).toBe(true);
  });

  it.each([
    ['Ctrl (otra pestaña)', { ctrlKey: true }],
    ['Cmd (otra pestaña en macOS)', { metaKey: true }],
    ['Shift (otra ventana)', { shiftKey: true }],
    ['Alt (descargar)', { altKey: true }],
    ['botón central', { button: 1 }],
  ])('deja actuar al navegador con %s', (_caso, cambio) => {
    expect(esClicDeNavegacionPropia({ ...CLIC_NORMAL, ...cambio })).toBe(false);
  });
});

describe('isValidEmail', () => {
  it('acepta un email con dominio y rechaza uno incompleto', () => {
    expect(isValidEmail('ana@empresa.com')).toBe(true);
    expect(isValidEmail('ana@empresa')).toBe(false);
    expect(isValidEmail('ana empresa.com')).toBe(false);
  });
});

describe('rutaCV', () => {
  it('devuelve el PDF del idioma activo', () => {
    expect(rutaCV('es')).toBe('/documents/CV_Gianpierre_Terrazas_ES.pdf');
    expect(rutaCV('en')).toBe('/documents/CV_Gianpierre_Terrazas_EN.pdf');
  });
});
