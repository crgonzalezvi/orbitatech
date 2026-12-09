import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, OFFICIAL_EMAIL } from '../data/content';
import { gsap } from '../lib/gsap';
import { OrbitaLogo } from './ui/OrbitaLogo';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        wordmark,
        { yPercent: 28, opacity: 0.15 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footer,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.9,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#030508] pt-16 pb-10 sm:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="max-w-xs">
            <a
              href="#inicio"
              onClick={(e) => handleClick(e, '#inicio')}
              aria-label="Volver al inicio de ÓRBITA"
            >
              <OrbitaLogo showSubtext />
            </a>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              Tú tienes la idea. Nosotros la ponemos en órbita.
            </p>
          </div>

          <nav aria-label="Enlaces rápidos">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="text-xs font-medium text-zinc-400 transition-colors hover:text-white sm:text-[13px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start lg:items-end">
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
              CONTACTO DIRECTO
            </span>
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-sky-300 sm:text-sm"
            >
              <span>{OFFICIAL_EMAIL}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" strokeWidth={1.25} />
            </a>
          </div>
        </div>

        {/* Oversized Editorial Semi-Transparent Parallax Wordmark */}
        <div className="mt-14 overflow-hidden pt-4 sm:mt-20">
          <div
            ref={wordmarkRef}
            aria-hidden="true"
            className="select-none text-center font-display text-[18vw] leading-[0.84] font-bold tracking-[-0.06em] text-transparent will-change-transform sm:text-[16vw] lg:text-[14rem]"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(56,189,248,0.08) 55%, rgba(255,255,255,0.015) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            ÓRBITA
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono-tech text-[11px] text-zinc-500 sm:flex-row">
          <p>© {year} ÓRBITA (ORBITATECH). TODOS LOS DERECHOS RESERVADOS.</p>
          <p className="text-zinc-600">SOLUCIONES TECNOLÓGICAS A MEDIDA</p>
        </div>
      </div>
    </footer>
  );
};
