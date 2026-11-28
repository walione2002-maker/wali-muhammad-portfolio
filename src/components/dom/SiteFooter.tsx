'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { PROJECTS } from '@/data/projects';

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111110] text-[#F7F6F2] border-t border-[#272724] safe-bottom">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[#272724]">
          {/* Identity */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 text-[#F7F6F2]">
              <span className="w-8 h-8 rounded-lg bg-[#F7F6F2] text-[#111110] flex items-center justify-center font-bold text-xs relative">
                WM
                <span className="w-1.5 h-1.5 rounded-full bg-[#C84B28] absolute right-1 bottom-1" />
              </span>
              <span className="font-semibold text-base tracking-tight">Wali Muhammad</span>
            </Link>
            <p className="mt-3 text-sm text-[#9E9B92] max-w-sm leading-relaxed">
              Full-Stack Web Developer &amp; FinTech undergraduate at FAST-NUCES Karachi.
              Engineering fast Next.js storefronts, SaaS tools, and commercial platforms.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8C8980] mb-3.5">
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm m-0 p-0 list-none">
              <li>
                <Link href="/" className="text-[#D2CFC4] hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#D2CFC4] hover:text-white transition-colors">
                  Work &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#D2CFC4] hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#D2CFC4] hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#D2CFC4] hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Case Studies */}
          <div className="lg:col-span-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8C8980] mb-3.5">
              Featured Deployments
            </div>
            <ul className="space-y-2.5 text-sm m-0 p-0 list-none">
              {PROJECTS.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/work/${p.id}`}
                    className="text-[#D2CFC4] hover:text-[#E96C49] transition-colors"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8C8980]">
          <p>© {new Date().getFullYear()} Wali Muhammad · Karachi, Pakistan</p>

          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#B8B5AC] hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#B8B5AC] hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2D2D2A] hover:border-[#52524C] text-[#D2CFC4] hover:text-white transition-colors"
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
