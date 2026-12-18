'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type PricingPackage } from '@/types';

interface SelectPackageButtonProps {
  pkg: Pick<PricingPackage, 'name' | 'inquiryScope' | 'inquiryBudget' | 'popular'>;
}

export function SelectPackageButton({ pkg }: SelectPackageButtonProps) {
  const router = useRouter();
  const isPopular = Boolean(pkg.popular);

  const handleSelectPackage = () => {
    window.dispatchEvent(
      new CustomEvent('select-package', {
        detail: {
          scope: pkg.inquiryScope,
          budget: pkg.inquiryBudget,
          packageName: pkg.name,
        },
      })
    );

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(
        `/contact?scope=${encodeURIComponent(pkg.inquiryScope)}&budget=${encodeURIComponent(pkg.inquiryBudget)}`
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleSelectPackage}
      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full text-sm font-bold transition-all ${
        isPopular
          ? 'bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 shadow-[0_0_28px_rgba(255,107,53,0.35)]'
          : 'bg-[#F5F2EB] hover:bg-[#FF6B35] text-[#09090B]'
      }`}
    >
      <span>Claim 50% Off Deal</span>
      <ArrowUpRight className="w-4 h-4" />
    </button>
  );
}

export default SelectPackageButton;
