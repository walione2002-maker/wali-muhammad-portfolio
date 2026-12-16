'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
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
import { PROJECTS } from '@/data/projects';
import { SITE_CONFIG } from '@/lib/constants';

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
  const previewProjects = PROJECTS.filter((p) => FEATURED_PREVIEW_IDS.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const monitorRef = useRef<HTMLDivElement>(null);

  const activePreview = previewProjects[activeIndex] || previewProjects[0];
  const currentDiscipline = FLIP_DISCIPLINES[roleIndex] || FLIP_DISCIPLINES[0];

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
    const el = monitorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`;
  };

  const handleMonitorLeave = () => {
    const el = monitorRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:min-h-[calc(100svh-4rem)] lg:flex lg:flex-col lg:justify-between border-b border-white/[0.08]"
    >
      {/* Subtle architectural grid with radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-bg opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_35%,transparent_100%)]"
      />

      <div className="site-container relative z-10 lg:my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* Left Column: Kinetic Positioning & Primary Actions */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start animate-fade-up">
            {/* Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs font-mono text-[#D2CFC4] mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span>Available for Projects · Remote Worldwide</span>
            </div>

            <h1 className="text-[2.35rem] xs:text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.65rem] font-extrabold tracking-[-0.035em] leading-[1.03] text-[#F5F2EB]">
              Engineering fast{' '}
              <span className="font-serif italic font-normal text-ember-shimmer pr-1">
                commercial digital
              </span>{' '}
              products.
            </h1>

            {/* Kinetic Split-Flap Discipline Ticker */}
            <button
              type="button"
              onClick={() => setRoleIndex((prev) => (prev + 1) % FLIP_DISCIPLINES.length)}
              className="mt-5 group inline-flex items-center gap-3 px-4 py-2.5 rounded-xl studio-glass hover:border-[#FF6B35]/50 transition-all text-left perspective-1000 max-w-full"
              aria-label="Cycle core engineering specialization"
            >
              <span className="px-2 py-0.5 rounded bg-[#FF6B35]/15 border border-[#FF6B35]/35 text-[10px] font-mono font-bold text-[#FF814E] shrink-0">
                0{roleIndex + 1}/0{FLIP_DISCIPLINES.length}
              </span>
              <span key={currentDiscipline.label} className="animate-flap min-w-0">
                <span className="block text-sm sm:text-base font-semibold text-[#F5F2EB] truncate">
                  {currentDiscipline.label}
                </span>
                <span className="block text-[10px] font-mono tracking-wider text-[#9B978E] uppercase truncate">
                  {currentDiscipline.tag}
                </span>
              </span>
              <RefreshCw className="w-3.5 h-3.5 text-[#8E8A82] group-hover:text-[#FF6B35] group-hover:rotate-90 transition-all shrink-0 ml-1" />
            </button>

            <p className="mt-5 text-base sm:text-lg text-[#A7A49D] max-w-2xl leading-relaxed">
              I&apos;m <strong className="font-semibold text-[#F5F2EB]">Wali Muhammad</strong> — a
              full-stack web engineer &amp; FinTech undergraduate at{' '}
              <strong className="font-semibold text-[#F5F2EB]">FAST-NUCES Karachi</strong>. I
              craft bespoke Next.js storefronts, SaaS tools, and brand flagships engineered for
              speed, visual craft, and conversion.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm sm:text-base font-bold transition-all shadow-[0_0_30px_rgba(255,107,53,0.35)] hover:shadow-[0_0_40px_rgba(255,107,53,0.55)] w-full sm:w-auto"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white/[0.05] border border-white/15 hover:border-white/35 hover:bg-white/[0.09] text-[#F5F2EB] text-sm sm:text-base font-medium transition-all w-full sm:w-auto backdrop-blur-md"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#packages"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/30 text-xs sm:text-sm font-mono text-[#FF814E] hover:bg-[#FF6B35]/20 font-semibold transition-colors"
              >
                <span>50% Off Deals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2.5 min-h-[44px] text-sm font-mono text-[#A7A49D] hover:text-[#F5F2EB] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D-Tilt Studio Display */}
          <div className="lg:col-span-6 xl:col-span-5 w-full relative">
            {/* Ambient studio backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#FF6B35]/25 via-[#F59E0B]/10 to-[#10B981]/15 blur-3xl opacity-75"
            />

            <div
              ref={monitorRef}
              onMouseMove={handleMonitorMove}
              onMouseLeave={handleMonitorLeave}
              className="relative studio-glass rounded-2xl p-4 sm:p-5 transition-transform duration-300 ease-out will-change-transform"
            >
              {/* Top Monitor Telemetry Bar */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#A7A49D] font-semibold">
                    Live Production Deck
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#34D399] font-medium px-2 py-0.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  <span>200 OK · Edge</span>
                </span>
              </div>

              {/* Project Switcher Pills */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-[#09090B]/80 rounded-xl mb-3.5 border border-white/[0.08]">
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
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`py-2 px-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all truncate min-h-[36px] ${
                        isActive
                          ? 'bg-[#1D1D24] text-[#F5F2EB] border border-white/15 shadow-sm font-semibold'
                          : 'text-[#8E8A82] hover:text-[#F5F2EB]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Recessed Dark Studio Screen Frame */}
              <div className="rounded-xl overflow-hidden bg-[#09090B] border border-white/10 p-1.5 shadow-inner">
                <Link
                  href={`/work/${activePreview.id}`}
                  className="block relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#0E0E12] group"
                >
                  <Image
                    key={activePreview.id}
                    src={activePreview.image}
                    alt={`${activePreview.title} live website screenshot`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] animate-fade-up"
                    unoptimized
                  />
                  {/* Subtle top screen glare & edge vignette for tone harmonization */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/30 via-transparent to-white/[0.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#09090B]/85 border border-white/15 text-[10px] font-mono text-[#F5F2EB] backdrop-blur-md opacity-90 group-hover:opacity-100 transition-opacity">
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-[#FF6B35] text-[#F5F2EB] hover:text-[#09090B] border border-white/10 hover:border-[#FF6B35] text-xs font-semibold shrink-0 transition-all min-h-[38px]"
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

        {/* Bottom Studio Telemetry Strip */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {HERO_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.value}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-[#FF6B35]/35 transition-colors flex items-start gap-3"
              >
                <span className="w-9 h-9 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/25 text-[#FF814E] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-base sm:text-lg font-bold tracking-tight text-[#F5F2EB] truncate">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[#8E8A82] mt-0.5 leading-snug">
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
