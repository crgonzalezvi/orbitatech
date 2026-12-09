import React, { useEffect, useRef } from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/content';
import { gsap } from '../lib/gsap';
import { LiquidGlassCard } from './ui/LiquidGlassCard';

const PILLAR_ICONS = [Compass, Sparkles, Layers];

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const morphOrbRef = useRef<HTMLDivElement>(null);
  const morphGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Liquid Morph orb synchronized with right-column scroll
      if (morphOrbRef.current) {
        const morphTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'bottom 45%',
            scrub: 1,
          },
        });

        morphTl
          .to(morphOrbRef.current, {
            borderRadius: '62% 38% 46% 54% / 44% 58% 42% 56%',
            rotation: 42,
            scale: 1.07,
            ease: 'none',
          })
          .to(morphOrbRef.current, {
            borderRadius: '38% 62% 58% 42% / 56% 42% 58% 44%',
            rotation: 95,
            scale: 0.98,
            ease: 'none',
          })
          .to(morphOrbRef.current, {
            borderRadius: '52% 48% 50% 50% / 50% 52% 48% 50%',
            rotation: 140,
            scale: 1.04,
            ease: 'none',
          });
      }

      if (morphGlowRef.current) {
        gsap.to(morphGlowRef.current, {
          rotation: -120,
          scale: 1.2,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // Progressive hairline dividers (scaleX) & pillar elevation
      const pillars = gsap.utils.toArray<HTMLElement>('.about-pillar-item', section);
      pillars.forEach((pillar) => {
        const line = pillar.querySelector<HTMLElement>('.about-pillar-line');
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: pillar,
                start: 'top 84%',
                end: 'top 46%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.fromTo(
          pillar,
          { opacity: 0.45, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillar,
              start: 'top 82%',
              end: 'top 52%',
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="quienes-somos"
      ref={sectionRef}
      className="relative bg-[#030508] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column: Narrative + Liquid Morph Orb */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-sky-300/90 uppercase">
                04 // QUIÉNES SOMOS
              </span>
            </div>

            <h2 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Criterio tecnológico en estado líquido.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
              ÓRBITA es una marca de soluciones tecnológicas enfocada en ayudar
              a negocios y emprendedores a transformar sus ideas en proyectos
              digitales adaptados a sus necesidades.
            </p>

            {/* Liquid Morphing Glass Orb Sculpture */}
            <div className="relative mt-10 flex h-64 items-center justify-center sm:h-72">
              <div
                ref={morphGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute h-56 w-56 rounded-full bg-[conic-gradient(from_0deg,rgba(37,99,235,0.45),rgba(56,189,248,0.28),rgba(255,255,255,0.12),rgba(37,99,235,0.45))] blur-3xl will-change-transform"
              />
              <div
                ref={morphOrbRef}
                className="relative flex h-44 w-44 items-center justify-center border border-white/25 backdrop-blur-2xl will-change-transform sm:h-52 sm:w-52"
                style={{
                  borderRadius: '48% 52% 50% 50% / 50% 48% 52% 50%',
                  background:
                    'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.38) 0%, rgba(56,189,248,0.22) 28%, rgba(37,99,235,0.34) 60%, rgba(3,5,8,0.88) 100%)',
                  boxShadow:
                    'inset 0 2px 20px rgba(255,255,255,0.42), inset -12px -16px 32px rgba(37,99,235,0.45), 0 28px 64px -18px rgba(37,99,235,0.55)',
                }}
              >
                <div className="pointer-events-none text-center">
                  <span className="font-mono-tech block text-[10px] tracking-[0.26em] text-sky-200/90 uppercase">
                    LIQUID CORE
                  </span>
                  <span className="font-display mt-1 block text-xs font-semibold tracking-[0.22em] text-white uppercase">
                    ÓRBITA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Column: 3 Editorial Pillars with Progressive Dividers */}
          <div className="flex flex-col gap-6 lg:col-span-7 lg:pt-8">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.number} className="about-pillar-item will-change-transform">
                  {/* Drawn hairline divider */}
                  <div className="mb-6 h-px w-full overflow-hidden bg-white/[0.07]">
                    <div
                      className="about-pillar-line h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white/40 will-change-transform"
                      style={{ transform: 'scaleX(0)' }}
                    />
                  </div>

                  <LiquidGlassCard className="group rounded-[30px] p-7 sm:p-9">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 translate-y-full bg-gradient-to-tr from-[#38BDF8] to-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                        />
                        <Icon
                          className="relative z-10 h-6 w-6 text-sky-300 transition-colors duration-300 group-hover:text-[#030508]"
                          strokeWidth={1.25}
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-sky-400 uppercase">
                            {pillar.code}
                          </span>
                          <span className="font-mono-tech text-xs text-zinc-500">
                            {pillar.number} / 03
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                          {pillar.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                          {pillar.description}
                        </p>

                        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-[11px] text-zinc-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                          <span>{pillar.metric}</span>
                        </div>
                      </div>
                    </div>
                  </LiquidGlassCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
