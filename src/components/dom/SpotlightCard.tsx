'use client';

import React, { useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  as?: 'div' | 'article' | 'section';
  id?: string;
  ariaLabelledBy?: string;
}

/**
 * Interactive Liquid Glass studio card.
 * Spotlight overlay is gated in CSS by @media (pointer: fine) and (hover: hover),
 * avoiding per-card useEffect/useState hydration bursts across the page.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 107, 53, 0.14)',
  as: Tag = 'div',
  id,
  ariaLabelledBy,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  };

  return (
    <Tag id={id} aria-labelledby={ariaLabelledBy} className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative h-full overflow-hidden liquid-glass rounded-2xl transition-[border-color,box-shadow] duration-200 hover:border-white/25 ${className}`}
      >
        {/* Top specular glass glint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <div
          aria-hidden="true"
          className="spotlight-overlay pointer-events-none absolute -inset-px rounded-2xl"
          style={{
            background: `radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 45%)`,
          }}
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </Tag>
  );
}

export default SpotlightCard;
