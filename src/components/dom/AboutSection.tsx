'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { TIMELINE_DATA } from '@/data/projects';
import { SpotlightCard } from '@/components/dom/SpotlightCard';
import { Reveal } from '@/components/dom/Reveal';
import { BrandMark } from '@/components/dom/BrandMark';

const TOOLKIT = [
  {
    id: 'frontend',
    group: 'Frontend & UI',
    summary: 'Zero-jank interfaces with editorial type and strict component systems.',
    items: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    id: 'commerce',
    group: 'Commerce & Product',
    summary: 'High-converting cart drawers, state sync, drag-and-drop & vector PDF engines.',
    items: ['D2C Checkout Flows', 'React Context / Zustand', '@dnd-kit', 'React PDF', 'Zod'],
  },
  {
    id: 'platform',
    group: 'Platform & SEO',
    summary: 'Edge-cached global delivery, structured schema graphs, and Web Vitals polish.',
    items: ['Cloudflare Pages', 'Vercel Edge', 'Git / GitHub', 'JSON-LD Schema', 'Core Web Vitals'],
  },
];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState(TOOLKIT[0].id);
  const currentGroup = TOOLKIT.find((t) => t.id === activeTab) || TOOLKIT[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 relative text-[#F5F2EB]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Story, Studio Identity Card & Interactive Toolkit */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B35] font-semibold mb-2.5">
                03 / Background
              </div>

              <h2
                id="about-heading"
                className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F5F2EB]"
              >
                FinTech discipline meets{' '}
                <span className="font-serif italic font-normal text-ember-shimmer">
                  product craft.
                </span>
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#A7A49D] leading-relaxed">
                I&apos;m currently pursuing my B.S. in Financial Technology at FAST-NUCES Karachi
                while engineering commercial websites, e-commerce stores, and SaaS web apps for
                clients locally and globally.
              </p>

              {/* Visual Studio Identity Anchor Card */}
              <SpotlightCard className="mt-6 p-5">
                <div className="flex items-center gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#F59E0B] text-[#09090B] flex items-center justify-center shadow-[0_0_24px_rgba(255,107,53,0.35)] shrink-0">
                    <BrandMark className="w-7 h-[21px] text-[#09090B]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-base font-bold text-[#F5F2EB] truncate">
                      Wali Muhammad
                    </div>
                    <div className="text-xs font-mono text-[#A7A49D] truncate">
                      Full-Stack Engineer &amp; FinTech Student
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#09090C]/80 border border-white/[0.07]">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#FF814E] font-semibold mb-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Education</span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F5F2EB]">
                      B.S. FinTech
                    </div>
                    <div className="text-[11px] text-[#8E8A82]">FAST-NUCES Karachi</div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#09090C]/80 border border-white/[0.07]">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#34D399] font-semibold mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Operations</span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F5F2EB]">
                      Karachi, PK
                    </div>
                    <div className="text-[11px] text-[#8E8A82]">Remote Worldwide (UTC+5)</div>
                  </div>
                </div>

                <div className="mt-3 px-3 py-2 rounded-lg bg-[#10B981]/10 border border-[#10B981]/25 flex items-center gap-2 text-[11px] font-mono text-[#34D399]">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Quantitative risk rigor + clean production engineering</span>
                </div>
              </SpotlightCard>

              {/* Interactive Tabbed Stack Explorer */}
              <div className="mt-5 studio-glass rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A7A49D] font-semibold">
                    <Code2 className="w-3.5 h-3.5 text-[#FF6B35]" />
                    <span>Technical Stack</span>
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Technical stack categories"
                  className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#09090C] border border-white/[0.08] mb-4"
                >
                  {TOOLKIT.map((tab) => {
                    const active = tab.id === activeTab;
                    const shortTitle =
                      tab.id === 'frontend'
                        ? 'Frontend'
                        : tab.id === 'commerce'
                          ? 'Product'
                          : 'Platform';
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium transition-all min-h-[36px] ${
                          active
                            ? 'bg-[#1D1D24] text-[#F5F2EB] border border-white/15 font-semibold'
                            : 'text-[#8E8A82] hover:text-[#F5F2EB]'
                        }`}
                      >
                        {shortTitle}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#A7A49D] mb-3 leading-relaxed">
                  {currentGroup.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {currentGroup.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-[#F5F2EB]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F2EB] hover:text-[#FF814E] transition-colors"
                >
                  <span>Read full developer profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Luminous Career Timeline */}
          <div className="lg:col-span-7">
            <Reveal delay={90}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex items-center justify-between pb-4 mb-7 border-b border-white/[0.08]">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#F5F2EB] font-semibold">
                    Timeline · 2022 to 2026
                  </span>
                  <span className="text-xs font-mono text-[#34D399]">Verified Milestones</span>
                </div>

                <div className="relative pl-6 sm:pl-8 space-y-8">
                  {/* Glowing vertical gradient timeline track */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FF6B35] via-[#F59E0B]/45 to-white/10 rounded-full"
                  />

                  {TIMELINE_DATA.map((item, idx) => (
                    <div key={item.id} className="relative group">
                      {/* Node Dot */}
                      <span
                        className={`absolute -left-[30px] sm:-left-[38px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#09090B] ${
                          idx === 0
                            ? 'bg-[#FF6B35] shadow-[0_0_14px_rgba(255,107,53,0.85)]'
                            : 'bg-[#F5F2EB]/70 group-hover:bg-[#FF6B35] transition-colors'
                        }`}
                      />

                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="px-2.5 py-0.5 rounded bg-[#FF6B35]/15 border border-[#FF6B35]/35 text-xs font-mono font-bold text-[#FF814E]">
                          {item.year}
                        </span>
                        <span className="text-xs font-mono text-[#8E8A82]">{item.period}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#F5F2EB] tracking-tight">
                        {item.title}
                      </h3>
                      <div className="text-sm font-medium text-[#A7A49D] mt-0.5 mb-3">
                        {item.organization}
                      </div>

                      <ul className="space-y-2 m-0 p-0 list-none">
                        {item.details.map((detail) => (
                          <li
                            key={detail}
                            className="text-sm text-[#A7A49D] leading-relaxed flex items-start gap-2.5"
                          >
                            <span className="text-[#FF6B35] select-none shrink-0">—</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
