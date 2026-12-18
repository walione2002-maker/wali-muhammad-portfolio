import {
  type ProjectData,
  type ServicePillar,
  type TimelineMilestone,
  type ProcessStep,
} from '@/types';
import { PROJECT_SUMMARIES } from '@/data/projects-summary';

export { PROJECT_SUMMARIES } from '@/data/projects-summary';

const PROJECT_NARRATIVES: Record<
  string,
  Pick<ProjectData, 'context' | 'challenge' | 'solution' | 'decision'>
> = {
  'zelvyn-flagship': {
    context:
      'ZELVYN required a fast, vibrant e-commerce flagship covering Boys, Girls, and Unisex drops with instant filtering, Exchange-Only policy clarity, and Pakistani checkout methods without paying for managed store servers.',
    challenge:
      'Delivering rich multi-angle footwear galleries, size/colorway selection, promo code math, 4 checkout flows (COD, Cards, Easypaisa/JazzCash, Bank Transfer), and live order status lookup purely in static HTML/JS.',
    solution:
      'Engineered a Next.js App Router static architecture backed by typed React Context and localStorage persistence, instant multi-angle thumbnail switching, and a ZLV-26 order lookup timeline.',
    decision:
      'Avoided external headless CMS network waterfalls in favor of pre-compiled typed catalog records and deterministic client-side state hydration so filtering and cart drawers react in a single frame.',
  },
  'corpassion-events': {
    context:
      'Corpassion organizes flagship executive summits in Dubai and Amsterdam and needed an authoritative digital presence capable of handling multi-day agendas, pricing tiers, and international sponsor inquiries.',
    challenge:
      'Structuring multi-track conference schedules, speaker rosters, FAQs, and attendee registration flows while keeping initial page load crisp on mobile networks.',
    solution:
      'Built a modular Next.js 14 application featuring live summit countdowns, sticky agenda section tracking, client-side .ics calendar file generation, and validated delegate/exhibitor inquiry workflows.',
    decision:
      'Modeled all summit agendas, ticket tiers, and venue metadata in shared TypeScript event schemas so new international conferences launch without duplicating layout code.',
  },
  'resume-australia': {
    context:
      'Job seekers frequently lose interviews due to bloated formatting or image-exported PDFs that Applicant Tracking Systems cannot parse cleanly.',
    challenge:
      'Synchronizing complex nested work history, drag-and-drop reordering, and template switching in real time alongside crisp, machine-readable vector PDF generation.',
    solution:
      'Paired @dnd-kit sortable editor panels and Zustand state with live A4 preview layouts (Stockholm, Toronto, Executive), an ATS keyword analyzer, and @react-pdf/renderer vector output.',
    decision:
      'Replaced slow, blurry raster screenshot PDF hacks with structured vector PDF generation and print-calibrated layouts so every exported CV remains selectable and ATS-parseable.',
  },
  'amirs-kalonji-oil': {
    context:
      'Amir’s International needed a trustworthy, warm digital storefront communicating cold-pressed purity without additives while converting mobile visitors quickly.',
    challenge:
      'Presenting multiple oil lines, bottle volume variants (30ml, 60ml, 120ml), and shopping cart totals smoothly on everyday 3G/4G smartphones.',
    solution:
      'Crafted a lean storefront with custom CSS design tokens, interactive bottle-size selectors, live slide-out cart management, and friction-free mobile ordering.',
    decision:
      'Engineered zero-dependency vanilla cart logic and optimized media framing instead of heavyweight storefront scripts, ensuring immediate interaction readiness.',
  },
  'federal-sanitary': {
    context:
      'Physical sanitary showrooms rely on manual catalogs and walk-in visits; Federal Sanitary needed an always-open digital catalog reflecting showroom quality.',
    challenge:
      'Structuring 7 distinct routes (Home, About, Products, Services, Brands, Gallery, Contact) with consistent design polish and seamless theme switching.',
    solution:
      'Implemented semantic multi-page layouts powered by CSS variable theming with persisted Light, Dark, and System OS color modes.',
    decision:
      'Adopted shared token-driven stylesheets across all 7 HTML pages so showroom photography stays crisp in both sunlit mobile viewing and dark mode.',
  },
  'digital-wedding-suite': {
    context:
      'Designed as a bespoke digital invitation shared via WhatsApp with wedding guests, replacing static PDFs with an interactive keepsake.',
    challenge:
      'Balancing delicate script/Arabic typography (Great Vibes, Cormorant Garamond, Amiri) and ambient petal motion with smooth mobile Safari/Chrome performance.',
    solution:
      'Built an interactive tap-to-open envelope reveal transitioning smoothly into the invitation card, live event countdown timer, and one-tap directions.',
    decision:
      'Gated invitation animations behind explicit user interaction so mobile browsers decode fonts cleanly before revealing the card.',
  },
  'royal-events': {
    context:
      'Event clients need to compare catering and decor packages rapidly from mobile phones before reaching out to book dates.',
    challenge:
      'Turning dense menu and stage decor options into an approachable, high-trust inquiry experience.',
    solution:
      'Created an intuitive hero service/event search bar paired with curated decor galleries, modular package builders, and instant WhatsApp routing.',
    decision:
      'Placed service + event-type selection directly above the fold so prospective clients jump straight to relevant packages.',
  },
};

