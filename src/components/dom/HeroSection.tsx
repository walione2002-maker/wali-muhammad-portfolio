'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { SITE_CONFIG } from '@/lib/constants';

const FEATURED_PREVIEW_IDS = ['zelvyn-flagship', 'corpassion-events', 'resume-australia'];

export function HeroSection() {
  const previewProjects = PROJECTS.filter((p) => FEATURED_PREVIEW_IDS.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);
  const activePreview = previewProjects[activeIndex] || previewProjects[0];

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="bg-[#F7F6F2] text-[#111110] pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:min-h-[calc(100svh-4rem)] lg:flex lg:flex-col lg:justify-between border-b border-[#E2DFD6]"
    >
      <div className="site-container lg:my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Clear Positioning & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DFD6] text-[11px] sm:text-xs font-mono text-[#52524C] mb-6 max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#15803D] shrink-0" />
              <span className="truncate">Available for projects · Remote Worldwide</span>
            </div>

            <h1 className="text-[2.35rem] xs:text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#111110]">
              Full-Stack Web Developer building fast{' '}
              <span className="font-serif italic font-normal text-[#C84B28]">
                commercial digital products.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#52524C] max-w-2xl leading-relaxed">
              I&apos;m <strong className="font-semibold text-[#111110]">Wali Muhammad</strong> — a
              web engineer and FinTech undergraduate at{' '}
              <strong className="font-semibold text-[#111110]">FAST-NUCES Karachi</strong>. I
              design and ship Next.js e-commerce storefronts, SaaS tools, and commercial websites
              engineered for speed, mobile polish, and conversion.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-sm sm:text-base font-medium transition-colors w-full sm:w-auto"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white border border-[#D8D4CA] hover:border-[#111110] text-[#111110] text-sm sm:text-base font-medium transition-colors w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#packages"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] text-sm font-mono text-[#C84B28] hover:text-[#111110] font-semibold transition-colors"
              >
                <span>50% Off Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 min-h-[44px] text-sm font-mono text-[#52524C] hover:text-[#C84B28] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Live Deployment Showcase Dossier */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white border border-[#E2DFD6] rounded-2xl p-4 sm:p-5 shadow-[0_14px_40px_rgba(17,17,16,0.06)]">
              {/* Top Switcher Bar */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#EFECE5]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#52524C] font-semibold">
                  Live Production Preview
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#15803D] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                  <span>200 OK · Live</span>
                </span>
              </div>

              {/* Quick Project Switcher Tabs */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F7F6F2] rounded-xl mb-3.5 border border-[#E2DFD6]">
                {previewProjects.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  const shortLabel =
                    proj.id === 'zelvyn-flagship'
                      ? 'ZELVYN'
                      : proj.id === 'corpassion-events'
                        ? 'Corpassion'
                        : 'Resume AU';
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`py-2 px-2 rounded-lg text-xs font-medium transition-all truncate min-h-[36px] ${
                        isActive
                          ? 'bg-white text-[#111110] shadow-sm border border-[#E2DFD6] font-semibold'
                          : 'text-[#52524C] hover:text-[#111110]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Screenshot Window */}
              <Link
                href={`/work/${activePreview.id}`}
                className="block relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E2DFD6] bg-[#EFECE5] group"
              >
                <Image
                  src={activePreview.image}
                  alt={`${activePreview.title} live website screenshot`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  unoptimized
                />
              </Link>

              {/* Active Project Footer */}
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-sm sm:text-base text-[#111110] truncate">
                    {activePreview.title}
                  </div>
                  <div className="text-xs font-mono text-[#73726B] truncate mt-0.5">
                    {activePreview.displayUrl}
                  </div>
                </div>

                <a
                  href={activePreview.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F7F6F2] hover:bg-[#111110] text-[#111110] hover:text-[#F7F6F2] border border-[#E2DFD6] text-xs font-medium shrink-0 transition-colors min-h-[38px]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Verified Snapshot Points */}
              <div className="mt-4 pt-3.5 border-t border-[#EFECE5] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#52524C]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C84B28]" />
                  <span>{activePreview.category}</span>
                </span>
                <span>{activePreview.year} · Static &amp; Edge Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Summary Metrics Bar */}
        <div className="mt-12 sm:mt-14 pt-7 border-t border-[#E2DFD6] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#111110]">
              7 Live Sites
            </div>
            <div className="text-xs sm:text-sm text-[#52524C] mt-0.5">
              Production Vercel &amp; edge builds
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#111110]">
              Next.js &amp; TS
            </div>
            <div className="text-xs sm:text-sm text-[#52524C] mt-0.5">
              Strict types, fast static exports
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#111110]">
              FAST-NUCES
            </div>
            <div className="text-xs sm:text-sm text-[#52524C] mt-0.5">
              B.S. FinTech · Karachi, PK
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#111110]">
              &lt; 24 Hours
            </div>
            <div className="text-xs sm:text-sm text-[#52524C] mt-0.5">
              Direct WhatsApp &amp; email reply
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
