import { forwardRef, useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

export interface OrbitalSphereHandles {
  root: HTMLDivElement | null;
  core: HTMLDivElement | null;
  ringOuter: HTMLDivElement | null;
  ringMid: HTMLDivElement | null;
  aura: HTMLDivElement | null;
}

export const OrbitalSphere = forwardRef<HTMLDivElement>((_, forwardedRef) => {
  const localRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);

  const setRootRef = (node: HTMLDivElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const ctx = gsap.context(() => {
      const outerX = gsap.quickTo(outerRingRef.current, 'x', {
        duration: 0.9,
        ease: 'power3.out',
      });
      const outerY = gsap.quickTo(outerRingRef.current, 'y', {
        duration: 0.9,
        ease: 'power3.out',
      });
      const innerX = gsap.quickTo(innerRingRef.current, 'x', {
        duration: 0.75,
        ease: 'power3.out',
      });
      const innerY = gsap.quickTo(innerRingRef.current, 'y', {
        duration: 0.75,
        ease: 'power3.out',
      });
      const coreRotY = gsap.quickTo(coreRef.current, 'rotationY', {
        duration: 0.85,
        ease: 'power3.out',
      });
      const coreRotX = gsap.quickTo(coreRef.current, 'rotationX', {
        duration: 0.85,
        ease: 'power3.out',
      });

      const onMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        outerX(nx * 20);
        outerY(ny * 20);
        innerX(-nx * 14);
        innerY(-ny * 14);
        coreRotY(nx * 16);
        coreRotX(-ny * 16);
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      return () => window.removeEventListener('mousemove', onMove);
    }, localRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={setRootRef}
      aria-hidden="true"
      className="orbital-stage relative mx-auto flex h-[300px] w-[300px] items-center justify-center will-change-transform sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px]"
    >
      {/* Volumetric orbital aura */}
      <div className="orbital-aura animate-pulse-halo absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.36)_0%,rgba(37,99,235,0.22)_38%,transparent_72%)] blur-2xl" />

      {/* Outer atmospheric glass ring */}
      <div
        ref={outerRingRef}
        className="orbital-ring-outer absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <div className="animate-orbit-slow relative h-full w-full rounded-full border border-white/[0.09] shadow-[inset_0_0_40px_rgba(56,189,248,0.08)]">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_20px_5px_rgba(56,189,248,0.9)]" />
          <span className="absolute bottom-8 left-[14%] h-2 w-2 rounded-full bg-white/85 shadow-[0_0_12px_2px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      {/* Tilted elliptical Liquid Glass ring 1 */}
      <div
        ref={innerRingRef}
        className="orbital-ring-mid absolute inset-4 flex items-center justify-center [perspective:1000px] will-change-transform"
      >
        <div
          className="h-[82%] w-[104%] rounded-full border border-sky-300/35 bg-gradient-to-tr from-sky-400/[0.09] via-transparent to-white/[0.14] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0_44px_rgba(37,99,235,0.22)]"
          style={{ transform: 'rotate(-24deg) rotateX(64deg)' }}
        />
      </div>

      {/* Tilted elliptical Liquid Glass ring 2 */}
      <div className="orbital-ring-inner absolute inset-8 flex items-center justify-center [perspective:1000px]">
        <div
          className="animate-orbit-medium h-[92%] w-[92%] rounded-full border border-white/[0.16] shadow-[inset_0_0_26px_rgba(56,189,248,0.14)]"
          style={{ transform: 'rotate(32deg) rotateY(56deg)' }}
        >
          <span className="absolute right-3 top-1/4 h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_18px_4px_rgba(37,99,235,0.95)]" />
        </div>
      </div>

      {/* Central Liquid Glass Sphere Core */}
      <div
        ref={coreRef}
        className="orbital-core relative flex aspect-square h-44 w-44 shrink-0 items-center justify-center rounded-full will-change-transform sm:h-56 sm:w-56 lg:h-64 lg:w-64"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute inset-0 rounded-full backdrop-blur-xl"
          style={{
            background:
              'radial-gradient(circle at 30% 26%, rgba(255,255,255,0.46) 0%, rgba(125,211,252,0.26) 22%, rgba(37,99,235,0.38) 54%, rgba(3,5,8,0.9) 100%)',
            boxShadow:
              'inset 0 2px 20px rgba(255,255,255,0.52), inset -12px -18px 36px rgba(37,99,235,0.48), inset 0 0 60px rgba(56,189,248,0.2), 0 32px 96px -14px rgba(37,99,235,0.6)',
          }}
        />
        {/* Specular upper lens reflection */}
        <div
          className="absolute left-[18%] top-[12%] h-[28%] w-[44%] rounded-full opacity-80 blur-[2px]"
          style={{
            background:
              'linear-gradient(160deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.08) 70%, transparent 100%)',
            transform: 'rotate(-22deg)',
          }}
        />
        {/* Bottom cyan caustic bounce */}
        <div
          className="absolute bottom-[12%] right-[16%] h-[22%] w-[48%] rounded-full opacity-75 blur-md"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56,189,248,0.9) 0%, transparent 72%)',
          }}
        />
        <div className="absolute inset-0 rounded-full border border-white/25" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="font-display text-[11px] font-semibold tracking-[0.34em] text-white/95 uppercase">
            ÓRBITA
          </span>
          <span className="mt-1.5 h-[1px] w-9 bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
          <span className="font-mono-tech mt-1.5 text-[9px] tracking-[0.22em] text-sky-200/85 uppercase">
            ORBITATECH // 01
          </span>
        </div>
      </div>

      {/* Floating Liquid Glass micro-chips */}
      <div className="orbital-chip liquid-glass absolute -left-2 top-[20%] hidden items-center gap-2 rounded-full px-3.5 py-2 sm:flex">
        <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
        <span className="font-mono-tech text-[10px] tracking-wide text-zinc-200">
          IA & AUTOMATION
        </span>
      </div>

      <div className="orbital-chip liquid-glass absolute -right-3 bottom-[18%] hidden items-center gap-2 rounded-full px-3.5 py-2 sm:flex">
        <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_#2563eb]" />
        <span className="font-mono-tech text-[10px] tracking-wide text-zinc-200">
          WEB · NFC · CLOUD
        </span>
      </div>
    </div>
  );
});

OrbitalSphere.displayName = 'OrbitalSphere';
