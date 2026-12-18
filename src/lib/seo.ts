import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { SITE_CONFIG } from '@/lib/constants';
import { type ProjectData } from '@/types';

export const SITE_URL = SITE_CONFIG.url;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogImage?: { url: string; width: number; height: number; alt: string };
  ogType?: 'website' | 'article';
}

const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Wali Muhammad — Full-Stack Web Developer Portfolio',
};

/**
 * Ensures subpages preserve openGraph.images, siteName, locale, and matching Twitter cards
 * because Next.js App Router shallow-merges metadata.openGraph.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
}: PageMetadataOptions): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const socialTitle = ogTitle ?? `${title} | Wali Muhammad`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      locale: 'en_US',
      url,
      siteName: 'Wali Muhammad — Portfolio',
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [ogImage.url],
      creator: '@walione2002',
    },
  };
}

export function getHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_CONFIG.title,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: `${SITE_URL}/og-image.png`,
        description: SITE_CONFIG.description,
        dateCreated: '2026-01-01T00:00:00Z',
        dateModified: '2026-12-19T00:00:00Z',
        mainEntity: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: 'Wali Muhammad',
          alternateName: 'devwalimuhammad',
          identifier: 'devwalimuhammad',
          image: `${SITE_URL}/og-image.png`,
          jobTitle: 'Full-Stack Web Developer & Digital Product Engineer',
          description: SITE_CONFIG.description,
          url: SITE_URL,
          email: SITE_CONFIG.email,
          alumniOf: {
            '@type': 'EducationalOrganization',
            name: 'FAST National University of Computer and Emerging Sciences (FAST-NUCES Karachi)',
            url: 'https://khi.nu.edu.pk',
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Karachi',
            addressRegion: 'Sindh',
            addressCountry: 'Pakistan',
          },
          sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
          knowsAbout: [
            'Web Development',
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'E-Commerce Development',
            'FinTech Systems',
            'Technical SEO',
            'Cloudflare Pages',
          ],
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: 'Wali Muhammad — Web & E-Commerce Engineering',
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        description: SITE_CONFIG.description,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        priceRange: '$$',
        founder: { '@id': `${SITE_URL}/#person` },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          addressCountry: 'PK',
        },
        areaServed: [
          { '@type': 'City', name: 'Karachi' },
          { '@type': 'Country', name: 'Pakistan' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'Australia' },
          'Worldwide',
        ],
        serviceType: [
          'Commercial Website Development',
          'D2C E-Commerce Storefront Development',
          'Custom Next.js & TypeScript Web Applications',
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Selected Live Projects by Wali Muhammad',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project) => ({
          '@type': 'ListItem',
          position: project.index + 1,
          name: project.title,
          description: `${project.tagline}. ${project.description}`,
          url: `${SITE_URL}/work/${project.id}`,
        })),
      },
    ],
  };
}

export function getProjectJsonLd(project: ProjectData) {
  const isApp = project.filterGroup === 'apps';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isApp ? 'SoftwareApplication' : 'CreativeWork',
        '@id': `${SITE_URL}/work/${project.id}/#project`,
        name: project.title,
        headline: project.tagline,
        description: project.description,
        url: `${SITE_URL}/work/${project.id}`,
        author: { '@id': `${SITE_URL}/#person` },
        creator: { '@type': 'Person', name: 'Wali Muhammad' },
        dateCreated: `${project.year}-01-01`,
        keywords: project.stack.join(', '),
        ...(isApp
          ? {
              applicationCategory: 'WebApplication',
              operatingSystem: 'Any Web Browser',
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/work/${project.id}/#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${SITE_URL}/work/${project.id}`,
          },
        ],
      },
    ],
  };
}

export function getWorkJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
        ],
      },
      {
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
      },
    ],
  };
}

export function getServicesJsonLd(faqs: { q: string; a: string }[] = []) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Commercial Website & Brand Flagship Development',
        serviceType: 'Web Development',
        provider: { '@id': `${SITE_URL}/#person` },
        description:
          'High-speed Next.js commercial websites with responsive typography, technical SEO, and edge deployment.',
      },
      {
        '@type': 'Service',
        name: 'D2C E-Commerce Storefronts & Catalogs',
        serviceType: 'E-Commerce Development',
        provider: { '@id': `${SITE_URL}/#person` },
        description:
          'Mobile-first storefronts with product filtering, variant selection, local checkout flows, and order tracking.',
      },
      {
        '@type': 'Service',
        name: 'Custom Web Applications & FinTech Interfaces',
        serviceType: 'Software Engineering',
        provider: { '@id': `${SITE_URL}/#person` },
        description:
          'TypeScript React/Next.js SaaS tools, document builders, and quantitative financial dashboards.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}

export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export const getJsonLdSchema = getHomeJsonLd;
