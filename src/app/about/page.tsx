import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_URL, getBreadcrumbJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { AboutSection } from '@/components/dom/AboutSection';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = {
  title: 'About Wali Muhammad',
  description:
    'Background, FAST-NUCES FinTech studies, technical toolkit, and career timeline of Wali Muhammad — Full-Stack Web Developer in Karachi, Pakistan.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: 'About Wali Muhammad | Full-Stack Web Developer',
    description:
      'Background, FAST-NUCES FinTech studies, technical toolkit, and career timeline of Wali Muhammad.',
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="min-h-screen flex flex-col text-[#F5F2EB]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <div className="site-container pt-10 sm:pt-14 pb-4">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 text-xs font-mono text-[#8E8A82] flex items-center gap-2"
            >
              <Link href="/" className="hover:text-[#F5F2EB] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#FF6B35] font-medium">About</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
              <div>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F5F2EB]">
                  Wali{' '}
                  <span className="font-serif italic font-normal text-ember-shimmer">
                    Muhammad.
                  </span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#A7A49D] max-w-2xl leading-relaxed">
                  Full-Stack Web Developer &amp; B.S. Financial Technology student at FAST-NUCES
                  Karachi — combining software architecture with commercial clarity.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm font-bold transition-all self-start lg:self-end shrink-0"
              >
                <span>View Shipped Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <AboutSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