export const PROJECTS: ProjectData[] = PROJECT_SUMMARIES.map((summary) => ({
  ...summary,
  ...PROJECT_NARRATIVES[summary.id],
}));

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    id: 'websites',
    title: 'Commercial Websites & Brand Flagships',
    summary:
      'Fast, edge-deployed marketing websites and corporate platforms designed to establish credibility in the first 5 seconds and convert visitors into qualified inquiries.',
    deliverables: [
      'Custom responsive UI & editorial typography',
      'Next.js static or hybrid App Router architecture',
      'Technical SEO, JSON-LD schema & Open Graph setup',
      'Cloudflare Pages / Vercel edge deployment',
    ],
    idealFor: 'Agencies, founders, event brands & B2B companies',
  },
  {
    number: '02',
    id: 'ecommerce',
    title: 'E-Commerce Storefronts & Catalogs',
    summary:
      'Mobile-first online stores engineered for fast 3G/4G browsing, intuitive product filtering, variant selection, and frictionless regional or international checkout.',
    deliverables: [
      'Multi-angle product galleries & instant category filters',
      'Slide-out cart, promo logic & order lookup systems',
      'COD, Cards, Easypaisa/JazzCash & WhatsApp order flows',
      'Zero-bloat performance optimization for mobile shoppers',
    ],
    idealFor: 'D2C brands, retail catalogs & wholesale suppliers',
  },
  {
    number: '03',
    id: 'webapps',
    title: 'Custom Web Applications & FinTech Interfaces',
    summary:
      'Interactive React and TypeScript applications — from drag-and-drop document builders and client dashboards to structured financial analytics tools.',
    deliverables: [
      'Strict TypeScript architecture & state management',
      'Interactive editors, calculators & multi-step workflows',
      'Vector PDF export, .ics calendars & API integrations',
      'Accessible, keyboard-friendly component systems',
    ],
    idealFor: 'SaaS startups, FinTech teams & internal product tools',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    phase: 'Scope & Plan',
    title: 'Clarity Before Code',
    description:
      'We define business goals, user journeys, content hierarchy, and technical architecture upfront — no vague estimates or surprise scope creep.',
    deliverable: 'Clear sitemap, scope & timeline',
  },
  {
    step: '02',
    phase: 'Engineer & Refine',
    title: 'Responsive Build & Real Device QA',
    description:
      'Clean Next.js and TypeScript implementation built mobile-first, tested across real desktop and mobile viewport dimensions for zero overflow or lag.',
    deliverable: 'Live preview links during build',
  },
  {
    step: '03',
    phase: 'Ship & Support',
    title: 'Edge Launch & Clean Handoff',
    description:
      'Production verification covering SEO metadata, speed checks, GitHub repository organization, and zero-downtime deployment to Cloudflare or Vercel.',
    deliverable: 'Production URL + full source code',
  },
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    id: 'milestone-2026-now',
    year: '2026',
    period: '2026 — PRESENT',
    title: 'Independent Full-Stack & E-Commerce Engineer',
    organization: 'Remote Worldwide · Karachi, Pakistan',
    details: [
      'Architected and launched 7+ live commercial web applications spanning D2C storefronts (ZELVYN, Amir’s Kalonji Oil), SaaS tools (Resume Australia), corporate summits (Corpassion Events), and B2B showrooms.',
      'Focused on lean, static-first Next.js and TypeScript systems that achieve sub-second global loading without bloated runtime overhead.',
    ],
  },
  {
    id: 'milestone-2025-fintech',
    year: '2025',
    period: 'AUG 2025 — PRESENT',
    title: 'B.S. Financial Technology (FinTech)',
    organization: 'FAST-NUCES Karachi',
    details: [
      'Undergraduate study at FAST National University of Computer & Emerging Sciences combining software engineering, data systems, and quantitative finance.',
      'Led community service initiatives teaching foundational English and interactive learning activities to Grade 1–3 students in Karachi.',
    ],
  },
  {
    id: 'milestone-2024-markets',
    year: '2024',
    period: '2024 — PRESENT',
    title: 'Financial Markets Analyst & Web Developer',
    organization: 'Commodities, Risk Modeling & Client Web Systems',
    details: [
      'Studied market structure, volatility regimes, and disciplined position-sizing risk models across Gold (XAUUSD), Silver, Crude Oil, and digital assets.',
      'Began delivering production websites and online storefronts for local businesses and international clients.',
    ],
  },
  {
    id: 'milestone-2022-foundation',
    year: '2022',
    period: '2022 — 2025',
    title: 'Cambridge O-Levels, GED & Systems Foundations',
    organization: 'The Academy & Next Step · Karachi',
    details: [
      'Completed Cambridge O-Levels at The Academy and GED credential at Next Step in Karachi.',
      'Built practical foundations in Python, JavaScript, Android debugging/ADB tooling (including HUD Meter), and hardware systems.',
    ],
  },
];
