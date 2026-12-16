'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { PROJECTS } from '@/data/projects';
import { BrandMark } from '@/components/dom/BrandMark';

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070709] text-[#F5F2EB] border-t border-white/[0.08] safe-bottom">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF6B35]/40 to-transparent"
      />
      <div className="site-container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/[0.08]">
          {/* Identity */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#F5F2EB] group">
              <BrandMark className="w-7 h-[21px] text-[#F5F2EB] transition-colors duration-300 group-hover:text-[#FF6B35]" />
              <span className="font-semibold text-base tracking-tight">Wali Muhammad</span>
            </Link>
            <p className="mt-3 text-sm text-[#8E8A82] max-w-sm leading-relaxed">
              Full-Stack Web Developer &amp; FinTech undergraduate at FAST-NUCES Karachi.
              Engineering fast Next.js storefronts, SaaS tools, and commercial platforms.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A82] mb-3.5">
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm m-0 p-0 list-none">
              <li>
                <Link href="/" className="text-[#D2CFC4] hover:text-[#FF814E] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#D2CFC4] hover:text-[#FF814E] transition-colors">
                  Work &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[#D2CFC4] hover:text-[#FF814E] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#D2CFC4] hover:text-[#FF814E] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#D2CFC4] hover:text-[#FF814E] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Case Studies */}
          <div className="lg:col-span-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A82] mb-3.5">
              Featured Deployments
            </div>
            <ul className="space-y-2.5 text-sm m-0 p-0 list-none">
              {PROJECTS.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/work/${p.id}`}
                    className="text-[#D2CFC4] hover:text-[#FF814E] transition-colors"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8E8A82]">
          <p>© {new Date().getFullYear()} Wali Muhammad · Karachi, Pakistan</p>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#A7A49D] hover:text-[#F5F2EB] hover:border-white/20 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#A7A49D] hover:text-[#F5F2EB] hover:border-white/20 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#FF6B35]/50 text-[#D2CFC4] hover:text-[#F5F2EB] transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
