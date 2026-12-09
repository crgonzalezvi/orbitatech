import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { OFFICIAL_EMAIL, SERVICE_OPTIONS } from '../data/content';
import { InkFillButton } from './ui/InkFillButton';
import { LiquidGlassCard } from './ui/LiquidGlassCard';

interface ContactProps {
  preselectedService?: string;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
  honey: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY ||
  'dec5dfb6-42ef-4c76-ad3f-f8ee018200c4';

export const Contact: React.FC<ContactProps> = ({ preselectedService }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: SERVICE_OPTIONS[0],
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const match = SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedService.toLowerCase().slice(0, 10))
    );
    if (match) {
      setForm((prev) => ({ ...prev, service: match }));
      setSubmitted(false);
      setSubmitError(null);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Ingresa tu nombre para saber cómo dirigirnos a ti.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Ingresa un correo electrónico válido.';
    }
    if (!form.service) {
      next.service = 'Selecciona el servicio de interés.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Cuéntanos brevemente tu idea (mínimo 10 caracteres).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Silent honeypot protection against automated bots
    if (form.honey.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append(
        'subject',
        `Nueva cotización ÓRBITA — ${form.service} (${form.name.trim()})`
      );
      formData.append('from_name', `ÓRBITA Web · ${form.name.trim()}`);
      formData.append('name', form.name.trim());
      formData.append('email', form.email.trim());
      formData.append('Servicio de interés', form.service);
      formData.append('message', form.message.trim());
      formData.append('botcheck', form.honey);

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      const isSuccess = response.ok && data?.success === true;

      if (!isSuccess) {
        throw new Error(
          data?.message ||
            'No fue posible enviar el mensaje en este momento.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      const message = isTimeout
        ? 'La conexión tardó demasiado. Intenta nuevamente o envíalo desde tu correo.'
        : err instanceof Error && err.message
        ? err.message
        : 'No pudimos conectar con el servicio de correo. Intenta de nuevo o escríbenos directamente.';
      setSubmitError(message);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = OFFICIAL_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const mailtoDraftHref = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
    `Cotización ÓRBITA — ${form.service}`
  )}&body=${encodeURIComponent(
    `Hola equipo de ÓRBITA,\n\nNombre: ${form.name}\nCorreo: ${form.email}\nServicio de interés: ${form.service}\n\nDetalles del proyecto:\n${form.message}`
  )}`;

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#030508] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.2)_0%,rgba(14,165,233,0.08)_44%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left CTA & Official Direct Email */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-sky-300/90 uppercase">
                06 // CONTACTO & COTIZACIÓN
              </span>
            </div>

            <h2 className="font-display text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Conversemos sobre tu próximo proyecto en{' '}
              <span className="bg-gradient-to-r from-white via-sky-300 to-[#2563EB] bg-clip-text text-transparent">
                órbita.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              Cuéntanos tu objetivo, necesidad o idea. Evaluamos tu caso con
              criterio estratégico y te respondemos con una ruta clara.
            </p>

            {/* Official Email Liquid Glass Card */}
            <LiquidGlassCard className="mt-8 rounded-[28px] p-6" interactive={false}>
              <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-sky-300 uppercase">
                <Mail className="h-4 w-4" strokeWidth={1.25} />
                <span>Correo oficial</span>
              </div>

              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="mt-3 block break-all font-display text-lg font-semibold text-white transition-colors hover:text-sky-300 sm:text-xl"
              >
                {OFFICIAL_EMAIL}
              </a>

              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Haz clic para escribir directamente o copia la dirección con un toque.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <InkFillButton
                  onClick={handleCopyEmail}
                  variant="glass"
                  magnetic={false}
                  className="px-4 py-2.5 text-xs font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.75} />
                      <span>Correo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.25} />
                      <span>Copiar correo</span>
                    </>
                  )}
                </InkFillButton>

                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-sky-300 transition-colors hover:text-white"
                >
                  <span>Abrir cliente de correo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                </a>
              </div>
            </LiquidGlassCard>

            <div className="mt-6 flex items-center gap-3 px-1 text-xs text-zinc-500">
              <Sparkles className="h-4 w-4 shrink-0 text-sky-400" strokeWidth={1.25} />
              <span>Atención directa para empresas, marcas y emprendedores.</span>
            </div>
          </div>

          {/* Right Magnetic Ink-Fill Form Surface */}
          <div className="lg:col-span-7">
            <LiquidGlassCard className="rounded-[32px] p-6 sm:p-9" interactive={false}>
              {submitted ? (
                <div className="flex min-h-[430px] flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-400/15 shadow-[0_0_44px_rgba(52,211,153,0.28)]">
                    <CheckCircle2 className="h-8 w-8 text-emerald-300" strokeWidth={1.25} />
                  </div>
                  <span className="font-mono-tech mt-6 text-[11px] tracking-[0.22em] text-emerald-300 uppercase">
                    MENSAJE ENVIADO
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    ¡Recibimos tu solicitud en ÓRBITA!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                    Gracias, <span className="font-medium text-white">{form.name}</span>.
                    Tu mensaje sobre <span className="text-sky-300">{form.service}</span> ya
                    fue enviado a nuestro equipo. Te responderemos muy pronto a{' '}
                    <span className="text-zinc-200">{form.email}</span>.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <InkFillButton
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError(null);
                        setForm({
                          name: '',
                          email: '',
                          service: SERVICE_OPTIONS[0],
                          message: '',
                          honey: '',
                        });
                      }}
                      variant="orbital"
                      magnetic
                      className="px-6 py-3 text-sm font-semibold"
                    >
                      <span>Enviar otra consulta</span>
                    </InkFillButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Hidden anti-spam honeypot field (Web3Forms botcheck) */}
                  <input
                    type="text"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honey}
                    onChange={(e) => setForm({ ...form, honey: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-sky-400 uppercase">
                      BRIEF INICIAL
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                      Solicitar cotización
                    </h3>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex flex-col gap-3 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-xs text-rose-100 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                          strokeWidth={1.5}
                        />
                        <span>{submitError}</span>
                      </div>
                      <a
                        href={mailtoDraftHref}
                        className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-medium text-white transition-colors hover:bg-white/20"
                      >
                        Enviar desde mi correo ↗
                      </a>
                    </div>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Nombre */}
                    <div className="relative">
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-400 uppercase"
                      >
                        Nombre
                      </label>
                      <div className="relative overflow-hidden rounded-2xl">
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Tu nombre o empresa"
                          className={`w-full rounded-2xl border bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:bg-white/[0.07] ${
                            errors.name ? 'border-rose-400/60' : 'border-white/12'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white transition-transform duration-400 ${
                            focusedField === 'name' ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                      )}
                    </div>

                    {/* Correo */}
                    <div className="relative">
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-400 uppercase"
                      >
                        Correo
                      </label>
                      <div className="relative overflow-hidden rounded-2xl">
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="tu@correo.com"
                          className={`w-full rounded-2xl border bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:bg-white/[0.07] ${
                            errors.email ? 'border-rose-400/60' : 'border-white/12'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white transition-transform duration-400 ${
                            focusedField === 'email' ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Servicio de interés */}
                  <div className="relative">
                    <label
                      htmlFor="contact-service"
                      className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-400 uppercase"
                    >
                      Servicio de interés
                    </label>
                    <div className="relative overflow-hidden rounded-2xl">
                      <select
                        id="contact-service"
                        name="service"
                        value={form.service}
                        onFocus={() => setFocusedField('service')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setForm({ ...form, service: e.target.value });
                          if (errors.service) setErrors({ ...errors, service: undefined });
                        }}
                        className="w-full appearance-none rounded-2xl border border-white/12 bg-[#080D16] px-4 py-3.5 text-sm text-white outline-none transition-colors focus:bg-[#0B1220]"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#060A11] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white transition-transform duration-400 ${
                          focusedField === 'service' ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Mensaje */}
                  <div className="relative">
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] text-zinc-400 uppercase"
                    >
                      Mensaje
                    </label>
                    <div className="relative overflow-hidden rounded-2xl">
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Cuéntanos sobre tu idea, metas o procesos que quieres transformar..."
                        className={`w-full resize-none rounded-2xl border bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:bg-white/[0.07] ${
                          errors.message ? 'border-rose-400/60' : 'border-white/12'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white transition-transform duration-400 ${
                          focusedField === 'message' ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <InkFillButton
                      type="submit"
                      disabled={isSubmitting}
                      variant="orbital"
                      magnetic
                      className="w-full py-4 text-sm font-semibold sm:text-[15px]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                          <span>Enviando solicitud...</span>
                        </>
                      ) : (
                        <>
                          <span>Solicitar cotización</span>
                          <Send className="h-4 w-4" strokeWidth={1.25} />
                        </>
                      )}
                    </InkFillButton>
                  </div>
                </form>
              )}
            </LiquidGlassCard>
          </div>
        </div>
      </div>

      {/* Compact Fixed Floating Liquid Glass Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`liquid-glass-nav fixed bottom-6 right-6 z-50 inline-flex w-fit max-w-[calc(100vw-3rem)] items-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-white transition-all duration-300 ${
          copied
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0'
        }`}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
          <Check className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        <span>Correo copiado al portapapeles</span>
      </div>
    </section>
  );
};
