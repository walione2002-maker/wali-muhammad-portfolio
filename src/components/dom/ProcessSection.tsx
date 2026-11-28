import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_PILLARS, PROCESS_STEPS } from '@/data/projects';

export function ProcessSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-24 bg-[#EFECE5] text-[#111110] border-y border-[#E2DFD6]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Capabilities Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B28] font-semibold mb-2.5">
              02 / Services &amp; Process
            </div>
            <h2
              id="services-heading"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111110]"
            >
              What I build &amp;{' '}
              <span className="font-serif italic font-normal text-[#52524C]">
                how it ships.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#52524C] max-w-2xl leading-relaxed">
              Practical engineering focused on conversion, maintainability, and fast real-device
              performance — without unnecessary complexity.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-white border border-[#D8D4CA] hover:border-[#111110] text-sm font-medium text-[#111110] transition-colors self-start lg:self-end shrink-0"
          >
            <span>Detailed Service Breakdown</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Core Service Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white border border-[#E2DFD6] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_4px_16px_rgba(17,17,16,0.02)]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-bold text-[#C84B28] tracking-widest">
                    SERVICE {pillar.number}
                  </span>
                  <span className="text-[11px] font-mono text-[#73726B] bg-[#F7F6F2] px-2.5 py-1 rounded border border-[#E2DFD6]">
                    Production Ready
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111110] mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#52524C] leading-relaxed mb-6">
                  {pillar.summary}
                </p>

                <ul className="space-y-2.5 pt-5 border-t border-[#EFECE5] m-0 p-0 list-none">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111110]"
                    >
                      <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-4 border-t border-[#EFECE5] flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-[#73726B] leading-snug">
                  {pillar.idealFor}
                </span>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-[#111110] hover:text-[#C84B28] inline-flex items-center gap-1 shrink-0 transition-colors min-h-[36px]"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Step Delivery Process Strip */}
        <div
          id="process"
          className="mt-10 bg-white border border-[#E2DFD6] rounded-2xl overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-[#EFECE5] flex flex-wrap items-center justify-between gap-2 bg-[#F7F6F2]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#52524C] font-semibold">
              3-Step Delivery Process
            </span>
            <span className="text-xs font-mono text-[#73726B]">
              Remote-friendly · Clear milestones
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EFECE5]">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-[#D8D4CA] font-mono">
                      {step.step}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#C84B28] font-semibold">
                      {step.phase}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[#111110] mb-2">{step.title}</h4>
                  <p className="text-sm text-[#52524C] leading-relaxed">{step.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#EFECE5] text-xs font-mono text-[#73726B]">
                  Output: <span className="text-[#111110] font-medium">{step.deliverable}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
