import React from 'react';

interface OrbitaLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export const OrbitaLogo: React.FC<OrbitaLogoProps> = ({
  className = '',
  showSubtext = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex h-8 w-8 items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbitaRingGrad" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="52%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <radialGradient id="orbitaCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="14" fill="url(#orbitaCore)" />
          <circle
            cx="20"
            cy="20"
            r="8.5"
            stroke="url(#orbitaRingGrad)"
            strokeWidth="1.75"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="16.5"
            ry="6.6"
            transform="rotate(-24 20 20)"
            stroke="url(#orbitaRingGrad)"
            strokeWidth="1.5"
            strokeOpacity="0.9"
          />
          <circle cx="32.5" cy="14.4" r="2.2" fill="#38BDF8" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-white">
          ÓRBITA
        </span>
        {showSubtext && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-zinc-400 uppercase">
            Orbitatech
          </span>
        )}
      </div>
    </div>
  );
};
