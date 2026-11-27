import type { Metadata } from 'next';
import { MovedPage } from '@/components/blog/moved-page';

export const metadata: Metadata = {
  title: 'A practical Shopify store health check | Claraverse Journal',
  alternates: { canonical: '/blog/shopify-store-health-check' },
  robots: { index: false },
};

/** This guide now lives in the journal; old links forward there. */
export default function Moved() {
  return <MovedPage to="/blog/shopify-store-health-check" title="A practical Shopify store health check" />;
}
