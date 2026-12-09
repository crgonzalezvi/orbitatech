import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';
import { gsap } from '../lib/gsap';
import { InkFillButton } from './ui/InkFillButton';
import { OrbitaLogo } from './ui/OrbitaLogo';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');
  const mobileOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean) as Element[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const overlay = mobileOverlayRef.current;
    if (!overlay) return;

    const ctx = gsap.context(() => {
      if (mobileOpen) {
        gsap.fromTo(
          overlay,
          {
            clipPath: 'circle(0% at calc(100% - 36px) 36px)',
            opacity: 0.6,
          },
          {
            clipPath: 'circle(150% at calc(100% - 36px) 36px)',
            opacity: 1,
            duration: 0.65,
            ease: 'power4.out',
          }
        );
        gsap.fromTo(
          '.mobile-nav-item',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.055,
            delay: 0.14,
            ease: 'power3.out',
          }
        );
      }
    }, overlay);

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
        <nav
          aria-label="Navegación principal"
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'liquid-glass-nav w-full max-w-5xl rounded-full px-4 py-2 sm:px-5'
              : 'w-full max-w-7xl rounded-full border border-transparent bg-transparent px-2 py-2.5 sm:px-4'
          }`}
        >
          <a
            href="#inicio"
            onClick={(e) => handleLinkClick(e, '#inicio')}
            className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
            aria-label="ÓRBITA Inicio"
          >
            <OrbitaLogo />
          </a>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Ink Fill CTA + Mobile toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden sm:block">
              <InkFillButton
                href="#contacto"
                onClick={(e) => handleLinkClick(e, '#contacto')}
                variant="orbital"
                magnetic={false}
                className="whitespace-nowrap px-4 py-2 text-[13px]"
              >
                <span>Cotizar proyecto</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </InkFillButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="ink-btn ink-btn-glass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.25} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.25} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Liquid Glass Menu with circular liquid clip-path open */}
      {mobileOpen && (
        <div
          ref={mobileOverlayRef}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#030508]/88 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-sky-500/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-blue-600/20 blur-[110px]"
          />

          <nav aria-label="Navegación móvil" className="relative z-10">
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href} className="mobile-nav-item">
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-semibold tracking-tight transition-colors ${
                        isActive
                          ? 'liquid-glass text-white'
                          : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-xs text-sky-400/80">
                          {item.code}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-sky-400"
                        strokeWidth={1.25}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-nav-item relative z-10 flex flex-col gap-4">
            <InkFillButton
              href="#contacto"
              onClick={(e) => handleLinkClick(e, '#contacto')}
              variant="orbital"
              magnetic={false}
              className="w-full py-4 text-base"
            >
              <span>Cotizar proyecto</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
            </InkFillButton>
            <p className="font-mono-tech text-center text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
              ÓRBITA // ORBITATECH STUDIO
            </p>
          </div>
        </div>
      )}
    </>
  );
};
