import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Layers, ShoppingBag, Terminal } from 'lucide-react';
import { SERVICE_PILLARS, PROCESS_STEPS } from '@/data/projects';
import { SpotlightCard } from '@/components/dom/SpotlightCard';
import { Reveal } from '@/components/dom/Reveal';

const PILLAR_ICONS = [Layers, ShoppingBag, Terminal];

export function ProcessSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-24 relative bg-[#0C0C10]/85 text-[#F5F2EB] border-y border-white/[0.08] overflow-hidden"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-dot-bg opacity-35 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_25%,transparent_100%)]"
      />

      <div className="site-container relative z-10">
        {/* Capabilities Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B35] font-semibold mb-2.5">
                02 / Services &amp; Process
              </div>
              <h2
                id="services-heading"
                className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F5F2EB]"
              >
                What I build &amp;{' '}
                <span className="font-serif italic font-normal text-ember-shimmer">
                  how it ships.
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A7A49D] max-w-2xl leading-relaxed">
                Practical engineering focused on conversion, maintainability, and fast real-device
                performance — without agency bloat.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-white/[0.05] border border-white/15 hover:border-[#FF6B35]/60 text-sm font-medium text-[#F5F2EB] transition-colors self-start lg:self-end shrink-0"
            >
              <span>Detailed Service Breakdown</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* 3 Core Service Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Layers;
            return (
              <Reveal key={pillar.id} delay={idx * 70}>
                <SpotlightCard className="p-6 sm:p-8 flex flex-col justify-between h-full">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="inline-flex items-center gap-2.5">
                          <span className="w-10 h-10 rounded-xl bg-[#FF6B35]/12 border border-[#FF6B35]/30 text-[#FF814E] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="text-xs font-mono font-bold text-[#FF6B35] tracking-widest">
                            {pillar.number}
                          </span>
                        </span>
                        <span className="text-[11px] font-mono text-[#34D399] bg-[#10B981]/10 px-2.5 py-1 rounded-full border border-[#10B981]/25">
                          Production Ready
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F2EB] mb-3">
                        {pillar.title}
                      </h3>

                      <p className="text-sm text-[#A7A49D] leading-relaxed mb-6">
                        {pillar.summary}
                      </p>

                      <ul className="space-y-2.5 pt-5 border-t border-white/[0.08] m-0 p-0 list-none">
                        {pillar.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D2CFC4]"
                          >
                            <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-[#8E8A82] leading-snug">
                        {pillar.idealFor}
                      </span>
                      <a
                        href="#contact"
                        className="text-xs font-semibold text-[#F5F2EB] hover:text-[#FF814E] inline-flex items-center gap-1 shrink-0 transition-colors min-h-[36px]"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Connected 3-Step Delivery Pipeline */}
        <Reveal delay={120}>
          <div id="process" className="mt-10 studio-glass rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 bg-white/[0.03]">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5F2EB] font-semibold">
                3-Step Delivery Pipeline
              </span>
              <span className="text-xs font-mono text-[#A7A49D]">
                Remote-friendly · Clear milestones
              </span>
            </div>

            <div className="relative p-6 sm:p-8">
              {/* Glowing horizontal beam on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[3.1rem] left-16 right-16 h-[1px] bg-gradient-to-r from-[#FF6B35]/60 via-[#F59E0B]/50 to-[#10B981]/60"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {PROCESS_STEPS.map((step, i) => (
                  <div
                    key={step.step}
                    className="p-5 rounded-xl bg-[#09090C]/85 border border-white/[0.08] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold border ${
                            i === 0
                              ? 'bg-[#FF6B35]/15 border-[#FF6B35]/45 text-[#FF814E]'
                              : i === 1
                                ? 'bg-[#F59E0B]/15 border-[#F59E0B]/45 text-[#FBBF24]'
                                : 'bg-[#10B981]/15 border-[#10B981]/45 text-[#34D399]'
                          }`}
                        >
                          {step.step}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#A7A49D] font-semibold">
                          {step.phase}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-[#F5F2EB] mb-2">{step.title}</h4>
                      <p className="text-sm text-[#A7A49D] leading-relaxed">{step.description}</p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/[0.08] text-xs font-mono text-[#8E8A82]">
                      Output:{' '}
                      <span className="text-[#F5F2EB] font-medium">{step.deliverable}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ProcessSection;
