'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, MessageSquare, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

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
    <header className="sticky top-0 inset-x-0 z-40 h-16 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E2DFD6] safe-top">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="site-container h-full flex items-center justify-between gap-4">
        {/* Brand Monogram & Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-[#111110] group shrink-0"
          aria-label="Wali Muhammad Home"
        >
          <span className="w-8 h-8 rounded-lg bg-[#111110] text-[#F7F6F2] flex items-center justify-center font-bold text-xs tracking-tight relative transition-colors group-hover:bg-[#C84B28]">
            WM
            <span className="w-1.5 h-1.5 rounded-full bg-[#C84B28] group-hover:bg-[#F7F6F2] absolute right-1 bottom-1 transition-colors" />
          </span>
          <span className="font-semibold text-sm sm:text-base tracking-tight">
            Wali Muhammad
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              !isHome && (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.label}
                href={isHome ? item.homeHref : item.href}
                className={`text-sm font-medium transition-colors py-1 relative ${
                  active
                    ? 'text-[#C84B28]'
                    : 'text-[#52524C] hover:text-[#111110]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#C84B28] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-[#52524C] px-3 py-1.5 rounded-full bg-white border border-[#E2DFD6]">
            <span className="w-2 h-2 rounded-full bg-[#15803D]" />
            <span>Karachi · PKT</span>
          </span>

          <Link
            href={isHome ? '/#contact' : '/contact'}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-sm font-medium transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-[#D8D4CA] bg-white text-[#111110] hover:border-[#111110] transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Full-Screen Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#F7F6F2] border-t border-[#E2DFD6] px-6 py-8 flex flex-col justify-between overflow-y-auto safe-bottom"
        >
          <nav aria-label="Mobile Menu" className="space-y-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block py-3.5 text-2xl font-semibold tracking-tight border-b border-[#E2DFD6] ${
                isHome ? 'text-[#C84B28]' : 'text-[#111110]'
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => {
              const active =
                !isHome && (pathname === item.href || pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.label}
                  href={isHome ? item.homeHref : item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3.5 text-2xl font-semibold tracking-tight border-b border-[#E2DFD6] ${
                    active ? 'text-[#C84B28]' : 'text-[#111110]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 pt-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#52524C] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#15803D]" />
              <span>{SITE_CONFIG.availability}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-white border border-[#D8D4CA] text-sm font-medium text-[#111110]"
              >
                <MessageSquare className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-white border border-[#D8D4CA] text-sm font-medium text-[#111110]"
              >
                <Mail className="w-4 h-4 text-[#C84B28]" />
                <span>Email</span>
              </a>
            </div>

            <Link
              href={isHome ? '/#contact' : '/contact'}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] rounded-full bg-[#111110] text-[#F7F6F2] text-sm font-semibold"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
