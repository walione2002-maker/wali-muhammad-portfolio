'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  RefreshCw,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { PROJECT_SUMMARIES } from '@/data/projects-summary';
import { SITE_CONFIG } from '@/lib/constants';
import { ProjectPicture } from '@/components/dom/ProjectPicture';

const FEATURED_PREVIEW_IDS = [
  'zelvyn-flagship',
  'corpassion-events',
  'resume-australia',
  'amirs-kalonji-oil',
];

const FLIP_DISCIPLINES = [
  { label: 'D2C E-Commerce Storefronts', tag: 'ZERO MONTHLY SHOPIFY TAX' },
  { label: 'Next.js & TypeScript SaaS', tag: 'VECTOR PDF · INTERACTIVE UI' },
  { label: 'High-Speed Brand Flagships', tag: 'SUB-SECOND EDGE DELIVERY' },
  { label: 'FinTech & Quantitative Tools', tag: 'FAST-NUCES ENGINEERING' },
];

const HERO_METRICS = [
  { icon: Globe, value: '7 Live Sites', label: 'Production Vercel & edge builds' },
  { icon: Cpu, value: 'Next.js & TS', label: 'Zero bloat static exports' },
  { icon: TrendingUp, value: 'FAST-NUCES', label: 'B.S. FinTech · Karachi, PK' },
  { icon: Zap, value: '< 24 Hours', label: 'Direct WhatsApp & email reply' },
];

