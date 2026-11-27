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

const TOPICS = ['Shopify builds', 'Conversion', 'AI agents', 'Growth', 'D2C in India'];

export default async function BlogPage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategoryNames()]);
  const [featured, ...rest] = articles;

  return (
    <PageShell footerCta={false}>
      <section aria-label="Blog" className="gutter mx-auto grid max-w-page items-end gap-x-16 gap-y-6 pt-[clamp(48px,7vw,96px)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-5">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">THE CLARAVERSE BLOG</p>
          <h1 className="m-0 font-display text-[clamp(38px,4.8vw,64px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Notes on building <br className="hidden sm:block" />
            <span className="text-sage">stores that sell.</span>
          </h1>
        </div>
        <div className="flex flex-col gap-5 pb-1">
          <p className="m-0 text-[17px] leading-relaxed text-muted">What we learn building Shopify stores and running AI agents for D2C brands. Short, practical, written for busy founders.</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Topics we write about">
            {TOPICS.map((t) => (
              <li key={t} className="rounded-chip border border-line bg-surface px-3.5 py-1.5 text-[13px] font-medium text-muted">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {featured ? (
        <>
          <section aria-label="Latest article" className="gutter mx-auto max-w-page pt-[clamp(40px,5vw,72px)]">
            <p className="m-0 mb-[clamp(20px,2.5vw,32px)] border-t border-line pt-6 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">01 · LATEST</p>
            <FeaturedArticle a={featured} categories={categories} />
          </section>
          {rest.length ? (
            <section aria-label="All articles" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
              <ArticleList articles={rest} categories={categories} />
            </section>
          ) : null}
        </>
      ) : (
        <section aria-label="Coming soon" className="gutter mx-auto max-w-page pt-[clamp(40px,5vw,72px)]">
          <div className="flex flex-col items-start gap-3 rounded-panel border border-line bg-surface p-[clamp(28px,4vw,48px)]">
            <p className="m-0 font-display text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.05em]">New articles are on their way.</p>
            <p className="m-0 text-[15px] text-muted">Subscribe below to get them first, or read how we work in the meantime.</p>
            <Link href="/about" className="font-semibold text-forest">
              About Claraverse
            </Link>
          </div>
        </section>
      )}

      <section aria-label="Newsletter" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
        <Newsletter />
      </section>
    </PageShell>
  );
}
