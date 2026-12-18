import React from 'react';

/**
 * Pure static CSS background pointing at /constellation.svg.
 * Zero client JS, zero inline SVG bloat inside RSC payloads, zero <canvas> VRAM.
 */
export function AmbientCanvas() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85 bg-[url('/constellation.svg')] bg-cover bg-center bg-no-repeat"
    />
  );
}

export default AmbientCanvas;
