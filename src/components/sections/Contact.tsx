'use client';

import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import type { FieldError } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { personalInfo } from '@/data/personal';
import { isValidEmail } from '@/lib/utils';
import { enviarFormularioContacto, urlWhatsapp } from '@/lib/email';
import { MAXIMOS_CONTACTO, MINIMOS_CONTACTO } from '@/lib/contacto-limites';
import IconoWhatsapp from '@/components/ui/IconoWhatsapp';
import { ContactForm } from '@/types';
import { useIdioma } from '@/i18n/LanguageProvider';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  User,
  MessageSquare,
  Copy,
  Tag
} from 'lucide-react';

const CLASES_INPUT =
  'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 transition-colors';

function clasesCampo(error: FieldError | undefined): string {
  return `${CLASES_INPUT} ${error ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'}`;
}

// Mensaje de error vinculado a su campo mediante aria-describedby. Sin role="alert":
// al enviar, react-hook-form lleva el foco al primer campo con error y el lector
// de pantalla lee ese mensaje, en vez de anunciar todos los errores a la vez.
function ErrorCampo({ id, error }: { id: string; error: FieldError | undefined }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
      <AlertCircle className="w-4 h-4 mr-1 shrink-0" aria-hidden="true" />
      {error.message}
    </p>
  );
}

// Tono del ícono: verde solo para WhatsApp (regla del DESIGN.md), azul para
// otras acciones y gris para datos informativos.
type TonoTarjeta = 'whatsapp' | 'accion' | 'neutro';

const CLASES_ICONO: Record<TonoTarjeta, string> = {
  whatsapp: 'bg-green-700 text-white',
  accion: 'bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400',
  neutro: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300',
};

interface TarjetaContactoProps {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  description: string;
  tono: TonoTarjeta;
  badge?: { icon: ComponentType<{ className?: string }>; texto: string };
}

