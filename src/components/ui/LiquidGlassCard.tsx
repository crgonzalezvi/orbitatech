import React, { useRef, useState } from 'react';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'dark' | 'light';
  spotlight?: boolean;
  interactive?: boolean;
}

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  className = '',
  variant = 'dark',
  spotlight = true,
  interactive = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!spotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    if (!spotlight) return;
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const baseClass =
    variant === 'light'
      ? 'liquid-glass-light'
      : `liquid-glass ${interactive ? 'liquid-glass-interactive' : ''}`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseClass} overflow-hidden ${className}`}
    >
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-500"
          style={{
            opacity: coords.active ? 1 : 0,
            background:
              variant === 'light'
                ? `radial-gradient(520px circle at ${coords.x}% ${coords.y}%, rgba(37, 99, 235, 0.11), transparent 60%)`
                : `radial-gradient(520px circle at ${coords.x}% ${coords.y}%, rgba(56, 189, 248, 0.16), rgba(37, 99, 235, 0.05) 38%, transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-[3] h-full">{children}</div>
    </div>
  );
};
