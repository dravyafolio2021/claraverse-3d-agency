import type { Metadata } from 'next';
import { PageShell } from '@/components/site/page-shell';
import { Hero } from '@/components/home/hero';
import { ClientsGrid } from '@/components/home/clients-grid';
import { MetricsStrip } from '@/components/home/metrics-strip';
import { WorkGrid } from '@/components/home/work-grid';
import { IndustriesGrid } from '@/components/home/industries-grid';
import { AiTeam } from '@/components/home/ai-team';
import { StoreAssemble } from '@/components/about/about-experience';
import { ServicesList } from '@/components/home/services-list';
import { ProcessStepper } from '@/components/home/process-stepper';
import { StackCarousel } from '@/components/home/stack-carousel';
import { StartSection } from '@/components/home/start-section';
import { SITE_URL } from '@/lib/site';
import '@/components/site/cube.css';
import '@/components/home/home.css';

export const metadata: Metadata = {
  title: 'Claraverse | 3D and agentic Shopify stores for D2C brands',
  description: 'Claraverse designs and builds 3D Shopify stores and puts an AI team to work on them, for D2C brands in India, the United States and Europe.',
  alternates: { canonical: '/' },
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Claraverse',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/claraverse-logo.svg`,
  description: '3D and agentic Shopify stores for D2C brands in India, the United States and Europe.',
  email: 'hello@claraverse.in',
  areaServed: ['IN', 'US', 'EU'],
};

export default function Home() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <ClientsGrid />
      <MetricsStrip />
      <WorkGrid />
      <IndustriesGrid />
      <StoreAssemble />
      <AiTeam />
      <ServicesList />
      <ProcessStepper />
      <StackCarousel />
      <StartSection />
    </PageShell>
  );
}
