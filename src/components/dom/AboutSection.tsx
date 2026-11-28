import React from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import { TIMELINE_DATA } from '@/data/projects';

const TOOLKIT = [
  {
    group: 'Frontend & UI',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    group: 'Commerce & Product',
    items: ['D2C Checkout Flows', 'React Context / Zustand', '@dnd-kit', 'React PDF', 'Zod'],
  },
  {
    group: 'Platform & SEO',
    items: ['Cloudflare Pages', 'Vercel Edge', 'Git / GitHub', 'JSON-LD Schema', 'Core Web Vitals'],
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 bg-[#F7F6F2] text-[#111110]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Story & Toolkit */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B28] font-semibold mb-2.5">
              03 / Background
            </div>

            <h2
              id="about-heading"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111110]"
            >
              FinTech discipline meets{' '}
              <span className="font-serif italic font-normal text-[#52524C]">
                product craft.
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#52524C] leading-relaxed">
              I&apos;m currently pursuing my B.S. in Financial Technology at FAST-NUCES Karachi while
              building commercial websites, e-commerce stores, and SaaS web apps for businesses
              locally and internationally.
            </p>

            <p className="mt-3.5 text-sm sm:text-base text-[#52524C] leading-relaxed">
              Studying financial systems and market risk alongside software development keeps my
              engineering focused on what matters in production: low latency, honest UX, clean
              code, and measurable commercial utility.
            </p>

            {/* Quick Credential Badges */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white border border-[#E2DFD6]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C84B28] font-semibold mb-1">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <div className="text-sm font-semibold text-[#111110]">B.S. FinTech</div>
                <div className="text-xs text-[#73726B] mt-0.5">FAST-NUCES Karachi</div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E2DFD6]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#15803D] font-semibold mb-1">
                  <MapPin className="w-4 h-4" />
                  <span>Operations</span>
                </div>
                <div className="text-sm font-semibold text-[#111110]">Karachi, PK</div>
                <div className="text-xs text-[#73726B] mt-0.5">Remote Worldwide (UTC+5)</div>
              </div>
            </div>

            {/* Toolkit Groups */}
            <div className="mt-6 space-y-3">
              {TOOLKIT.map((cat) => (
                <div
                  key={cat.group}
                  className="p-4 rounded-xl bg-white border border-[#E2DFD6]"
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#73726B] font-semibold mb-2">
                    {cat.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-[#F7F6F2] border border-[#E2DFD6] text-xs font-mono text-[#111110]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111110] hover:text-[#C84B28] transition-colors"
              >
                <span>Read full developer profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Chronological Timeline */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2DFD6] rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#EFECE5]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#52524C] font-semibold">
                  Timeline · 2022 to 2026
                </span>
                <span className="text-xs font-mono text-[#73726B]">Verified Milestones</span>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l border-[#E2DFD6] space-y-8">
                {TIMELINE_DATA.map((item, idx) => (
                  <div key={item.id} className="relative">
                    {/* Timeline Node Dot */}
                    <span
                      className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-3 h-3 rounded-full border-2 border-white ${
                        idx === 0 ? 'bg-[#C84B28]' : 'bg-[#111110]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="px-2.5 py-0.5 rounded bg-[#F7F6F2] border border-[#E2DFD6] text-xs font-mono font-bold text-[#111110]">
                        {item.year}
                      </span>
                      <span className="text-xs font-mono text-[#73726B]">{item.period}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#111110] tracking-tight">
                      {item.title}
                    </h3>
                    <div className="text-sm font-medium text-[#C84B28] mt-0.5 mb-3">
                      {item.organization}
                    </div>

                    <ul className="space-y-2 m-0 p-0 list-none">
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="text-sm text-[#52524C] leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="text-[#9F9C91] select-none shrink-0">—</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
