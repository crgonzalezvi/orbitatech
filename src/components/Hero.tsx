import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { OrbitalSphere } from './OrbitalSphere';
import { InkFillButton } from './ui/InkFillButton';

interface HeroProps {
  onNavigate: (href: string) => void;
}

const LINE_ONE = ['Tú', 'tienes', 'la', 'idea.'];
const LINE_TWO = ['Nosotros', 'la', 'ponemos', 'en', 'órbita.'];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    // Entrance choreography (when motion is allowed)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro
        .from('.hero-badge', { y: 18, opacity: 0, duration: 0.7 })
        .from(
          '.hero-word',
          { yPercent: 112, opacity: 0, duration: 0.85, stagger: 0.055 },
          '-=0.45'
        )
        .from('.hero-sub', { y: 20, opacity: 0, duration: 0.75 }, '-=0.5')
        .from('.hero-cta', { y: 18, opacity: 0, duration: 0.65, stagger: 0.08 }, '-=0.5')
        .from(
          '.hero-sphere-wrap',
          { scale: 0.88, opacity: 0, duration: 1.05, ease: 'power3.out' },
          0.18
        );
    });

    // Desktop Pin & Scrub Cinematic Space Immersion
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=95%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      scrubTl
        .to(
          '.hero-line-one',
          {
            y: -46,
            opacity: 0.22,
            ease: 'none',
          },
          0
        )
        .to(
          '.hero-line-two',
          {
            y: -18,
            scale: 1.03,
            filter: 'drop-shadow(0 0 28px rgba(56, 189, 248, 0.42))',
            ease: 'none',
          },
          0
        )
        .to(
          '.hero-orb-glow-word',
          {
            backgroundPosition: '100% 50%',
            ease: 'none',
          },
          0
        )
        .to(
          '.orbital-stage',
          {
            scale: 1.48,
            xPercent: -6,
            rotation: 12,
            ease: 'none',
          },
          0
        )
        .to(
          '.orbital-ring-outer',
          {
            scale: 1.25,
            opacity: 0.35,
            ease: 'none',
          },
          0
        )
        .to(
          '.orbital-aura',
          {
            scale: 1.45,
            opacity: 0.95,
            ease: 'none',
          },
          0
        )
        .to(
          '.orbital-chip',
          {
            opacity: 0,
            y: -24,
            ease: 'none',
          },
          0
        )
        .to(
          '.hero-scroll-cue',
          {
            opacity: 0,
            y: 16,
            ease: 'none',
          },
          0
        );
    });

    return () => mm.revert();
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-24"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="bg-orbital-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Editorial copy */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <div className="hero-badge liquid-glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" strokeWidth={1.25} />
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-zinc-200 uppercase">
                ÓRBITA // ORBITATECH
              </span>
            </div>

            <h1 className="font-display text-[2.55rem] leading-[1.03] font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem]">
              <span className="hero-line-one block will-change-transform">
                {LINE_ONE.map((word, index) => (
                  <span
                    key={`l1-${word}-${index}`}
                    className="mr-[0.24em] inline-block overflow-hidden pb-1 align-bottom"
                  >
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </span>
              <span className="hero-line-two mt-1 block origin-left will-change-transform">
                {LINE_TWO.map((word, index) => {
                  const isAccent = word === 'órbita.';
                  return (
                    <span
                      key={`l2-${word}-${index}`}
                      className="mr-[0.24em] inline-block overflow-hidden pb-1.5 align-bottom"
                    >
                      <span
                        className={`hero-word inline-block ${
                          isAccent
                            ? 'hero-orb-glow-word bg-gradient-to-r from-white via-sky-300 via-50% to-[#2563EB] bg-[length:200%_auto] bg-clip-text text-transparent'
                            : 'text-white/95'
                        }`}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </span>
            </h1>

            <p className="hero-sub mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:text-[1.125rem]">
              Soluciones tecnológicas a medida para negocios y emprendedores que
              buscan transformar sus ideas en proyectos digitales de alto impacto.
            </p>

            {/* Dual Ink Fill + Magnetic CTAs */}
            <div className="mt-9 flex w-full flex-col items-center gap-3.5 sm:w-auto sm:flex-row">
              <div className="hero-cta w-full sm:w-auto">
                <InkFillButton
                  href="#contacto"
                  onClick={(e) => handleLink(e, '#contacto')}
                  variant="orbital"
                  magnetic
                  className="w-full px-7 py-3.5 text-[15px] font-semibold sm:w-auto"
                >
                  <span>Solicitar cotización</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                </InkFillButton>
              </div>

              <div className="hero-cta w-full sm:w-auto">
                <InkFillButton
                  href="#proyectos"
                  onClick={(e) => handleLink(e, '#proyectos')}
                  variant="glass"
                  magnetic
                  className="w-full px-7 py-3.5 text-[15px] font-medium sm:w-auto"
                >
                  <span>Ver proyectos</span>
                </InkFillButton>
              </div>
            </div>

            {/* Technical mono telemetry strip */}
            <div className="hero-sub mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono-tech text-[11px] tracking-[0.14em] text-zinc-500 uppercase lg:justify-start">
              <span>01 WEB</span>
              <span className="h-1 w-1 rounded-full bg-sky-400/60" />
              <span>02 SOFTWARE</span>
              <span className="h-1 w-1 rounded-full bg-sky-400/60" />
              <span>03 AUTOMATIZACIÓN</span>
              <span className="h-1 w-1 rounded-full bg-sky-400/60" />
              <span>04 IA</span>
              <span className="h-1 w-1 rounded-full bg-sky-400/60" />
              <span>05 NFC</span>
            </div>
          </div>

          {/* Interactive 3D Liquid Glass Orbital Sphere */}
          <div className="hero-sphere-wrap flex items-center justify-center lg:col-span-5">
            <OrbitalSphere ref={sphereRef} />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#propuesta"
        onClick={(e) => handleLink(e, '#propuesta')}
        aria-label="Desplazar hacia propuesta de valor"
        className="hero-scroll-cue group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono-tech text-[10px] tracking-[0.26em] text-zinc-500 uppercase transition-colors hover:text-zinc-200 md:flex"
      >
        <span>Scroll para entrar en órbita</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] transition-transform duration-300 group-hover:translate-y-1">
          <ArrowDown className="h-3.5 w-3.5 text-sky-400" strokeWidth={1.25} />
        </span>
      </a>
    </section>
  );
};
