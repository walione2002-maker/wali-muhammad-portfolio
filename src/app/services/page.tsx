import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_URL, getServicesJsonLd, getBreadcrumbJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { PricingSection } from '@/components/dom/PricingSection';
import { ProcessSection } from '@/components/dom/ProcessSection';
import { ContactSection } from '@/components/dom/ContactSection';
import { SiteFooter } from '@/components/dom/SiteFooter';
import { SpotlightCard } from '@/components/dom/SpotlightCard';

export const metadata: Metadata = {
  title: 'Services & Engineering Process',
  description:
    'Commercial websites, D2C e-commerce storefronts, and custom Next.js/TypeScript web applications built by Wali Muhammad.',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: 'Services & Engineering Process | Wali Muhammad',
    description:
      'Commercial websites, D2C e-commerce storefronts, and custom Next.js/TypeScript web applications built by Wali Muhammad.',
    url: `${SITE_URL}/services`,
  },
};

const FAQS = [
  {
    q: 'How long does a typical commercial website or storefront take?',
    a: 'Most marketing websites and focused D2C storefronts launch in 1 to 3 weeks depending on page count, product media readiness, and custom checkout integrations.',
  },
  {
    q: 'Can you build sites that host for free or low cost on Cloudflare / Vercel?',
    a: 'Yes. Static-exported Next.js applications like ZELVYN run directly on Cloudflare Pages or Vercel edge networks with sub-second load speed and minimal hosting overhead.',
  },
  {
    q: 'Do I receive the complete GitHub repository and deployment setup?',
    a: 'Always. You receive clean, typed TypeScript/Next.js source code, repository access, and production deployment configuration on your preferred hosting account.',
  },
  {
    q: 'How do we communicate across timezones?',
    a: 'I operate from Karachi (PKT / UTC+5) with flexible daily overlap for UAE, UK/EU, and North American clients via WhatsApp, email, and live preview links.',
  },
];

export default function ServicesPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
  ]);
  const servicesLd = getServicesJsonLd();
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="min-h-screen flex flex-col text-[#F5F2EB]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <div className="site-container pt-10 sm:pt-14 pb-10">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 text-xs font-mono text-[#8E8A82] flex items-center gap-2"
            >
              <Link href="/" className="hover:text-[#F5F2EB] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#FF6B35] font-medium">Services</span>
            </nav>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F5F2EB]">
              Web Engineering{' '}
              <span className="font-serif italic font-normal text-ember-shimmer">
                Services.
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A7A49D] max-w-2xl leading-relaxed">
              Focused, end-to-end execution for businesses, e-commerce brands, and startups needing
              fast, modern websites without agency bloat.
            </p>
          </div>

          <PricingSection isSubpage />
          <ProcessSection />

          {/* Practical FAQ */}
          <section className="py-16 sm:py-20">
            <div className="site-container">
              <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B35] font-semibold mb-2">
                    Common Questions
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
                    Before we start
                  </h2>
                </div>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F2EB] hover:text-[#FF814E] transition-colors"
                >
                  <span>Inspect live client examples</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {FAQS.map((item) => (
                  <SpotlightCard key={item.q} className="p-6">
                    <h3 className="text-base sm:text-lg font-bold text-[#F5F2EB] mb-2">
                      {item.q}
                    </h3>
                    <p className="text-sm text-[#A7A49D] leading-relaxed">{item.a}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
