import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/profile';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: project.featured ? 0.9 : 0.7
    }))
  ];
}
