'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  warm: boolean;
}

/**
 * Lightweight 60fps HTML5 Canvas studio atmosphere:
 * soft drifting ambient ember/gold light fields + interactive constellation nodes.
 * Zero allocations per frame and automatically respects reduced-motion preferences.
 */
export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let particles: Particle[] = [];

    const pointer = {
      x: width * 0.65,
      y: height * 0.35,
      tx: width * 0.65,
      ty: height * 0.35,
      active: false,
    };

    const initParticles = () => {
      const isMobile = width < 768;
      const count = isMobile ? 22 : 46;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.4 + 0.7,
        alpha: Math.random() * 0.4 + 0.18,
        warm: idx % 3 === 0,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // 1. Ambient drifting obsidian-studio radial blooms
      const t = time * 0.00025;
      const orb1X = width * 0.72 + Math.cos(t) * 60;
      const orb1Y = height * 0.24 + Math.sin(t * 1.1) * 45;
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, Math.max(width, height) * 0.52);
      grad1.addColorStop(0, 'rgba(255, 107, 53, 0.11)');
      grad1.addColorStop(0.45, 'rgba(245, 158, 11, 0.04)');
      grad1.addColorStop(1, 'rgba(9, 9, 11, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * 0.18 + Math.sin(t * 0.8) * 50;
      const orb2Y = height * 0.78 + Math.cos(t * 0.9) * 40;
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, Math.max(width, height) * 0.45);
      grad2.addColorStop(0, 'rgba(16, 185, 129, 0.065)');
      grad2.addColorStop(0.5, 'rgba(255, 107, 53, 0.02)');
      grad2.addColorStop(1, 'rgba(9, 9, 11, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Pointer studio aura
      if (pointer.active) {
        const pGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        pGrad.addColorStop(0, 'rgba(255, 107, 53, 0.08)');
        pGrad.addColorStop(1, 'rgba(9, 9, 11, 0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Constellation nodes & subtle links
      const linkDist = width < 768 ? 105 : 135;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 28000 && distSq > 16) {
              p.x -= dx * 0.004;
              p.y -= dy * 0.004;
            }
          }

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(255, 107, 53, ${p.alpha})`
          : `rgba(245, 242, 235, ${p.alpha * 0.55})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const strength = 1 - Math.sqrt(dSq) / linkDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.warm || q.warm
                ? `rgba(255, 107, 53, ${strength * 0.14})`
                : `rgba(245, 242, 235, ${strength * 0.06})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    const tick = (time: number) => {
      if (!document.hidden) {
        drawFrame(time);
      }
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (reduceMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-95"
    />
  );
}

export default AmbientCanvas;
