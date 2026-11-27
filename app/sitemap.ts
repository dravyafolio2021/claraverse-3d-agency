export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { projectHref, projects } from '@/lib/projects';

const publicRoutes = [
  '/',
  '/services/shopify-management',
  '/services/storefront-conversion',
  '/services/integrations-automation',
  '/services/shopify-plus',
  '/services/performance-marketing',
  '/services/ai-creative',
  '/about',
  '/work',
  '/approach',
  '/insights',
  '/insights/shopify-store-health-check',
  '/insights/shopify-app-stack-review',
  '/start',
  '/privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicRoutes, ...projects.map((p) => projectHref(p.slug))].map((path) => ({ url: absoluteUrl(path) }));
}
