'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, Sparkles, MessageSquare, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

/**
 * Floating iOS/Android bottom Liquid Glass quick dock.
 * Auto-hides when the Contact section is visible in viewport so it never overlaps form actions.
 */
export function MobileLiquidDock() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHidden(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-30 pointer-events-none px-3 transition-all duration-300 ${
        hidden ? 'translate-y-24 opacity-0' : 'translate-y-0 opacity-100'
      }`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))' }}
    >
      <nav
        aria-label="Mobile Quick Dock"
        className="pointer-events-auto mx-auto max-w-md liquid-glass-bar rounded-full p-1.5 grid grid-cols-4 gap-1"
      >
        <Link
          href={isHome ? '/#work' : '/work'}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-full text-[10px] font-medium text-[#F5F2EB] hover:bg-white/10 active:scale-95 transition-all"
        >
          <Briefcase className="w-4 h-4 text-[#FF814E]" />
          <span>Work</span>
        </Link>

        <Link
          href={isHome ? '/#packages' : '/services#packages'}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-full text-[10px] font-medium text-[#F5F2EB] hover:bg-white/10 active:scale-95 transition-all"
        >
          <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          <span>50% Off</span>
        </Link>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-full text-[10px] font-medium text-[#F5F2EB] hover:bg-white/10 active:scale-95 transition-all"
        >
          <MessageSquare className="w-4 h-4 text-[#34D399]" />
          <span>WhatsApp</span>
        </a>

        <Link
          href={isHome ? '/#contact' : '/contact'}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] rounded-full text-[10px] font-bold bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] active:scale-95 transition-all shadow-[0_0_16px_rgba(255,107,53,0.35)]"
        >
          <Mail className="w-4 h-4" />
          <span>Hire Me</span>
        </Link>
      </nav>
    </div>
  );
}

export default MobileLiquidDock;
