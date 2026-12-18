import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata, getWorkJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { WorkShowcase } from '@/components/dom/WorkShowcase';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = buildPageMetadata({
  title: 'Live Client Websites & Case Studies',
  description:
    'Inspect 7 live commercial websites, D2C e-commerce storefronts, B2B catalogs, and SaaS web applications built with Next.js and TypeScript.',
  path: '/work',
});

export default function WorkPage() {
  const workLd = getWorkJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workLd) }}
      />

      <div className="min-h-screen flex flex-col text-[#F5F2EB]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <WorkShowcase standalone />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
