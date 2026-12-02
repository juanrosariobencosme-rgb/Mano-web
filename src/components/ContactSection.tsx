import React, { useState } from 'react';
import { CheckCircle2, LifeBuoy, Mail, Send, Share2 } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Por favor, ingresa tu nombre completo.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Indica el asunto de tu consulta.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Escribe un mensaje de al menos 10 caracteres.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        errors?: FormErrors;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError(
            data?.error || 'No se pudo enviar el mensaje en este momento. Intenta nuevamente.'
          );
        }
        return;
      }

      setSubmissionId(data.id ?? null);
      setSubmitted(true);
    } catch {
      setSubmitError('No se pudo conectar con el servidor. Verifica tu conexión e intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitError(null);
    setSubmissionId(null);
    setSubmitted(false);
  };

  return (
    <section id="contacto" className="bg-white py-20 sm:py-24 border-t border-[#1B4332]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2D6A4F]">Contacto</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]">
            ¿Tienes alguna pregunta? Estamos para ayudarte.
          </h2>
          <p className="mt-3 text-base text-[#343A40]/85">
            Si eres productor agrícola, comerciante local o comprador interesado en conocer más
            sobre De Mano en Mano, envíanos tu mensaje.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#1B4332]">Mensaje enviado</h3>
                <p className="text-sm sm:text-base text-[#343A40]/90 max-w-md mx-auto leading-relaxed">
                  Gracias por escribirnos, <span className="font-semibold">{form.name}</span>. Hemos
                  recibido tu consulta sobre <span className="font-semibold">{form.subject}</span>{' '}
                  y nuestro equipo la revisará pronto.
                </p>
                {submissionId && (
                  <p className="text-xs font-medium text-[#2D6A4F]">
                    Referencia: <span className="tabular-nums font-semibold">{submissionId}</span>
                  </p>
                )}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-xl border border-[#1B4332]/25 bg-white text-sm font-semibold text-[#1B4332] hover:bg-[#D8F3DC]/50 transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#1B4332] mb-1.5"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Ej. María Santana"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full min-h-[46px] rounded-xl bg-white px-4 py-2.5 text-base sm:text-sm text-[#343A40] placeholder:text-[#343A40]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4332] ${
                        errors.name ? 'border-[#E07A5F]' : 'border-[#1B4332]/18'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#C85A3E]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#1B4332] mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="nombre@ejemplo.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full min-h-[46px] rounded-xl bg-white px-4 py-2.5 text-base sm:text-sm text-[#343A40] placeholder:text-[#343A40]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4332] ${
                        errors.email ? 'border-[#E07A5F]' : 'border-[#1B4332]/18'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#C85A3E]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-[#1B4332] mb-1.5"
                  >
                    Asunto
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Consulta sobre registro de productores, lanzamiento, etc."
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full min-h-[46px] rounded-xl bg-white px-4 py-2.5 text-base sm:text-sm text-[#343A40] placeholder:text-[#343A40]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4332] ${
                      errors.subject ? 'border-[#E07A5F]' : 'border-[#1B4332]/18'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-[#C85A3E]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#1B4332] mb-1.5"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl bg-white px-4 py-3 text-base sm:text-sm text-[#343A40] placeholder:text-[#343A40]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4332] ${
                      errors.message ? 'border-[#E07A5F]' : 'border-[#1B4332]/18'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#C85A3E]">{errors.message}</p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#E07A5F] bg-[#E07A5F]/10 px-4 py-3 text-sm text-[#9C3D24]"
                  >
                    {submitError}
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isSubmitting ? 'Enviando...' : 'Enviar mensaje'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Honest Support & Communication Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1B4332]">Correo de contacto</h3>
                <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
                  Espacio reservado para la dirección de correo oficial de De Mano en Mano (disponible
                  próximamente junto al lanzamiento).
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/15 text-[#E07A5F] flex items-center justify-center shrink-0">
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1B4332]">Redes sociales</h3>
                <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
                  Los enlaces a los canales oficiales en redes sociales se habilitarán próximamente
                  para compartir novedades del campo dominicano.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#D8F3DC]/45 border border-[#2D6A4F]/20 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-white flex items-center justify-center shrink-0">
                <LifeBuoy className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1B4332]">Información de soporte</h3>
                <p className="mt-1 text-sm text-[#343A40]/90 leading-relaxed">
                  Atención orientada a compradores y productores agrícolas de República Dominicana.
                  Utiliza este formulario para consultas generales, acompañamiento en registro o
                  alianzas locales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
