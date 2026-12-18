import React from 'react';
import type { Metadata } from 'next';
import { getHomeJsonLd, SITE_URL } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { HeroSection } from '@/components/dom/HeroSection';
import { WorkShowcase } from '@/components/dom/WorkShowcase';
import { PricingSection } from '@/components/dom/PricingSection';
import { ProcessSection } from '@/components/dom/ProcessSection';
import { AboutSection } from '@/components/dom/AboutSection';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function HomePage() {
  const jsonLd = getHomeJsonLd();

  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet="/projects/opt/zelvyn-flagship-640.avif 640w, /projects/opt/zelvyn-flagship-960.avif 960w, /projects/opt/zelvyn-flagship-1280.avif 1280w"
        imageSizes="(max-width: 1024px) 100vw, 520px"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col text-[#F5F2EB]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <WorkShowcase />
          <PricingSection />
          <ProcessSection />
          <AboutSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
