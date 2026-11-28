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

      <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111110]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-4">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 text-xs font-mono text-[#73726B] flex items-center gap-2"
            >
              <Link href="/" className="hover:text-[#111110] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#C84B28] font-medium">About</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2DFD6] pb-8">
              <div>
                <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111110]">
                  Wali{' '}
                  <span className="font-serif italic font-normal text-[#C84B28]">
                    Muhammad.
                  </span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#52524C] max-w-2xl leading-relaxed">
                  Full-Stack Web Developer &amp; B.S. Financial Technology student at FAST-NUCES
                  Karachi — combining software architecture with commercial clarity.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-sm font-medium transition-colors self-start lg:self-end shrink-0"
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
