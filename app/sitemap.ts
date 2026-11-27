export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { projectHref, projects } from '@/lib/projects';
import { blogHref } from '@/lib/blog';
import { getArticles } from '@/lib/cora-server';
import { industryHref, industries, serviceHref, services } from '@/lib/site-data';

const publicRoutes = [
  '/',
  '/services/shopify-management',
  '/services/storefront-conversion',
  '/services/integrations-automation',
  '/services/ai-creative',
  '/about',
  '/work',
  '/contact',
  '/blog',
  '/tools/shopify-plan-calculator',
  '/approach',
  '/insights',
  '/insights/shopify-store-health-check',
  '/insights/shopify-app-stack-review',
  '/start',
  '/privacy',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  return [...publicRoutes, ...projects.map((p) => projectHref(p.slug)), ...services.map((x) => serviceHref(x.slug)), ...industries.map((x) => industryHref(x.slug)), ...articles.map((a) => blogHref(a.slug))].map((path) => ({ url: absoluteUrl(path) }));
}
