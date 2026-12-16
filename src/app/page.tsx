import React from 'react';
import { Navbar } from '@/components/dom/Navbar';
import { HeroSection } from '@/components/dom/HeroSection';
import { WorkShowcase } from '@/components/dom/WorkShowcase';
import { PricingSection } from '@/components/dom/PricingSection';
import { ProcessSection } from '@/components/dom/ProcessSection';
import { AboutSection } from '@/components/dom/AboutSection';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export default function HomePage() {
  return (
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
  );
}
