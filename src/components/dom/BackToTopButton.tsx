'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="h-9 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#FF6B35]/50 text-[#D2CFC4] hover:text-[#F5F2EB] transition-colors"
    >
      <span>Top</span>
      <ArrowUp className="w-3.5 h-3.5" />
    </button>
  );
}

export default BackToTopButton;
