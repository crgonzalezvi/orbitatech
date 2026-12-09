import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  Globe,
  Nfc,
  Workflow,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/content';
import { gsap } from '../lib/gsap';
import { InkFillButton } from './ui/InkFillButton';
import { LiquidGlassCard } from './ui/LiquidGlassCard';

interface ServicesBentoProps {
  onSelectService?: (serviceTitle: string) => void;
}

const getServiceIcon = (id: string) => {
  const props = {
    className:
      'relative z-10 h-5 w-5 text-sky-300 transition-colors duration-300 group-hover:text-[#030508]',
    strokeWidth: 1.25,
  };
  switch (id) {
    case 'desarrollo-web':
      return <Globe {...props} />;
    case 'soluciones-tecnologicas':
      return <Cpu {...props} />;
    case 'automatizacion':
      return <Workflow {...props} />;
    case 'inteligencia-artificial':
      return <BrainCircuit {...props} />;
    case 'tecnologia-nfc':
      return <Nfc {...props} />;
    default:
      return <Globe {...props} />;
  }
};

const ServiceMicroVisual: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'desarrollo-web':
      return (
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04070E]/90 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-sky-400/80" />
            </div>
            <span className="font-mono-tech rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[9px] text-sky-300">
              LCP 0.4s · 60FPS
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-7 rounded-xl border border-white/[0.07] bg-gradient-to-br from-sky-500/15 via-blue-600/10 to-transparent p-3">
              <div className="h-1.5 w-14 rounded-full bg-sky-300/70" />
              <div className="mt-2.5 h-2.5 w-4/5 rounded-full bg-white/85" />
              <div className="mt-1.5 h-2 w-3/5 rounded-full bg-white/25" />
              <div className="mt-4 flex gap-2">
                <span className="h-5 w-16 rounded-full bg-sky-400/85 transition-all duration-500 group-hover:w-20" />
                <span className="h-5 w-10 rounded-full border border-white/15 bg-white/5" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5">
              <span className="font-mono-tech text-[9px] text-zinc-400">
                CONVERSIÓN
              </span>
              <div className="flex items-end gap-1 pt-2">
                {[38, 56, 48, 76, 68, 96].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${Math.round(h * 0.44)}px` }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-blue-600/60 to-sky-300 transition-all duration-500 group-hover:brightness-125"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'soluciones-tecnologicas':
      return (
        <div className="relative flex h-[126px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04070E]/90 px-5">
          <div className="relative flex w-full items-center justify-between">
            <div className="absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-sky-400/20 via-sky-400/80 to-blue-500/20" />
            {['API', 'CORE', 'CLOUD'].map((node, idx) => (
              <div
                key={node}
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-500 ${
                  idx === 1
                    ? 'scale-110 border-sky-400/55 bg-sky-400/15 shadow-[0_0_26px_rgba(56,189,248,0.3)] group-hover:scale-[1.18]'
                    : 'border-white/15 bg-white/[0.05] group-hover:-translate-y-1'
                }`}
              >
                <span className="font-mono-tech text-[10px] font-semibold text-white">
                  {node}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'automatizacion':
      return (
        <div className="relative flex h-[126px] flex-col justify-center gap-2.5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04070E]/90 p-3.5">
          {[
            { label: 'Evento · Nuevo cliente', tag: 'AUTO' },
            { label: 'Sincronización CRM & Alertas', tag: '0.18s' },
          ].map((row, idx) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5 transition-transform duration-500 group-hover:translate-x-1.5"
              style={{ transitionDelay: `${idx * 65}ms` }}
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                <span className="text-[11px] font-medium text-zinc-200">
                  {row.label}
                </span>
              </div>
              <span className="font-mono-tech rounded-full bg-sky-400/15 px-2 py-0.5 text-[9px] text-sky-300">
                {row.tag}
              </span>
            </div>
          ))}
        </div>
      );

    case 'inteligencia-artificial':
      return (
        <div className="relative flex h-[126px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04070E]/90 p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.2),transparent_68%)] opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative flex items-center gap-1.5">
            {[22, 38, 56, 74, 44, 68, 34, 52, 26, 40].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className="w-1.5 rounded-full bg-gradient-to-t from-blue-600/70 via-sky-400 to-white transition-transform duration-500 group-hover:scale-y-115"
              />
            ))}
          </div>
        </div>
      );

    case 'tecnologia-nfc':
      return (
        <div className="relative flex h-[126px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04070E]/90 p-4">
          <span className="absolute h-32 w-32 rounded-full border border-sky-400/15 transition-transform duration-700 group-hover:scale-125" />
          <span className="absolute h-22 w-22 rounded-full border border-sky-400/30 transition-transform duration-700 group-hover:scale-115" />
          <div className="relative z-10 flex h-16 w-32 items-center justify-between rounded-xl border border-white/25 bg-gradient-to-br from-white/15 via-sky-400/12 to-black/70 px-3.5 shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
            <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-white">
              ÓRBITA
            </span>
            <Nfc className="h-4 w-4 text-sky-300" strokeWidth={1.25} />
          </div>
        </div>
      );

    default:
      return null;
  }
};

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  onSelectService,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const trackWrapper = trackWrapperRef.current;
    const track = trackRef.current;
    if (!section || !trackWrapper || !track) return;

    const mm = gsap.matchMedia();

    // Desktop: Pin & Scrub Horizontal Spatial Deck
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - trackWrapper.clientWidth + 48);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollAmount() * 1.1)}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              SERVICES.length - 1,
              Math.floor(self.progress * SERVICES.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  const ringCircumference = 2 * Math.PI * 18;
  const ringOffset = ringCircumference * (1 - Math.max(0.08, progress));

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#030508] py-24 sm:py-28 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header + Orbital Ink Progress Dial */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-sky-300/90 uppercase">
                02 // ECOSISTEMA DE SERVICIOS
              </span>
            </div>
            <h2 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Cinco disciplinas. Un mismo estándar de precisión.
            </h2>
          </div>

          {/* Desktop Orbital Progress Indicator (01 -> 05) */}
          <div className="hidden items-center gap-4 lg:flex">
            <div className="flex flex-col items-end">
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-zinc-500 uppercase">
                Recorrido orbital
              </span>
              <span className="font-mono-tech mt-1 text-lg font-medium text-white">
                <span className="text-sky-400">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>{' '}
                <span className="text-zinc-600">/</span> 0{SERVICES.length}
              </span>
            </div>

            <div className="relative flex h-12 w-12 items-center justify-center">
              <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="url(#orbitalProgGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
                <defs>
                  <linearGradient id="orbitalProgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_10px_#38bdf8]" />
            </div>
          </div>
        </div>

        {/* Desktop Horizontal Pin-Scrub Track & Mobile Sticky Stack */}
        <div ref={trackWrapperRef} className="relative w-full">
          <div
            ref={trackRef}
            className="flex flex-col gap-5 lg:w-max lg:flex-row lg:gap-6 lg:will-change-transform"
          >
            {SERVICES.map((service: ServiceItem, idx: number) => (
              <div
                key={service.id}
                style={{
                  top: `${84 + idx * 14}px`,
                }}
                className="sticky lg:static lg:w-[440px] lg:shrink-0 xl:w-[470px]"
              >
                <LiquidGlassCard className="group h-full rounded-[30px] p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      {/* Card Top: Ink-Fill Icon + Mono Index */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                          {/* Ink fill rising on hover */}
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 translate-y-full rounded-2xl bg-gradient-to-tr from-[#38BDF8] to-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                          />
                          {getServiceIcon(service.id)}
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-zinc-500">
                            {service.code}
                          </span>
                          <span className="relative overflow-hidden rounded-full border border-white/12 px-2.5 py-0.5 font-mono-tech text-xs text-sky-300">
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 translate-y-full bg-sky-400 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                            />
                            <span className="relative z-10 transition-colors duration-300 group-hover:text-[#030508]">
                              {service.index}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Copy */}
                      <div className="mt-6">
                        <p className="font-mono-tech text-[11px] tracking-[0.14em] text-sky-300/90 uppercase">
                          {service.subtitle}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[1.75rem]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm font-medium text-zinc-200 sm:text-[15px]">
                          {service.description}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                          {service.detail}
                        </p>
                      </div>

                      {/* Bespoke micro visual */}
                      <div className="mt-6">
                        <ServiceMicroVisual id={service.id} />
                      </div>
                    </div>

                    {/* Footer pills + Ink Fill Quote button */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {service.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {onSelectService && (
                        <InkFillButton
                          onClick={() => onSelectService(service.title)}
                          variant="glass"
                          magnetic={false}
                          className="px-3.5 py-1.5 text-xs"
                        >
                          <span>Cotizar</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                        </InkFillButton>
                      )}
                    </div>
                  </div>
                </LiquidGlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Linear Liquid Ink Progress Rail */}
        <div className="mt-8 hidden items-center gap-4 lg:flex">
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white will-change-transform"
              style={{ transform: `scaleX(${Math.max(0.05, progress)})` }}
            />
          </div>
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
            SCROLL HORIZONTAL ACTIVO
          </span>
        </div>
      </div>
    </section>
  );
};
