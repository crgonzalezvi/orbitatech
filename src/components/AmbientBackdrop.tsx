import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

export const AmbientBackdrop: React.FC = () => {
  const topHaloRef = useRef<HTMLDivElement>(null);
  const midHaloRef = useRef<HTMLDivElement>(null);
  const bottomHaloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const topY = gsap.quickTo(topHaloRef.current, 'y', {
        duration: 0.9,
        ease: 'power3.out',
      });
      const midX = gsap.quickTo(midHaloRef.current, 'x', {
        duration: 1.1,
        ease: 'power3.out',
      });
      const bottomY = gsap.quickTo(bottomHaloRef.current, 'y', {
        duration: 1,
        ease: 'power3.out',
      });
      const topScale = gsap.quickTo(topHaloRef.current, 'scale', {
        duration: 0.8,
        ease: 'power2.out',
      });

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const p = self.progress;
          const v = gsap.utils.clamp(-1, 1, self.getVelocity() / 2400);
          topY(p * 180 + v * 48);
          midX(Math.sin(p * Math.PI * 2) * 110 + v * 36);
          bottomY(-p * 160 - v * 42);
          topScale(1 + Math.abs(v) * 0.12);
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top deep orbital halo */}
      <div
        ref={topHaloRef}
        className="absolute -top-48 left-1/2 h-[720px] w-[1120px] -translate-x-1/2 rounded-full opacity-75 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(29, 78, 216, 0.24) 0%, rgba(14, 165, 233, 0.09) 42%, transparent 72%)',
          filter: 'blur(72px)',
        }}
      />

      {/* Mid shifting cyan aurora */}
      <div
        ref={midHaloRef}
        className="absolute left-[-10%] top-[40%] h-[560px] w-[620px] rounded-full opacity-55 will-change-transform"
        style={{
          background:
            'radial-gradient(circle at center, rgba(14, 165, 233, 0.14) 0%, rgba(37, 99, 235, 0.06) 45%, transparent 72%)',
          filter: 'blur(84px)',
        }}
      />

      {/* Bottom orbital depth halo */}
      <div
        ref={bottomHaloRef}
        className="absolute -bottom-56 right-[-10%] h-[640px] w-[800px] rounded-full opacity-65 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.18) 0%, rgba(56, 189, 248, 0.07) 44%, transparent 74%)',
          filter: 'blur(80px)',
        }}
      />
    </div>
  );
};
