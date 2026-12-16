'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, MessageSquare, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { BrandMark } from '@/components/dom/BrandMark';

const NAV_LINKS = [
  { label: 'Work', href: '/work', homeHref: '/#work' },
  { label: 'Packages', href: '/services#packages', homeHref: '/#packages' },
  { label: 'Services', href: '/services', homeHref: '/#services' },
  { label: 'About', href: '/about', homeHref: '/#about' },
  { label: 'Contact', href: '/contact', homeHref: '/#contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pktTime, setPktTime] = useState<string>('PKT');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setPktTime(`${formatted} PKT`);
      } catch {
        setPktTime('PKT');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isHome = pathname === '/';

  return (
    <>
      <header className="sticky top-0 inset-x-0 z-40 h-16 bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.08] safe-top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="site-container h-full flex items-center justify-between gap-4">
          {/* Brand Mark & Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[#F5F2EB] group shrink-0"
            aria-label="Wali Muhammad Home"
          >
            <BrandMark className="w-7 h-[21px] text-[#F5F2EB] transition-colors duration-300 group-hover:text-[#FF6B35]" />
            <span className="font-semibold text-sm sm:text-base tracking-tight">
              Wali Muhammad
            </span>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.03] border border-white/[0.07]"
          >
            {NAV_LINKS.map((item) => {
              const active =
                !isHome && (pathname === item.href || pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.label}
                  href={isHome ? item.homeHref : item.href}
                  className={`text-sm font-medium transition-all px-3.5 py-1.5 rounded-full relative ${
                    active
                      ? 'text-[#09090B] bg-[#F5F2EB] font-semibold'
                      : 'text-[#A7A49D] hover:text-[#F5F2EB] hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-[#A7A49D] px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span>Karachi · {pktTime}</span>
            </span>

            <Link
              href={isHome ? '/#contact' : '/contact'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm font-semibold transition-all shadow-[0_0_24px_rgba(255,107,53,0.3)] hover:shadow-[0_0_32px_rgba(255,107,53,0.5)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/15 bg-white/[0.05] text-[#F5F2EB] hover:border-[#FF6B35]/60 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer (Sibling outside header so backdrop-blur never traps fixed positioning) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#09090B]/98 backdrop-blur-2xl border-t border-white/[0.08] px-6 py-7 flex flex-col justify-between overflow-y-auto safe-bottom animate-fade-up"
        >
          <nav aria-label="Mobile Menu" className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between py-3.5 text-2xl font-semibold tracking-tight border-b border-white/[0.08] ${
                isHome ? 'text-[#FF6B35]' : 'text-[#F5F2EB]'
              }`}
            >
              <span>Home</span>
              <span className="text-xs font-mono text-[#8E8A82]">00</span>
            </Link>
            {NAV_LINKS.map((item, idx) => {
              const active =
                !isHome && (pathname === item.href || pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.label}
                  href={isHome ? item.homeHref : item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-2xl font-semibold tracking-tight border-b border-white/[0.08] ${
                    active ? 'text-[#FF6B35]' : 'text-[#F5F2EB]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-mono text-[#8E8A82]">0{idx + 1}</span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 pt-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#A7A49D] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span>{SITE_CONFIG.availability}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-[#F5F2EB]"
              >
                <MessageSquare className="w-4 h-4 text-[#10B981]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-[#F5F2EB]"
              >
                <Mail className="w-4 h-4 text-[#FF6B35]" />
                <span>Email</span>
              </a>
            </div>

            <Link
              href={isHome ? '/#contact' : '/contact'}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] text-sm font-bold shadow-[0_0_24px_rgba(255,107,53,0.3)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
