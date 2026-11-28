import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, getBreadcrumbJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = {
  title: 'Contact & Project Inquiries',
  description:
    'Start a project with Wali Muhammad — Full-Stack Web Developer in Karachi, Pakistan. Direct WhatsApp, email, and response within 24 hours.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Contact & Project Inquiries | Wali Muhammad',
    description:
      'Start a project with Wali Muhammad via WhatsApp or email. Sub-24h response.',
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="min-h-screen flex flex-col bg-[#111110] text-[#F7F6F2]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-10">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-mono text-[#8C8980] flex items-center gap-2"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#E96C49] font-medium">Contact</span>
            </nav>
          </div>
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
