import type { Metadata } from 'next';
import { MovedPage } from '@/components/blog/moved-page';

export const metadata: Metadata = {
  title: 'Shopify guides | Claraverse Journal',
  alternates: { canonical: '/blog' },
  robots: { index: false },
};

/** Our Shopify guides now live in the journal; old links forward there. */
export default function Moved() {
  return <MovedPage to="/blog" title="The Claraverse Journal" />;
}
