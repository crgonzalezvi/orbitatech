import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/content';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { InkFillButton } from './ui/InkFillButton';

const ProjectArtVisual: React.FC<{ project: ProjectItem }> = ({ project }) => {
  switch (project.theme) {
    case 'floral-noir':
      return (
        <div className="relative h-full w-full bg-[#0A070C] p-6 sm:p-8">
          <div
            className="absolute -right-12 -top-12 h-72 w-72 rounded-full opacity-60 blur-3xl transition-transform duration-700 group-hover:scale-125"
            style={{
              background:
                'radial-gradient(circle, #f43f5e 0%, #881337 55%, transparent 78%)',
            }}
          />
          <div className="absolute -bottom-16 -left-10 h-60 w-60 rounded-full bg-rose-300/15 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[10px] tracking-[0.2em] text-rose-100 uppercase backdrop-blur-md">
                {project.domain}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-rose-200/70">
                CASE // {project.index}
              </span>
            </div>

            <div className="my-auto flex items-center justify-center py-6">
              <div className="relative flex h-36 w-64 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl transition-transform duration-700 group-hover:scale-105">
                <svg viewBox="0 0 140 84" className="h-20 w-36" fill="none">
                  <circle cx="70" cy="42" r="28" stroke="rgba(251,113,133,0.45)" strokeWidth="1" />
                  <ellipse cx="70" cy="42" rx="14" ry="30" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" transform="rotate(-28 70 42)" />
                  <ellipse cx="70" cy="42" rx="14" ry="30" stroke="rgba(251,113,133,0.85)" strokeWidth="1.2" transform="rotate(28 70 42)" />
                  <circle cx="70" cy="42" r="4.5" fill="#FDA4AF" />
                </svg>
                <span className="font-mono-tech absolute bottom-3 right-4 text-[9px] tracking-[0.24em] text-rose-100/80 uppercase">
                  FLORAL ATELIER
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-rose-100/70 uppercase">
              <span>E-Commerce Experience</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      );

    case 'print-studio':
      return (
        <div className="relative h-full w-full bg-[#060B15] p-6 sm:p-8">
          <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-sky-500/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute -bottom-14 -right-8 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[10px] tracking-[0.2em] text-sky-100 uppercase backdrop-blur-md">
                {project.domain}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
                <span className="h-2 w-2 rounded-full bg-amber-300" />
              </div>
            </div>

            <div className="relative mx-auto my-auto flex h-36 w-64 items-center justify-center py-6 transition-transform duration-700 group-hover:scale-105">
              <div className="absolute left-3 top-2 h-28 w-44 -rotate-6 rounded-2xl border border-sky-300/25 bg-sky-400/10 backdrop-blur-md" />
              <div className="relative flex h-28 w-52 flex-col justify-between rounded-2xl border border-white/20 bg-white/[0.08] p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold tracking-tight text-white">
                    IMPRESSIVICO
                  </span>
                  <span className="font-mono-tech text-[9px] text-sky-300">CMYK // HD</span>
                </div>
                <div className="space-y-2">
                  <div className="h-1.5 w-28 rounded-full bg-white/70" />
                  <div className="h-1.5 w-16 rounded-full bg-sky-300/70" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-sky-100/70 uppercase">
              <span>Branding & Graphic System</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      );

    case 'hotel-lux':
      return (
        <div className="relative h-full w-full bg-[#0C0906] p-6 sm:p-8">
          <div className="absolute -right-8 top-0 h-64 w-64 rounded-full bg-amber-500/22 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute -left-10 bottom-0 h-52 w-52 rounded-full bg-orange-400/12 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech rounded-full border border-amber-200/20 bg-white/[0.08] px-3 py-1 text-[10px] tracking-[0.2em] text-amber-100 uppercase backdrop-blur-md">
                {project.domain}
              </span>
              <span className="text-[10px] tracking-[0.26em] text-amber-300">
                ★ ★ ★ ★ ★
              </span>
            </div>

            <div className="mx-auto my-auto flex w-64 flex-col items-center gap-3 py-4 transition-transform duration-700 group-hover:scale-105">
              <div className="flex h-24 w-52 items-end justify-center gap-3 overflow-hidden rounded-t-[54px] border border-amber-200/25 bg-gradient-to-b from-amber-300/15 to-transparent px-4 pt-5">
                <div className="h-14 w-11 rounded-t-full border border-amber-200/25 bg-white/[0.06]" />
                <div className="h-16 w-14 rounded-t-full border border-amber-300/40 bg-amber-200/10" />
                <div className="h-14 w-11 rounded-t-full border border-amber-200/25 bg-white/[0.06]" />
              </div>
              <div className="flex w-56 items-center justify-between rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 backdrop-blur-md">
                <span className="font-mono-tech text-[10px] text-amber-100/85">
                  SGH · SUITES
                </span>
                <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[9px] font-semibold text-black">
                  Reservar
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-amber-100/70 uppercase">
              <span>Hospitality Showcase</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      );

    case 'textile-grid':
      return (
        <div className="relative h-full w-full bg-[#050914] p-6 sm:p-8">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(56,189,248,0.2) 0px, rgba(56,189,248,0.2) 1px, transparent 1px, transparent 16px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 16px)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[10px] tracking-[0.2em] text-blue-100 uppercase backdrop-blur-md">
                {project.domain}
              </span>
              <span className="font-mono-tech text-[10px] text-sky-300">
                B2B // 05
              </span>
            </div>

            <div className="mx-auto my-auto flex w-60 flex-col gap-2.5 rounded-2xl border border-white/18 bg-white/[0.08] p-5 backdrop-blur-xl transition-transform duration-700 group-hover:scale-105">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-semibold tracking-[0.16em] text-white">
                  FETEXCOL
                </span>
                <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              </div>
              <div className="h-px w-full bg-gradient-to-r from-sky-400/70 to-transparent" />
              <div className="flex items-center justify-between font-mono-tech text-[10px] text-zinc-300">
                <span>TEXTIL INDUSTRIAL</span>
                <span className="text-sky-300">WEB</span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-blue-100/70 uppercase">
              <span>Industrial B2B Architecture</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      );

    case 'floral-ethereal':
      return (
        <div className="relative h-full w-full bg-[#0C0714] p-6 sm:p-8">
          <div className="absolute -left-10 top-6 h-64 w-64 rounded-full bg-purple-500/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute -right-8 bottom-0 h-64 w-64 rounded-full bg-pink-500/25 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[10px] tracking-[0.2em] text-purple-100 uppercase backdrop-blur-md">
                {project.domain}
              </span>
              <span className="h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_12px_#e879f9]" />
            </div>

            <div className="mx-auto my-auto flex flex-col items-center py-6 transition-transform duration-700 group-hover:scale-105">
              <div className="flex h-28 w-60 flex-col items-center justify-center rounded-3xl border border-white/20 bg-white/[0.08] px-5 backdrop-blur-xl">
                <span className="font-display text-xl font-medium tracking-[0.2em] text-white uppercase">
                  Nirvana
                </span>
                <span className="font-mono-tech mt-1.5 text-[10px] tracking-[0.3em] text-purple-200/80 uppercase">
                  Floral Atelier
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-purple-100/75 uppercase">
              <span>Editorial E-Commerce</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      );
  }
};

