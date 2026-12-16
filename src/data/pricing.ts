import { type PricingPackage } from '@/types';

export const BUDGET_OPTIONS = [
  '$278 — Custom Brand & Business Site (50% Off · Standard $556)',
  '$594 — E-Commerce & Conversion Flagship (50% Off · Standard $1,188)',
  '$1,056 — Custom SaaS & Web Application (50% Off · Standard $2,112)',
  '$1,500+ — Custom Enterprise / Multi-System Build (50% Off)',
  'Scope Undecided — Custom Quote (50% Launch Rate Applied)',
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter-brand',
    badge: 'STARTER DEAL',
    name: 'Custom Brand & Business Site',
    tagline:
      'Built from scratch in Next.js — built to outrank and outperform slow WordPress agency templates.',
    standardPrice: '$556',
    discountedPrice: '$278',
    discountNote: '50% OFF · Limited-Time Rate',
    deliveryTime: '5–7 Business Days',
    inquiryScope: 'Website / Flagship',
    inquiryBudget: BUDGET_OPTIONS[0],
    features: [
      'Custom responsive UI/UX across mobile, tablet & desktop (up to 6 pages)',
      'Clean Next.js & TypeScript code (zero bloated page-builder plugins)',
      'Free global edge hosting setup on Cloudflare Pages or Vercel ($0/mo tier)',
      'Free SSL certificate, custom domain connection & sub-second loading',
      'Technical SEO pack: JSON-LD schema, XML sitemap, robots.txt & OG card',
      'Direct WhatsApp floating/inline lead capture + email inquiry routing',
    ],
    bonuses: [
      'Full GitHub source code ownership',
      '30 days free post-launch support',
    ],
  },
  {
    id: 'growth-ecommerce',
    badge: 'MOST POPULAR',
    name: 'E-Commerce & Conversion Flagship',
    tagline:
      'Complete D2C storefront engineered for Pakistani & international sales without Shopify monthly dollar fees.',
    standardPrice: '$1,188',
    discountedPrice: '$594',
    discountNote: '50% OFF · Limited-Time Rate',
    deliveryTime: '10–14 Business Days',
    popular: true,
    inquiryScope: 'E-Commerce Store',
    inquiryBudget: BUDGET_OPTIONS[1],
    features: [
      'Everything in Starter, plus up to 15 pages or full multi-category catalog',
      'Instant category, gender, price & variant filtering with zero page reloads',
      'Multi-angle product gallery, slide-out cart drawer & promo code engine',
      'Local & global payments: COD, Cards, Easypaisa/JazzCash, Bank IBAN & WhatsApp',
      'Live Order No. lookup & 4-stage customer order tracking timeline',
      'Google Analytics 4, Search Console & 95+ Core Web Vitals optimization',
    ],
    bonuses: [
      'Zero $39/mo Shopify platform tax',
      '45 days priority support & training',
    ],
  },
  {
    id: 'custom-saas',
    badge: 'FULL-STACK APP',
    name: 'Custom SaaS & Web Application',
    tagline:
      'Bespoke interactive software, client portals, and FinTech/AI interfaces built to US boutique studio standards.',
    standardPrice: '$2,112',
    discountedPrice: '$1,056',
    discountNote: '50% OFF · Limited-Time Rate',
    deliveryTime: '2–4 Weeks',
    inquiryScope: 'SaaS / Web App',
    inquiryBudget: BUDGET_OPTIONS[2],
    features: [
      'Everything in E-Commerce Flagship, plus bespoke application architecture',
      'Interactive dashboards, drag-and-drop editors, or multi-step calculators',
      'Database/Auth integration (Supabase, Firebase, or REST/GraphQL APIs)',
      'Vector PDF exports, .ics calendar generation & automated workflows',
      'Strict TypeScript modular component library & clean documentation',
      'Automated GitHub CI/CD pipeline + staging preview environments',
    ],
    bonuses: [
      'Architecture blueprint & clean repo handoff',
      '60 days dedicated engineering support',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: 'Technology Stack',
    wali: 'Custom Next.js, React & TypeScript (sub-second load)',
    agencies: 'Recycled WordPress / Elementor templates with 20+ plugins',
  },
  {
    criterion: 'Monthly Platform Cost',
    wali: '$0/mo edge static hosting ready (Cloudflare / Vercel)',
    agencies: '$39+/mo Shopify fees or slow shared hosting renewals',
  },
  {
    criterion: 'Code & IP Ownership',
    wali: '100% yours — clean GitHub repository handed over on day one',
    agencies: 'Locked inside proprietary agency hosting or messy builders',
  },
  {
    criterion: 'Who Builds Your Site',
    wali: 'Direct collaboration with the engineer building your product',
    agencies: 'Handed off from sales reps to junior template assemblers',
  },
];
