'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, MessageSquare, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '/work', homeHref: '/#work' },
  { id: 'packages', label: 'Packages', href: '/services#packages', homeHref: '/#packages' },
  { id: 'services', label: 'Services', href: '/services', homeHref: '/#services' },
  { id: 'about', label: 'About', href: '/about', homeHref: '/#about' },
  { id: 'contact', label: 'Contact', href: '/contact', homeHref: '/#contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [pktTime, setPktTime] = useState<string>('PKT');
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [thumbStyle, setThumbStyle] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navPillRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Live PKT time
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

  // Scroll-spy for home sections so the Liquid Glass lens tracks reading position
  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return;

    const sectionIds = ['hero', 'work', 'packages', 'services', 'about', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          const id = visible[0].target.id;
          setActiveSection(id === 'hero' ? null : id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Determine current active nav link id
  const routeActiveId = !isHome
    ? NAV_LINKS.find(
        (item) => pathname === item.href || pathname.startsWith(`${item.href.split('#')[0]}/`)
      )?.id || null
    : activeSection;

  const targetId = hoveredId ?? routeActiveId;

  const updateThumb = useCallback(() => {
    const targetEl = targetId ? itemRefs.current[targetId] : null;
    if (!targetEl || targetEl.offsetWidth === 0) {
      setThumbStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setThumbStyle({
      left: targetEl.offsetLeft,
      width: targetEl.offsetWidth,
      visible: true,
    });
  }, [targetId]);

  useEffect(() => {
    updateThumb();
  }, [updateThumb]);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) updateThumb();
    });

    const navEl = navPillRef.current;
    const ro =
      typeof ResizeObserver !== 'undefined' && navEl ? new ResizeObserver(updateThumb) : null;
    if (ro && navEl) ro.observe(navEl);

    window.addEventListener('resize', updateThumb, { passive: true });
    return () => {
      active = false;
      ro?.disconnect();
      window.removeEventListener('resize', updateThumb);
    };
  }, [updateThumb]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    if (mobileOpen) {
      wasOpenRef.current = true;
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
      const firstLink = drawerRef.current?.querySelector<HTMLElement>('a[href], button');
      firstLink?.focus();
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 inset-x-0 z-40 h-16 bg-[#09090B]/75 [-webkit-backdrop-filter:blur(12px)_saturate(150%)] backdrop-blur-md border-b border-white/[0.09] safe-top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="site-container h-full flex items-center justify-between gap-3">
          {/* Brand Monogram & Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 sm:gap-3 text-[#F5F2EB] group shrink-0"
            aria-label="Wali Muhammad Home"
          >
            <span className="w-8 h-8 rounded-lg liquid-glass-btn text-[#F5F2EB] flex items-center justify-center font-bold text-xs tracking-tight relative transition-all duration-300 group-hover:border-[#FF6B35]/60">
              WM
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] absolute right-1 bottom-1 transition-transform group-hover:scale-125" />
            </span>
            <span className="font-semibold text-sm sm:text-base tracking-tight">
              Wali Muhammad
            </span>
          </Link>

          {/* Desktop Liquid Glass Navigation Capsule */}
          <nav
            ref={navPillRef}
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden md:flex items-center relative p-1 rounded-full liquid-glass-bar"
          >
            {/* Gliding Liquid Lens Droplet */}
            <span
              aria-hidden="true"
              className="liquid-glass-thumb pointer-events-none absolute left-0 top-1 bottom-1 rounded-full transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${thumbStyle.width}px`,
                transform: `translate3d(${thumbStyle.left}px, 0, 0)`,
                opacity: thumbStyle.visible ? 1 : 0,
              }}
            />

            {NAV_LINKS.map((item) => {
              const isTarget = targetId === item.id;
              return (
                <Link
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  href={isHome ? item.homeHref : item.href}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => {
                    if (isHome) setActiveSection(item.id);
                  }}
                  aria-current={!isHome && routeActiveId === item.id ? 'page' : undefined}
                  className={`relative z-10 inline-flex items-center justify-center whitespace-nowrap text-sm transition-colors duration-200 px-4 py-1.5 rounded-full ${
                    isTarget
                      ? 'text-[#F5F2EB] font-semibold'
                      : 'text-[#A7A49D] font-medium hover:text-[#F5F2EB]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-2 h-9 text-xs font-mono text-[#D2CFC4] px-3.5 rounded-full liquid-glass-pill">
              <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span>Karachi · {pktTime}</span>
            </span>

            <Link
              href={isHome ? '/#contact' : '/contact'}
              className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm font-semibold transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_24px_rgba(255,107,53,0.3)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_32px_rgba(255,107,53,0.5)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Liquid Glass Hamburger */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full liquid-glass-btn text-[#F5F2EB]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Liquid Glass Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#09090B]/92 [-webkit-backdrop-filter:blur(12px)_saturate(150%)] backdrop-blur-md border-t border-white/[0.12] px-5 py-6 flex flex-col justify-between overflow-y-auto overscroll-contain safe-bottom animate-fade-up"
        >
          <nav aria-label="Mobile Menu" className="space-y-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-xl font-semibold tracking-tight transition-all ${
                isHome
                  ? 'liquid-glass-pill text-[#FF814E]'
                  : 'text-[#F5F2EB] border border-white/[0.06] bg-white/[0.02]'
              }`}
            >
              <span>Home</span>
              <span className="text-xs font-mono text-[#8E8A82]">00</span>
            </Link>
            {NAV_LINKS.map((item, idx) => {
              const active =
                !isHome &&
                (pathname === item.href || pathname.startsWith(`${item.href.split('#')[0]}/`));
              return (
                <Link
                  key={item.id}
                  href={isHome ? item.homeHref : item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-xl font-semibold tracking-tight transition-all ${
                    active
                      ? 'liquid-glass-pill text-[#FF814E]'
                      : 'text-[#F5F2EB] border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-mono text-[#8E8A82]">0{idx + 1}</span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 pt-6">
            <div className="px-3.5 py-2 rounded-full liquid-glass-pill text-xs font-mono uppercase tracking-wider text-[#D2CFC4] inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span>{SITE_CONFIG.availability}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-2xl liquid-glass-btn text-sm font-medium text-[#F5F2EB]"
              >
                <MessageSquare className="w-4 h-4 text-[#10B981]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-2xl liquid-glass-btn text-sm font-medium text-[#F5F2EB]"
              >
                <Mail className="w-4 h-4 text-[#FF6B35]" />
                <span>Email</span>
              </a>
            </div>

            <Link
              href={isHome ? '/#contact' : '/contact'}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_24px_rgba(255,107,53,0.3)]"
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
