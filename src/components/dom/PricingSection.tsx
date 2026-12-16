'use client';

import React from 'react';
import { ArrowUpRight, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { PRICING_PACKAGES, COMPARISON_ROWS } from '@/data/pricing';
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
      className="py-16 sm:py-24 bg-[#F7F6F2] text-[#111110] border-t border-[#E2DFD6]"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF1ED] border border-[#F3C9BC] text-xs font-mono uppercase tracking-[0.14em] text-[#C84B28] font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Limited-Time Offer · All Packages 50% Off</span>
            </div>

            <h2
              id="packages-heading"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111110]"
            >
              Transparent deals,{' '}
              <span className="font-serif italic font-normal text-[#C84B28]">
                studio-grade engineering.
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#52524C] max-w-2xl leading-relaxed">
              US agencies charge $10,000+ for custom Next.js builds while local shops sell bloated
              WordPress themes. Get custom code, full ownership, and 50% off for a limited window.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#E2DFD6] text-xs font-mono text-[#52524C] self-start lg:self-end shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" />
            <span>100% Source Ownership · Zero Hidden Monthly Fees</span>
          </div>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.popular);
            return (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  isPopular
                    ? 'bg-[#111110] text-[#F7F6F2] border-2 border-[#C84B28] shadow-[0_20px_50px_rgba(17,17,16,0.16)]'
                    : 'bg-white text-[#111110] border border-[#E2DFD6] shadow-[0_4px_20px_rgba(17,17,16,0.03)]'
                }`}
              >
                <div>
                  {/* Top Badge + Delivery */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md font-semibold ${
                        isPopular
                          ? 'bg-[#C84B28] text-white'
                          : 'bg-[#F7F6F2] text-[#C84B28] border border-[#E2DFD6]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isPopular ? 'text-[#B8B5AC]' : 'text-[#73726B]'
                      }`}
                    >
                      {pkg.deliveryTime}
                    </span>
                  </div>

                  {/* Package Name & Tagline */}
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{pkg.name}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPopular ? 'text-[#C9C6BD]' : 'text-[#52524C]'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Pricing Display: Strikethrough Standard + 50% Off */}
                  <div
                    className={`mt-6 pt-5 border-t ${
                      isPopular ? 'border-[#272724]' : 'border-[#EFECE5]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-mono">
                      <span
                        className={`line-through ${
                          isPopular ? 'text-[#8C8980]' : 'text-[#8C8980]'
                        }`}
                      >
                        Standard: {pkg.standardPrice}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#15803D]/15 text-[#22C55E] font-semibold">
                        SAVE 50%
                      </span>
                    </div>

                    <div className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight">
                      {pkg.discountedPrice}
                    </div>
                    <div
                      className={`text-xs font-mono mt-1 ${
                        isPopular ? 'text-[#E96C49]' : 'text-[#C84B28]'
                      }`}
                    >
                      {pkg.discountNote}
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul
                    className={`mt-6 pt-5 border-t space-y-3 m-0 p-0 list-none ${
                      isPopular ? 'border-[#272724]' : 'border-[#EFECE5]'
                    }`}
                  >
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? 'text-[#22C55E]' : 'text-[#15803D]'
                          }`}
                        />
                        <span className={isPopular ? 'text-[#E8E6DF]' : 'text-[#111110]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bonuses & CTA */}
                <div className="mt-7 pt-5 border-t border-current/10">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {pkg.bonuses.map((bonus) => (
                      <span
                        key={bonus}
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-md ${
                          isPopular
                            ? 'bg-[#1D1D1A] text-[#D2CFC4] border border-[#2D2D2A]'
                            : 'bg-[#F7F6F2] text-[#52524C] border border-[#E2DFD6]'
                        }`}
                      >
                        + {bonus}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full text-sm font-semibold transition-colors ${
                      isPopular
                        ? 'bg-[#C84B28] hover:bg-[#AE3D1D] text-white'
                        : 'bg-[#111110] hover:bg-[#C84B28] text-[#F7F6F2]'
                    }`}
                  >
                    <span>Claim 50% Off Deal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Competitive Comparison Table */}
        <div className="mt-10 sm:mt-12 bg-white border border-[#E2DFD6] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 bg-[#EFECE5] border-b border-[#E2DFD6] flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#111110] font-semibold">
              Direct Comparison · Why Businesses Switch
            </span>
            <span className="text-xs font-mono text-[#52524C]">
              Custom Code vs. Typical Agency Templates
            </span>
          </div>

          <div className="divide-y divide-[#EFECE5]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-4 items-center"
              >
                <div className="md:col-span-3 text-xs font-mono uppercase tracking-wider text-[#73726B] font-semibold">
                  {row.criterion}
                </div>
                <div className="md:col-span-5 text-sm font-medium text-[#111110] flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{row.wali}</span>
                </div>
                <div className="md:col-span-4 text-xs sm:text-sm text-[#73726B]">
                  Typical Agency: {row.agencies}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
