import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleList } from '@/components/blog/article-list';
import { FeaturedArticle } from '@/components/blog/article-card';
import { Newsletter } from '@/components/blog/newsletter';
import { PageShell } from '@/components/site/page-shell';
import { getArticles, getCategoryNames } from '@/lib/cora-server';
import '@/components/blog/blog.css';

export const metadata: Metadata = {
  title: 'Blog | Notes on building Shopify stores that sell | Claraverse',
  description: 'What we learn building 3D Shopify stores and running AI agents for D2C brands, written for busy founders.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategoryNames()]);
  const [featured, ...rest] = articles;

  return (
    <PageShell>
      <section className="gutter mx-auto grid max-w-page items-end gap-x-14 gap-y-5 pt-[clamp(56px,8vw,104px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-[18px]">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">BLOG</p>
          <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Notes on building <br className="hidden sm:block" />
            <span className="text-sage">stores that sell.</span>
          </h1>
        </div>
        <p className="m-0 mb-2 text-[17px] leading-relaxed text-muted">What we learn building 3D Shopify stores and running AI agents for D2C brands, written for busy founders.</p>
      </section>

      {featured ? (
        <>
          <section className="gutter mx-auto max-w-page pt-[clamp(40px,5vw,64px)]">
            <FeaturedArticle a={featured} categories={categories} />
          </section>
          {rest.length ? (
            <section className="gutter mx-auto max-w-page pt-[clamp(56px,7vw,88px)]">
              <ArticleList articles={rest} categories={categories} />
            </section>
          ) : null}
        </>
      ) : (
        <section className="gutter mx-auto max-w-page pt-[clamp(40px,5vw,64px)]">
          <div className="flex flex-col items-start gap-3 rounded-card border border-line bg-surface p-8">
            <p className="m-0 font-display text-[22px] font-semibold tracking-[-0.05em]">New articles are on their way.</p>
            <p className="m-0 text-[15px] text-muted">Subscribe below to get them first, or read how we work in the meantime.</p>
            <Link href="/about" className="font-semibold text-forest">
              About Claraverse
            </Link>
          </div>
        </section>
      )}

      <section className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,120px)]">
        <Newsletter />
      </section>
    </PageShell>
  );
}
