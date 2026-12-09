import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { About } from './components/About';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Contact } from './components/Contact';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { ServicesBento } from './components/ServicesBento';
import { ValueProposition } from './components/ValueProposition';
import { gsap, ScrollTrigger } from './lib/gsap';

export const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;

    // Synchronize Lenis smooth scroll 1:1 with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements after custom web fonts finish loading
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      gsap.ticker.remove(onTick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      handleNavigate('#contacto');
    },
    [handleNavigate]
  );

  return (
    <div className="relative min-h-screen bg-[#030508] text-white">
      <AmbientBackdrop />
      <Navbar onNavigate={handleNavigate} />

      <main className="relative z-10">
        <Hero onNavigate={handleNavigate} />
        <ValueProposition />
        <ServicesBento onSelectService={handleSelectService} />
        <Portfolio />
        <About />
        <Faq />
        <Contact preselectedService={selectedService} />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
