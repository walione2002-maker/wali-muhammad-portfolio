import React from 'react';

/**
 * Single geometric vector path for Wali Muhammad's stepped ascending WM monogram.
 * Shared across UI lockups and static icon assets for consistent proportions.
 */
export const BRAND_MARK_PATH =
  'M1.9 9L5.8 24H9.26L11.81 17.05L14.07 24H17.55L22.74 9.59L25.17 19H26.76L30.23 9.52L32.7 19H36.1L32.2 4H28.74L26.37 10.46L24.7 4H21.25L15.88 18.91L12.66 9H11.24L7.77 18.48L5.3 9H1.9Z';

interface BrandMarkProps {
  className?: string;
  label?: string;
}

/**
 * Minimal architectural WM brand emblem that scales cleanly from 16px favicons to hero displays.
 */
export function BrandMark({ className = 'w-7 h-[21px]', label }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 38 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      <path d={BRAND_MARK_PATH} fill="currentColor" />
    </svg>
  );
}

export default BrandMark;
