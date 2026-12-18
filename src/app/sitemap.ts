import type { MetadataRoute } from 'next';
import { PROJECT_SUMMARIES } from '@/data/projects-summary';
import { SITE_CONFIG } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const baseUrl = SITE_CONFIG.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/work`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECT_SUMMARIES.map((project) => ({
    url: `${baseUrl}/work/${project.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: project.featured ? 0.85 : 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