// Contenido común de las tarjetas; el contenedor (button, a o div) lo decide quien la usa.
// Solo usa <span>: dentro de un <button> únicamente se admite contenido de frase.
function ContenidoTarjeta({ icon: Icon, label, value, description, tono, badge }: TarjetaContactoProps) {
  return (
    <span className="flex items-center space-x-4 text-left">
      <span
        className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center ${CLASES_ICONO[tono]}`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <span className="block flex-1 min-w-0">
        <span className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          {label}
          {badge && (
            <span className="ml-2 text-xs bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full flex items-center">
              <badge.icon className="w-3 h-3 mr-1" aria-hidden="true" />
              {badge.texto}
            </span>
          )}
        </span>
        <span className="block text-gray-800 dark:text-gray-200 font-medium break-words">
          {value}
        </span>
        <span className="block text-sm text-gray-500 dark:text-gray-400">
          {description}
        </span>
      </span>
    </span>
  );
}

const CLASES_TARJETA =
  'flex items-center w-full h-full bg-gray-50 dark:bg-gray-800 rounded-lg p-5 border border-gray-200 dark:border-gray-700 transition-all duration-200';
const CLASES_TARJETA_INTERACTIVA =
  'hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-gray-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';
// La tarjeta de WhatsApp es el canal principal: fondo y borde verdes.
const CLASES_TARJETA_WHATSAPP =
  'flex items-center w-full h-full rounded-lg p-5 border-2 border-green-700 dark:border-green-600 bg-green-50 dark:bg-green-950/40 transition-all duration-200 hover:bg-green-100 dark:hover:bg-green-900/40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500';

export default function Contact() {
  const { t } = useIdioma();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [copyNotification, setCopyNotification] = useState('');
  // Campo trampa contra bots: fuera de react-hook-form para no validarlo.
  const sitioWebRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>();

  // En pantallas táctiles copiar al portapapeles no sirve de mucho: se abre el
  // cliente de correo. Se detecta tras el montaje para no desincronizar el HTML.
  const [esTactil, setEsTactil] = useState(false);
  useEffect(() => {
    setEsTactil(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  // Copia el email al portapapeles; si el navegador no lo permite, abre el cliente de correo.
  const handleEmailClick = async () => {
    if (esTactil) {
      window.location.href = `mailto:${personalInfo.email}`;
      return;
    }
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyNotification(t.contact.mensajes.copiado);
      setTimeout(() => setCopyNotification(''), 3000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const resultado = await enviarFormularioContacto(data, sitioWebRef.current?.value ?? '');
    setIsSubmitting(false);

    if (resultado === 'enviado') {
      setSubmitStatus('success');
      setSubmitMessage(t.contact.mensajes.exito);
      reset();
      return;
    }

    setSubmitStatus('error');
    setSubmitMessage(resultado === 'limite' ? t.contact.mensajes.limite : t.contact.mensajes.error);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t.contact.titulo}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            {t.contact.subtitulo}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            // En desktop el título arranca a la altura del título del formulario (mismo padding superior).
            className="flex flex-col gap-8 lg:pt-8"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t.contact.infoTitulo}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t.contact.infoTexto}
              </p>
              {/* Compromisos confirmados: tranquilizan justo antes de escribir */}
              <ul className="mt-5 space-y-2">
                {t.contact.garantias.map((garantia) => (
                  <li key={garantia} className="flex items-start gap-2.5 text-gray-700 dark:text-gray-200">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {garantia}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Canales de contacto: las dos acciones reales */}
            <ul className="space-y-4">
              {/* WhatsApp primero y en verde: es el canal principal */}
              <motion.li variants={itemVariants}>
                <a
                  href={urlWhatsapp(t.whatsapp.mensajeGeneral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  // El nombre accesible empieza por la etiqueta visible (WCAG 2.5.3).
                  aria-label={`${t.contact.labels.telefono}: ${personalInfo.phone} (${t.a11y.nuevaPestana})`}
                  className={CLASES_TARJETA_WHATSAPP}
                >
                  <ContenidoTarjeta
                    icon={IconoWhatsapp}
                    tono="whatsapp"
                    label={t.contact.labels.telefono}
                    value={personalInfo.phone}
                    description={esTactil ? t.contact.descripciones.telefonoTactil : t.contact.descripciones.telefono}
                  />
                </a>
              </motion.li>
              <motion.li variants={itemVariants}>
                <button
                  type="button"
                  onClick={handleEmailClick}
                  className={`${CLASES_TARJETA} ${CLASES_TARJETA_INTERACTIVA}`}
                >
                  <ContenidoTarjeta
                    icon={Mail}
                    tono="accion"
                    label={t.contact.labels.email}
                    value={personalInfo.email}
                    description={esTactil ? t.contact.descripciones.emailTactil : t.contact.descripciones.email}
                    badge={esTactil ? undefined : { icon: Copy, texto: t.contact.badgeCopiar }}
                  />
                </button>
              </motion.li>
            </ul>

            {/* Datos informativos: no son acciones, así que van como lista simple */}
            <motion.dl variants={itemVariants} className="space-y-3 text-sm">
              {[
                { Icono: Clock, label: t.contact.labels.horario, valor: t.contact.valores.horario, detalle: t.contact.descripciones.horario },
                { Icono: MapPin, label: t.contact.labels.ubicacion, valor: t.contact.valores.ubicacion, detalle: t.contact.descripciones.ubicacion },
              ].map(({ Icono, label, valor, detalle }) => (
                <div key={label} className="flex items-start gap-3">
                  <dt className="flex w-28 shrink-0 items-center gap-2 text-gray-500 dark:text-gray-400">
                    <Icono className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="text-gray-800 dark:text-gray-200">
                    <span className="font-medium">{valor}</span>
                    <span className="text-gray-500 dark:text-gray-400"> · {detalle}</span>
                  </dd>
                </div>
              ))}
            </motion.dl>

            {/* Copy Notification */}
            <div aria-live="polite">
              {copyNotification && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="bg-blue-50 dark:bg-blue-500/15 text-blue-800 dark:text-blue-200 p-4 rounded-lg flex items-center border border-blue-200 dark:border-blue-500/30"
                >
                  <CheckCircle className="w-5 h-5 mr-2" aria-hidden="true" />
                  {copyNotification}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            // En desktop la tarjeta toma el alto de la columna vecina y el campo
            // Mensaje crece para ocuparlo, sin dejar espacio vacío al pie.
            // Mismo peso que los canales de la izquierda: borde fino, sin sombra.
            className="flex flex-col bg-white dark:bg-gray-800 rounded-lg p-6 sm:p-8 border border-gray-200 dark:border-gray-700"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t.contact.formTitulo}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                {t.contact.formAviso}
              </p>
            </motion.div>

            {/* El envío necesita JavaScript (se hace por fetch a /api/contacto). Sin
                él, el formulario no envía nada; method="post" solo evita que un envío
                nativo deje los datos del visitante en la URL y el historial. Sin
                JavaScript, la alternativa es WhatsApp o el correo de la columna izquierda. */}
            <form method="post" onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col gap-6" noValidate>
              {/* Name */}
              <motion.div variants={itemVariants}>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <User className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  {t.contact.form.nombre} *
                </label>
                <input
                  type="text"
                  id="name"
                  autoComplete="name"
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  maxLength={MAXIMOS_CONTACTO.nombre}
                  {...register('name', {
                    required: t.contact.validaciones.nombreRequerido,
                    // Se mide sin espacios al borde, igual que en el servidor.
                    validate: (valor) =>
                      valor.trim().length >= MINIMOS_CONTACTO.nombre || t.contact.validaciones.nombreMin
                  })}
                  className={clasesCampo(errors.name)}
                  placeholder={t.contact.form.nombrePlaceholder}
                />
                <ErrorCampo id="name-error" error={errors.name} />
              </motion.div>

              {/* Email */}
              <motion.div variants={itemVariants}>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  {t.contact.form.email} *
                </label>
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  aria-required="true"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  maxLength={MAXIMOS_CONTACTO.email}
                  {...register('email', {
                    required: t.contact.validaciones.emailRequerido,
                    validate: (value) => isValidEmail(value.trim()) || t.contact.validaciones.emailInvalido
                  })}
                  className={clasesCampo(errors.email)}
                  placeholder={t.contact.form.emailPlaceholder}
                />
                <ErrorCampo id="email-error" error={errors.email} />
              </motion.div>

              {/* Subject */}
              <motion.div variants={itemVariants}>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Tag className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  {t.contact.form.asunto}{' '}
                  <span className="font-normal text-gray-500 dark:text-gray-400">({t.contact.form.opcional})</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  maxLength={MAXIMOS_CONTACTO.asunto}
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  {...register('subject', {
                    // Opcional: vacío se acepta; si se escribe, respeta el mínimo.
                    validate: (valor) => {
                      const limpio = valor.trim();
                      return limpio.length === 0 || limpio.length >= MINIMOS_CONTACTO.asunto || t.contact.validaciones.asuntoMin;
                    }
                  })}
                  className={clasesCampo(errors.subject)}
                  placeholder={t.contact.form.asuntoPlaceholder}
                />
                <ErrorCampo id="subject-error" error={errors.subject} />
              </motion.div>

              {/* Message */}
              <motion.div variants={itemVariants} className="flex flex-1 flex-col">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  {t.contact.form.mensaje} *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  aria-required="true"
                  aria-invalid={errors.message ? 'true' : 'false'}
                  // La pista del mínimo se ve antes de escribir, no recién al fallar.
                  aria-describedby={errors.message ? 'message-ayuda message-error' : 'message-ayuda'}
                  maxLength={MAXIMOS_CONTACTO.mensaje}
                  {...register('message', {
                    required: t.contact.validaciones.mensajeRequerido,
                    validate: (valor) =>
                      valor.trim().length >= MINIMOS_CONTACTO.mensaje || t.contact.validaciones.mensajeMin
                  })}
                  className={`${clasesCampo(errors.message)} min-h-32 flex-1 resize-none`}
                  placeholder={t.contact.form.mensajePlaceholder}
                />
                <p id="message-ayuda" className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  {t.contact.form.mensajeAyuda}
                </p>
                <ErrorCampo id="message-error" error={errors.message} />
              </motion.div>

              {/* Campo trampa: oculto para personas y lectores de pantalla; los bots lo completan */}
              <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
                <label htmlFor="sitio-web">{t.contact.form.trampa}</label>
                <input ref={sitioWebRef} type="text" id="sitio-web" name="sitio-web" tabIndex={-1} autoComplete="off" />
              </div>

              {/* Submit Button */}
              <motion.div variants={itemVariants}>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  // WhatsApp es el canal principal: el envío por correo no ocupa todo el ancho en pantallas medianas.
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" aria-hidden="true"></div>
                      {t.contact.form.enviando}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" aria-hidden="true" />
                      {t.contact.form.enviar}
                    </>
                  )}
                </Button>
              </motion.div>

              {/* Status Message */}
              <div aria-live="polite">
                {submitStatus !== 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg flex items-center ${
                      submitStatus === 'success'
                        ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-800 dark:text-blue-200'
                        : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle className="w-5 h-5 mr-2 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-5 h-5 mr-2 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {submitMessage}
                      {/* Si el correo falla, el contacto no se pierde: WhatsApp a un clic */}
                      {submitStatus === 'error' && (
                        <>
                          {' '}
                          <a
                            href={urlWhatsapp(t.whatsapp.mensajeGeneral)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline underline-offset-2"
                          >
                            {t.whatsapp.cta}
                          </a>
                        </>
                      )}
                    </span>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
