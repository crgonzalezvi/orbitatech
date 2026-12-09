import React, { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

interface InkFillButtonProps {
  children: React.ReactNode;
  variant?: 'orbital' | 'glass' | 'white';
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  magnetic?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
}

export const InkFillButton: React.FC<InkFillButtonProps> = ({
  children,
  variant = 'orbital',
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  magnetic = true,
  className = '',
  onClick,
  ariaLabel,
}) => {
  const elRef = useRef<HTMLElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    const ink = inkRef.current;
    if (!el || !ink) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const xTo =
      magnetic && isFinePointer && !prefersReduced
        ? gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
        : null;
    const yTo =
      magnetic && isFinePointer && !prefersReduced
        ? gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
        : null;

    const onEnter = (e: MouseEvent) => {
      if (prefersReduced) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxDim = Math.max(rect.width, rect.height) * 2.4;

      gsap.set(ink, {
        width: maxDim,
        height: maxDim,
        left: x,
        top: y,
        xPercent: -50,
        yPercent: -50,
      });

      gsap.to(ink, {
        scale: 1,
        opacity: 1,
        duration: 0.58,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const onMove = (e: MouseEvent) => {
      if (!xTo || !yTo) return;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.25;
      xTo(relX);
      yTo(relY);
    };

    const onLeave = (e: MouseEvent) => {
      if (prefersReduced) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      gsap.to(ink, {
        left: x,
        top: y,
        scale: 0,
        opacity: 0.4,
        duration: 0.52,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });

      if (magnetic && isFinePointer) {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.75,
          ease: 'elastic.out(1, 0.45)',
          overwrite: 'auto',
        });
      }
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [magnetic]);

  const variantClasses =
    variant === 'orbital'
      ? 'ink-btn ink-btn-orbital text-white hover:text-[#030508]'
      : variant === 'white'
      ? 'ink-btn bg-white text-[#030508] hover:text-white shadow-[0_14px_34px_-12px_rgba(255,255,255,0.35)]'
      : 'ink-btn ink-btn-glass text-white hover:text-[#030508]';

  const inkFillBg =
    variant === 'orbital'
      ? 'bg-white'
      : variant === 'white'
      ? 'bg-gradient-to-tr from-[#2563EB] to-[#38BDF8]'
      : 'bg-gradient-to-tr from-white via-sky-100 to-[#38BDF8]';

  const sharedClass = `group inline-flex cursor-pointer items-center justify-center rounded-full font-medium will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80 ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span
        ref={inkRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-full z-[1] rounded-full ${inkFillBg}`}
        style={{ transform: 'translate(-50%, -50%) scale(0)' }}
      />
      <span
        ref={labelRef}
        className="relative z-[2] inline-flex items-center justify-center gap-2 transition-colors duration-300"
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${sharedClass} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {innerContent}
    </button>
  );
};
