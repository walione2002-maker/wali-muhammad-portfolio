import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/constants';
import { ScrollProgress } from '@/components/dom/ScrollProgress';
import { AmbientCanvas } from '@/components/dom/AmbientCanvas';
import { MobileLiquidDock } from '@/components/dom/MobileLiquidDock';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const viewport: Viewport = {
  themeColor: '#09090B',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: '%s | Wali Muhammad',
  },
  description: SITE_CONFIG.description,
  keywords: [
    'Hire Next.js Developer',
    'Web Developer Karachi',
    'Freelance Next.js Developer Pakistan',
    'D2C E-Commerce Storefront Developer',
    'Custom Business Website Developer',
    'React TypeScript SaaS Engineer',
    'Cloudflare Pages Next.js Developer',
    'Shopify Alternative Static Storefront',
    'Wali Muhammad',
    'Wali Muhammad Web Developer',
  ],
  authors: [{ name: 'Wali Muhammad', url: SITE_CONFIG.url }],
  creator: 'Wali Muhammad',
  publisher: 'Wali Muhammad',
  other: {
    'geo.region': 'PK-SD',
    'geo.placename': 'Karachi, Sindh, Pakistan',
    'geo.position': '24.8607;67.0011',
    ICBM: '24.8607, 67.0011',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: 'Wali Muhammad — Portfolio',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Wali Muhammad — Full-Stack Web Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ['/og-image.png'],
    creator: '@walione2002',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '_-bKkANWvnbRqsJZbWio3_WQwanfFBdyFsRFSH2Zs-U',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="bg-[#09090B] text-[#F5F2EB] antialiased relative">
        <AmbientCanvas />
        <ScrollProgress />
        <div className="relative z-10">{children}</div>
        <MobileLiquidDock />
      </body>
    </html>
  );
}
