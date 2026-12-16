'use client';

import React from 'react';
import { ArrowUpRight, Check, Sparkles, ShieldCheck, X } from 'lucide-react';
import { PRICING_PACKAGES, COMPARISON_ROWS } from '@/data/pricing';
import { SpotlightCard } from '@/components/dom/SpotlightCard';
import { Reveal } from '@/components/dom/Reveal';
import { type PricingPackage } from '@/types';

export function PricingSection({ isSubpage = false }: { isSubpage?: boolean }) {
  const handleSelectPackage = (pkg: PricingPackage) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('select-package', {
          detail: {
            scope: pkg.inquiryScope,
            budget: pkg.inquiryBudget,
            packageName: pkg.name,
          },
        })
      );
    }

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else if (isSubpage) {
      window.location.href = `/contact?scope=${encodeURIComponent(pkg.inquiryScope)}&budget=${encodeURIComponent(pkg.inquiryBudget)}`;
    }
  };

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="py-16 sm:py-24 relative text-[#F5F2EB] border-t border-white/[0.08]"
    >
      <div className="site-container">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/30 text-xs font-mono uppercase tracking-[0.14em] text-[#FF814E] font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Limited-Time Offer · All Packages 50% Off</span>
              </div>

              <h2
                id="packages-heading"
                className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F5F2EB]"
              >
                Transparent deals,{' '}
                <span className="font-serif italic font-normal text-ember-shimmer">
                  studio-grade engineering.
                </span>
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#A7A49D] max-w-2xl leading-relaxed">
                US agencies charge $10,000+ for custom Next.js builds while template shops sell
                bloated WordPress themes. Get custom code, full ownership, and 50% off launch rates.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-[#D2CFC4] self-start lg:self-end shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>100% Source Ownership · Zero Hidden Monthly Fees</span>
            </div>
          </div>
        </Reveal>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isPopular = Boolean(pkg.popular);
            return (
              <Reveal key={pkg.id} delay={idx * 70}>
                <div
                  className={`h-full rounded-2xl p-[1px] ${
                    isPopular
                      ? 'bg-gradient-to-b from-[#FF6B35] via-[#F59E0B]/50 to-white/10 shadow-[0_24px_60px_rgba(255,107,53,0.16)]'
                      : 'bg-transparent'
                  }`}
                >
                  <SpotlightCard
                    className={`h-full p-6 sm:p-8 flex flex-col justify-between ${
                      isPopular
                        ? '!border-transparent bg-gradient-to-b from-[#1A1614] to-[#101014]'
                        : ''
                    }`}
                    spotlightColor={
                      isPopular
                        ? 'rgba(255, 107, 53, 0.2)'
                        : 'rgba(255, 107, 53, 0.12)'
                    }
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        {/* Top Badge + Delivery */}
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span
                            className={`text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md font-bold ${
                              isPopular
                                ? 'bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B]'
                                : 'bg-white/[0.06] text-[#FF814E] border border-white/10'
                            }`}
                          >
                            {pkg.badge}
                          </span>
                          <span className="text-xs font-mono text-[#8E8A82]">
                            {pkg.deliveryTime}
                          </span>
                        </div>

                        {/* Package Name & Tagline */}
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F2EB]">
                          {pkg.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A7A49D]">
                          {pkg.tagline}
                        </p>

                        {/* Pricing Display: Clear High-Contrast Strikethrough + 50% Off */}
                        <div className="mt-6 pt-5 border-t border-white/[0.08]">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="line-through text-[#8E8A82]">
                              Standard: {pkg.standardPrice}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-[#34D399] font-bold">
                              SAVE 50%
                            </span>
                          </div>

                          <div className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F2EB]">
                            {pkg.discountedPrice}
                          </div>
                        </div>

                        {/* Feature List */}
                        <ul className="mt-6 pt-5 border-t border-white/[0.08] space-y-3 m-0 p-0 list-none">
                          {pkg.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-sm leading-snug"
                            >
                              <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#34D399]" />
                              <span className="text-[#D2CFC4]">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bonuses & CTA */}
                      <div className="mt-7 pt-5 border-t border-white/[0.08]">
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {pkg.bonuses.map((bonus) => (
                            <span
                              key={bonus}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-[#D2CFC4] border border-white/[0.08]"
                            >
                              + {bonus}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectPackage(pkg)}
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full text-sm font-bold transition-all ${
                            isPopular
                              ? 'bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 shadow-[0_0_28px_rgba(255,107,53,0.35)]'
                              : 'bg-[#F5F2EB] hover:bg-[#FF6B35] text-[#09090B]'
                          }`}
                        >
                          <span>Claim 50% Off Deal</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Sleek Glass Comparison Table */}
        <Reveal delay={120}>
          <div className="mt-10 sm:mt-12 studio-glass rounded-2xl overflow-hidden">
            <div className="px-6 py-4 bg-white/[0.03] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5F2EB] font-semibold">
                Direct Comparison · Why Businesses Switch
              </span>
              <span className="text-xs font-mono text-[#FF814E]">
                Custom Code vs. Agency Templates
              </span>
            </div>

            <div className="divide-y divide-white/[0.07]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.criterion}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-4 items-center hover:bg-white/[0.02] transition-colors"
                >
                  <div className="md:col-span-3 text-xs font-mono uppercase tracking-wider text-[#8E8A82] font-semibold">
                    {row.criterion}
                  </div>
                  <div className="md:col-span-5 text-sm font-medium text-[#F5F2EB] flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span>{row.wali}</span>
                  </div>
                  <div className="md:col-span-4 text-xs sm:text-sm text-[#8E8A82] flex items-start gap-2">
                    <X className="w-4 h-4 text-[#8E8A82]/70 shrink-0 mt-0.5" />
                    <span>{row.agencies}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PricingSection;
