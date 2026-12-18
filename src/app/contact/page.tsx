import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact & Project Inquiry',
  ogTitle: 'Hire Wali Muhammad — Start a Web Project',
  description:
    'Looking to build a fast business website, D2C online store, or custom web app? Message Wali Muhammad on WhatsApp or email for a project estimate within 24 hours.',
  path: '/contact',
});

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

      <div className="min-h-screen flex flex-col text-[#F5F2EB]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <div className="site-container pt-10">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-mono text-[#8E8A82] flex items-center gap-2"
            >
              <Link href="/" className="hover:text-[#F5F2EB] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#FF6B35] font-medium">Contact</span>
            </nav>
          </div>
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
