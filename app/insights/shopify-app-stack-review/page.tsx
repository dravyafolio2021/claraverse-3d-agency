import type { Metadata } from 'next';
import { MovedPage } from '@/components/blog/moved-page';

export const metadata: Metadata = {
  title: 'How to review your Shopify app stack | Claraverse Journal',
  alternates: { canonical: '/blog/shopify-app-stack-review' },
  robots: { index: false },
};

/** This guide now lives in the journal; old links forward there. */
export default function Moved() {
  return <MovedPage to="/blog/shopify-app-stack-review" title="How to review your Shopify app stack" />;
}