export function HeroSection() {
  const previewProjects = PROJECT_SUMMARIES.filter((p) => FEATURED_PREVIEW_IDS.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const monitorRef = useRef<HTMLDivElement>(null);

  const activePreview = previewProjects[activeIndex] || previewProjects[0];
  const currentDiscipline = FLIP_DISCIPLINES[roleIndex] || FLIP_DISCIPLINES[0];

  const handleSelectPreview = (idx: number) => {
    if (idx === activeIndex) return;
    setHasSwitched(true);
    setActiveIndex(idx);
  };

  const prefetchPreview = (imageSlug: string) => {
    if (typeof document === 'undefined') return;
    const href = `/projects/opt/${imageSlug}-960.avif`;
    if (document.querySelector(`link[data-prefetch-preview="${imageSlug}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'image';
    link.type = 'image/avif';
    link.href = href;
    link.dataset.prefetchPreview = imageSlug;
    document.head.appendChild(link);
  };

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % FLIP_DISCIPLINES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleMonitorMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ((navigator.hardwareConcurrency || 4) <= 4) return;
    const el = monitorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handleMonitorLeave = () => {
    const el = monitorRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden pt-7 sm:pt-14 lg:pt-16 pb-10 sm:pb-16 lg:min-h-[calc(100svh-4rem)] lg:flex lg:flex-col lg:justify-between border-b border-white/[0.08]"
    >
      {/* Subtle architectural grid with radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-bg opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_35%,transparent_100%)]"
      />

      <div className="site-container relative z-10 lg:my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* Left Column: Kinetic Positioning & Primary Actions */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start">
            {/* Liquid Glass Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full liquid-glass-pill text-[11px] sm:text-xs font-mono text-[#F5F2EB] mb-5 sm:mb-6 max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span className="truncate">Available for Projects · Remote Worldwide</span>
            </div>

            <h1 className="text-[clamp(2.15rem,6vw,4.65rem)] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#F5F2EB]">
              Engineering fast{' '}
              <span className="font-serif italic font-normal text-ember-shimmer">
                commercial digital
              </span>{' '}
              products.
            </h1>

            {/* Liquid Glass Split-Flap Discipline Ticker */}
            <button
              type="button"
              onClick={() => setRoleIndex((prev) => (prev + 1) % FLIP_DISCIPLINES.length)}
              className="mt-4 sm:mt-5 group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl liquid-glass-pill hover:border-[#FF6B35]/50 transition-all text-left perspective-1000 max-w-full min-h-[48px]"
              aria-label="Cycle core engineering specialization"
            >
              <span className="px-2 py-0.5 rounded-md bg-[#FF6B35]/15 border border-[#FF6B35]/35 text-[10px] font-mono font-bold text-[#FF814E] shrink-0">
                0{roleIndex + 1}/0{FLIP_DISCIPLINES.length}
              </span>
              <span key={currentDiscipline.label} aria-live="off" className="animate-flap min-w-0">
                <span className="block text-sm sm:text-base font-semibold text-[#F5F2EB] truncate">
                  {currentDiscipline.label}
                </span>
                <span className="block text-[10px] font-mono tracking-wider text-[#A7A49D] uppercase truncate">
                  {currentDiscipline.tag}
                </span>
              </span>
              <RefreshCw className="w-3.5 h-3.5 text-[#A7A49D] group-hover:text-[#FF6B35] group-hover:rotate-90 transition-all shrink-0 ml-1" />
            </button>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#A7A49D] max-w-2xl leading-relaxed">
              I&apos;m <strong className="font-semibold text-[#F5F2EB]">Wali Muhammad</strong> — a
              full-stack web engineer &amp; FinTech undergraduate at{' '}
              <strong className="font-semibold text-[#F5F2EB]">FAST-NUCES Karachi</strong>. I
              craft bespoke Next.js storefronts, SaaS tools, and brand flagships engineered for
              speed, visual craft, and conversion.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm sm:text-base font-bold transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_30px_rgba(255,107,53,0.35)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_0_40px_rgba(255,107,53,0.55)] w-full sm:w-auto"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full liquid-glass-btn text-[#F5F2EB] text-sm sm:text-base font-medium w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2.5 pt-1 sm:pt-0">
                <a
                  href="#packages"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full liquid-glass-pill text-xs sm:text-sm font-mono text-[#FFB347] hover:border-[#FF6B35]/50 font-semibold transition-colors"
                >
                  <span>50% Off Deals</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] text-sm font-mono text-[#A7A49D] hover:text-[#F5F2EB] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Liquid Glass Studio Display */}
          <div className="lg:col-span-6 xl:col-span-5 w-full relative">
            {/* Zero-blur static radial ambient backlight (no expensive filter:blur on GPU) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.22)_0%,rgba(245,158,11,0.08)_45%,transparent_72%)]"
            />

            <div
              ref={monitorRef}
              onMouseMove={handleMonitorMove}
              onMouseLeave={handleMonitorLeave}
              className="relative liquid-glass rounded-2xl p-3.5 sm:p-5 transition-transform duration-300 ease-out will-change-transform"
            >
              {/* Top specular glass glint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />

              {/* Top Monitor Telemetry Bar */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.1]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B35] shadow-[0_0_8px_rgba(255,107,53,0.7)]" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#D2CFC4] font-semibold">
                    Live Production Deck
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#34D399] font-medium px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  <span>200 OK · Edge</span>
                </span>
              </div>

              {/* Liquid Glass Project Switcher Capsule */}
              <div
                role="tablist"
                aria-label="Featured live website previews"
                className="relative grid grid-cols-4 gap-1 p-1 liquid-glass-pill rounded-full mb-3.5"
              >
                {previewProjects.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  const shortLabel =
                    proj.id === 'zelvyn-flagship'
                      ? 'ZELVYN'
                      : proj.id === 'corpassion-events'
                        ? 'Corpassion'
                        : proj.id === 'resume-australia'
                          ? 'Resume AU'
                          : 'Kalonji';
                  return (
                    <button
                      key={proj.id}
                      id={`hero-tab-${proj.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="hero-preview-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleSelectPreview(idx)}
                      onPointerEnter={() => prefetchPreview(proj.imageSlug)}
                      onFocus={() => prefetchPreview(proj.imageSlug)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          handleSelectPreview((idx + 1) % previewProjects.length);
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          handleSelectPreview((idx - 1 + previewProjects.length) % previewProjects.length);
                        }
                      }}
                      className={`inline-flex items-center justify-center min-w-0 py-1.5 px-1.5 rounded-full text-[11px] sm:text-xs transition-all min-h-[38px] ${
                        isActive
                          ? 'liquid-glass-thumb text-[#F5F2EB] font-semibold'
                          : 'border border-transparent text-[#A7A49D] font-medium hover:text-[#F5F2EB]'
                      }`}
                    >
                      <span className="truncate">{shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Recessed Dark Studio Screen Frame */}
              <div
                id="hero-preview-panel"
                role="tabpanel"
                aria-labelledby={`hero-tab-${activePreview.id}`}
                className="rounded-xl overflow-hidden bg-[#09090B]/90 border border-white/15 p-1.5 shadow-inner"
              >
                <Link
                  href={`/work/${activePreview.id}`}
                  className="block relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#0E0E12] group"
                >
                  <ProjectPicture
                    key={activePreview.id}
                    imageSlug={activePreview.imageSlug}
                    alt={`${activePreview.title} live website screenshot`}
                    priority={activeIndex === 0 && !hasSwitched}
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                      hasSwitched ? 'animate-fade-up' : ''
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/30 via-transparent to-white/[0.04]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full liquid-glass-pill text-[10px] font-mono text-[#F5F2EB] opacity-95 group-hover:opacity-100 transition-opacity">
                    View Case Study →
                  </span>
                </Link>
              </div>

              {/* Active Project Footer */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base text-[#F5F2EB] truncate">
                    {activePreview.title}
                  </div>
                  <div className="text-xs font-mono text-[#8E8A82] truncate mt-0.5">
                    {activePreview.displayUrl}
                  </div>
                </div>

                <a
                  href={activePreview.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full liquid-glass-btn text-[#F5F2EB] hover:text-[#FF814E] text-xs font-semibold shrink-0 min-h-[40px]"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Snapshot Metadata */}
              <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#A7A49D]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B35]" />
                  <span>{activePreview.category}</span>
                </span>
                <span className="text-[#8E8A82]">{activePreview.year} · Static &amp; Edge Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Liquid Glass Telemetry Strip */}
        <div className="mt-8 sm:mt-14 pt-6 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {HERO_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.value}
                className="p-3.5 sm:p-4 rounded-2xl liquid-glass hover:border-white/25 transition-all flex items-start gap-2.5 sm:gap-3"
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FF6B35]/15 border border-[#FF6B35]/30 text-[#FF814E] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm sm:text-lg font-bold tracking-tight text-[#F5F2EB] truncate">
                    {metric.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#A7A49D] mt-0.5 leading-snug">
                    {metric.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
