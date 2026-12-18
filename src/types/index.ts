export type ProjectFilterGroup = 'all' | 'ecommerce' | 'apps' | 'commercial';

export interface ProjectSummary {
  id: string;
  index: number;
  title: string;
  tagline: string;
  description: string;
  metaDescription: string;
  impactMetric: string;
  role: string;
  year: string;
  featured: boolean;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  category: string;
  stack: string[];
  liveUrl: string;
  displayUrl: string;
  imageSlug: string;
  image: string;
  ogImage: string;
  githubUrl: string;
}

export interface ProjectData extends ProjectSummary {
  context: string;
  challenge: string;
  solution: string;
  decision: string;
}

export interface ServicePillar {
  number: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  period: string;
  title: string;
  organization: string;
  details: string[];
}

export interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface PricingPackage {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  standardPrice: string;
  discountedPrice: string;
  discountNote: string;
  deliveryTime: string;
  popular?: boolean;
  inquiryScope: string;
  inquiryBudget: string;
  features: string[];
  bonuses: string[];
}
