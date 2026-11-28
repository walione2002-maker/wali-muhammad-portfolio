import React from 'react';
import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { SITE_URL, getBreadcrumbJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { WorkShowcase } from '@/components/dom/WorkShowcase';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = {
  title: 'Work & Live Case Studies',
  description:
    'Explore live client websites, D2C e-commerce storefronts, SaaS career platforms, and commercial builds engineered by Wali Muhammad.',
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    title: 'Work & Live Case Studies | Wali Muhammad',
    description:
      'Explore live client websites, D2C e-commerce storefronts, SaaS career platforms, and commercial builds engineered by Wali Muhammad.',
    url: `${SITE_URL}/work`,
  },
};

export default function WorkPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Work', url: '/work' },
  ]);

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Commercial Web Projects by Wali Muhammad',
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: p.title,
      description: p.tagline,
      url: `${SITE_URL}/work/${p.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111110]">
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