const ProjectScreenshotFrame: React.FC<{ project: ProjectItem }> = ({
  project,
}) => {
  const [imgError, setImgError] = useState(false);

  if (!project.screenshot || imgError) {
    return (
      <div className="portfolio-art-inner h-full w-full will-change-transform">
        <ProjectArtVisual project={project} />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col bg-[#060911]">
      {/* Liquid Glass macOS-style browser chrome */}
      <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#080C15]/95 px-4 py-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400/70" />
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono-tech text-[10px] tracking-[0.12em] text-zinc-300">
            {project.domain}
          </span>
        </div>

        <span className="font-mono-tech hidden text-[10px] tracking-[0.18em] text-zinc-500 sm:inline">
          LIVE // {project.index}
        </span>
      </div>

      {/* Real Website Capture Viewport with smooth internal parallax */}
      <div
        className={`relative flex-1 overflow-hidden ${
          project.screenshotFit === 'contain'
            ? 'flex items-center justify-center bg-gradient-to-b from-[#060709] via-[#16191D] to-[#0B0D10] p-2 sm:p-3'
            : 'bg-[#030508]'
        }`}
      >
        <div
          className={`portfolio-art-inner h-full w-full will-change-transform ${
            project.screenshotFit === 'contain'
              ? 'flex items-center justify-center'
              : ''
          }`}
        >
          <img
            src={project.screenshot}
            alt={`Captura real del sitio web ${project.name} (${project.domain})`}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              project.screenshotFit === 'contain'
                ? 'max-h-full w-full rounded-xl object-contain object-center shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] group-hover:scale-[1.025]'
                : 'h-full w-full object-cover object-top group-hover:scale-[1.04]'
            }`}
          />
        </div>

        {/* Subtle luxury bottom vignette & glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030508]/55 via-transparent to-black/10 transition-opacity duration-500 group-hover:opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20"
        />
      </div>
    </div>
  );
};

export const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorActive, setCursorActive] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    // Clip-Path Scrub Reveal + Internal Art Parallax + Subtle Velocity Momentum
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.portfolio-reveal-card', section);

      cards.forEach((card) => {
        const frame = card.querySelector<HTMLElement>('.portfolio-clip-frame');
        const art = card.querySelector<HTMLElement>('.portfolio-art-inner');

        if (frame) {
          gsap.fromTo(
            frame,
            {
              clipPath: 'inset(18% 8% 18% 8% round 40px)',
              scale: 0.96,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                end: 'center 52%',
                scrub: 0.85,
              },
            }
          );
        }

        if (art) {
          gsap.fromTo(
            art,
            { yPercent: -2, scale: 1 },
            {
              yPercent: 2,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });

      // Scroll velocity micro-skew on desktop
      if (window.matchMedia('(min-width: 1024px)').matches) {
        const proxy = { skew: 0 };
        const skewSetter = gsap.quickSetter('.portfolio-velocity-item', 'skewY', 'deg');
        const clamp = gsap.utils.clamp(-2.4, 2.4);

        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const skew = clamp(self.getVelocity() / -600);
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
              proxy.skew = skew;
              gsap.to(proxy, {
                skew: 0,
                duration: 0.65,
                ease: 'power3.out',
                overwrite: true,
                onUpdate: () => skewSetter(proxy.skew),
              });
            }
          },
        });
      }
    });

    // Desktop Custom Magnetic Cursor ("Visitar ↗")
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cleanupCursor: (() => void) | undefined;

    if (isFinePointer && !prefersReduced && cursorRef.current) {
      const xTo = gsap.quickTo(cursorRef.current, 'x', {
        duration: 0.35,
        ease: 'power3.out',
      });
      const yTo = gsap.quickTo(cursorRef.current, 'y', {
        duration: 0.35,
        ease: 'power3.out',
      });

      const onMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      window.addEventListener('mousemove', onMove, { passive: true });
      cleanupCursor = () => window.removeEventListener('mousemove', onMove);
    }

    return () => {
      mm.revert();
      cleanupCursor?.();
    };
  }, []);

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#060A11] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      {/* Custom Magnetic Floating Cursor Pill (Desktop fine pointer only) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-50 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-white/35 bg-white/95 px-4 py-2 text-xs font-semibold text-[#030508] shadow-[0_18px_40px_-8px_rgba(56,189,248,0.55)] backdrop-blur-md transition-opacity duration-200 lg:flex ${
          cursorActive ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        <span>Visitar</span>
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Editorial Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:mb-24 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-sky-300/90 uppercase">
                03 // PORTAFOLIO SELECCIONADO
              </span>
            </div>
            <h2 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
              Proyectos en órbita.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">
            Cinco marcas reales construidas con dirección visual editorial,
            velocidad y foco en resultados. Explora cada sitio en vivo.
          </p>
        </div>

        {/* Asymmetric Editorial Large-Format Stack */}
        <div className="flex flex-col gap-16 sm:gap-24 lg:gap-28">
          {PROJECTS.map((project, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="portfolio-reveal-card portfolio-velocity-item grid items-center gap-8 will-change-transform lg:grid-cols-12 lg:gap-10"
              >
                {/* Clipped Liquid Mask Visual Frame */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorActive(true)}
                  onMouseLeave={() => setCursorActive(false)}
                  aria-label={`Visitar ${project.name}`}
                  className={`group relative block lg:col-span-7 ${
                    isRight ? 'lg:order-2 lg:col-start-6' : 'lg:order-1'
                  } lg:cursor-none`}
                >
                  <div className="portfolio-clip-frame relative h-[320px] w-full overflow-hidden rounded-[28px] border border-white/15 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)] will-change-[clip-path,transform] sm:h-[400px] lg:h-[440px]">
                    <ProjectScreenshotFrame project={project} />
                    {/* Subtle specular glass rim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 rounded-[28px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]"
                    />
                  </div>
                </a>

                {/* Editorial Project Metadata Column */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    isRight ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs font-medium text-sky-400">
                        {project.index} / 0{PROJECTS.length}
                      </span>
                      <span className="h-px w-8 bg-white/15" />
                      <span className="font-mono-tech text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
                      {project.name}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="liquid-glass rounded-full px-3 py-1 text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-4">
                    <InkFillButton
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="glass"
                      magnetic
                      className="px-6 py-3 text-sm font-medium"
                    >
                      <span>Visitar sitio</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                    </InkFillButton>

                    <span className="font-mono-tech hidden text-xs text-zinc-500 sm:inline">
                      {project.domain}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
