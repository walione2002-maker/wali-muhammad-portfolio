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
 * Interactive dark studio glass card with zero-rerender pointer spotlight aura.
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
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  };

  const inner = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative h-full overflow-hidden studio-glass rounded-2xl transition-[border-color,transform,box-shadow] duration-300 hover:border-white/20 ${className}`}
      style={
        {
          '--spot-x': '50%',
          '--spot-y': '50%',
          '--spot-opacity': '0',
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity)',
          background: `radial-gradient(520px circle at var(--spot-x) var(--spot-y), ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );

  if (Tag === 'div') {
    return (
      <div id={id} aria-labelledby={ariaLabelledBy} className="h-full">
        {inner}
      </div>
    );
  }

  return (
    <Tag id={id} aria-labelledby={ariaLabelledBy} className="h-full">
      {inner}
    </Tag>
  );
}

export default SpotlightCard;
