import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ScrollToSectionFunction, EmailValidationFunction } from '@/types';
import type { Idioma } from '@/i18n/types';

/**
 * Combina clases CSS usando clsx y tailwind-merge para resolver conflictos
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Valida si un email tiene un formato correcto
 */
export const isValidEmail: EmailValidationFunction = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Realiza scroll suave hacia una sección específica
 */
export const scrollToSection: ScrollToSectionFunction = (sectionId: string): void => {
  const element = document.getElementById(sectionId);
  if (!element) return;

  // Si el destino vive dentro de un bloque plegado (proyectos propios), se abre primero.
  const plegable = element.closest('details');
  if (plegable) plegable.open = true;

  // El salto queda en el historial: el botón o gesto "volver" regresa al punto
  // anterior de la página en vez de sacar al visitante del sitio, y la sección
  // queda con una URL que se puede compartir. La portada usa la URL limpia.
  const { pathname, search, hash } = window.location;
  const destino = `${pathname}${search}${sectionId === 'hero' ? '' : `#${sectionId}`}`;
  if (`${pathname}${search}${hash}` !== destino) {
    window.history.pushState(null, '', destino);
  }

  // Con "reducir movimiento" activo el salto es inmediato.
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({ behavior: reducirMovimiento ? 'auto' : 'smooth' });
};

/**
 * Indica si un clic en un enlace interno debe resolverse con scroll propio.
 * Con Ctrl, Cmd, Shift, Alt o un botón distinto del izquierdo se deja actuar
 * al navegador (abrir en otra pestaña o ventana).
 */
export function esClicDeNavegacionPropia(evento: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): boolean {
  return evento.button === 0 && !evento.metaKey && !evento.ctrlKey && !evento.shiftKey && !evento.altKey;
}

const CV_POR_IDIOMA: Record<Idioma, string> = {
  es: '/documents/CV_Gianpierre_Terrazas_ES.pdf',
  en: '/documents/CV_Gianpierre_Terrazas_EN.pdf',
};

/**
 * Ruta del CV en el idioma activo del sitio
 */
export function rutaCV(idioma: Idioma): string {
  return CV_POR_IDIOMA[idioma];
}
