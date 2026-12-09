import React, { useEffect, useRef, useState } from 'react';
import { VALUE_PROPOSITION_COPY } from '../data/content';
import { gsap } from '../lib/gsap';

const ACCENT_WORDS = new Set([
  'diseño',
  'tecnología',
  'útiles,',
  'funcionales',
  'necesidad',
  'negocio',
  'solución.',
]);

export const ValueProposition: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [fillPercent, setFillPercent] = useState(0);
  const words = VALUE_PROPOSITION_COPY.split(' ');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const wordEls = gsap.utils.toArray<HTMLElement>('.vp-ink-word', section);
    const mm = gsap.matchMedia();

    // Desktop: Pin & Scrub 1:1 Text Ink Fill
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=135%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setFillPercent(Math.round(self.progress * 100));
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      tl.to(wordEls, {
        '--ink': '100%',
        duration: 1,
        stagger: 0.28,
        ease: 'none',
      });
    });

    // Mobile & Tablet: Smooth non-pinned Text Ink Fill Scrub
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          end: 'bottom 46%',
          scrub: 0.7,
          onUpdate: (self) => {
            setFillPercent(Math.round(self.progress * 100));
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      tl.to(wordEls, {
        '--ink': '100%',
        duration: 1,
        stagger: 0.25,
        ease: 'none',
      });
    });

    // Reduced motion: reveal immediately
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(wordEls, { '--ink': '100%' });
      setFillPercent(100);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(1)';
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="propuesta"
      ref={sectionRef}
      className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#060A11] py-24 sm:py-32 lg:min-h-screen lg:py-0"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.16)_0%,rgba(14,165,233,0.06)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Top editorial telemetry header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
            <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-sky-300/90 uppercase">
              01 // PROPUESTA DE VALOR
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-[2px] w-24 overflow-hidden rounded-full bg-white/10 sm:w-36">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-zinc-400">
              {String(fillPercent).padStart(2, '0')}%
            </span>
          </div>
        </div>

        {/* Monumental Ink-Fill Manifesto */}
        <p className="font-display text-[1.9rem] leading-[1.2] font-semibold tracking-[-0.035em] sm:text-4xl sm:leading-[1.16] lg:text-[3.35rem] lg:leading-[1.14]">
          {words.map((word, idx) => {
            const isAccent = ACCENT_WORDS.has(word.toLowerCase());
            return (
              <span
                key={`${word}-${idx}`}
                className={`vp-ink-word ink-word mr-[0.26em] ${
                  isAccent ? 'ink-word-accent' : ''
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>

        {/* Bottom minimal Glass metadata pills */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              code: 'A //',
              title: 'Entendimiento primero',
              desc: 'Diagnosticamos el objetivo real antes de elegir tecnología.',
            },
            {
              code: 'B //',
              title: 'Diseño + Ingeniería',
              desc: 'Estética de lujo y rendimiento técnico en un mismo trazo.',
            },
            {
              code: 'C //',
              title: 'Soluciones útiles',
              desc: 'Cada interacción cumple una función concreta para tu negocio.',
            },
          ].map((item) => (
            <div
              key={item.code}
              className="liquid-glass rounded-2xl px-5 py-4"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-sky-400">
                {item.code}
              </span>
              <h3 className="mt-1.5 font-display text-sm font-semibold text-white sm:text-base">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
