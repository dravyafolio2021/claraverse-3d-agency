import type { Metadata } from 'next';
import { ArticleList } from '@/components/blog/article-list';
import { Cover, FeaturedArticle } from '@/components/blog/article-card';
import type { Article } from '@heycora/sdk';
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

/** Shown only while no articles are published. */
const UPCOMING = [
  { slug: 'checkout', category: 'Conversion', title: 'Why Indian shoppers leave at checkout, and the fixes that work', excerpt: 'COD, UPI, delivery dates and the small details that keep people in the funnel.' },
  { slug: 'subscriptions', category: 'Growth', title: 'Subscriptions for D2C brands: what to set up first', excerpt: 'How to turn first orders into routines without discounting your margin away.' },
  { slug: 'ai-answers', category: 'AI agents', title: 'Getting your products recommended by ChatGPT', excerpt: 'What AI assistants read on a store, and how to make your pages easy to quote.' },
];

export default async function BlogPage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategoryNames()]);
  const [featured, ...rest] = articles;

  return (
    <PageShell footerCta={false}>
      <section aria-label="Blog" className="gutter mx-auto max-w-page pt-[clamp(12px,2vw,24px)]">
        <div className="relative isolate overflow-hidden rounded-panel bg-[#071208] text-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/blog/hero.webp" alt="" width={1600} height={900} fetchPriority="high" className="absolute inset-x-0 top-0 -z-10 h-[58%] w-full object-cover object-[78%_50%] md:inset-0 md:h-full" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#071208_44%,rgba(7,18,8,.6)_60%,transparent_76%)] md:bg-[linear-gradient(to_right,rgba(7,18,8,.92)_26%,rgba(7,18,8,.6)_48%,transparent_68%)]" />
          <div className="flex min-h-[clamp(560px,76svh,660px)] flex-col justify-end gap-6 p-[clamp(22px,4.5vw,64px)] md:min-h-[clamp(440px,58svh,560px)] md:justify-center">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">THE CLARAVERSE BLOG</p>
            <h1 className="m-0 font-display text-[clamp(38px,4.4vw,62px)] leading-[0.98] font-semibold tracking-[-0.065em]">
              Notes on building <br className="hidden md:block" />
              <span className="text-[#A8C79A]">stores that sell.</span>
            </h1>
            <p className="m-0 max-w-[460px] text-[clamp(15px,1.3vw,17px)] leading-relaxed text-paper/75">What we learn building Shopify stores and running AI agents for D2C brands. Short, practical, written for busy founders.</p>
            <ul className="m-0 flex max-w-[520px] list-none flex-wrap gap-2 p-0" aria-label="Topics we write about">
              {TOPICS.map((t) => (
                <li key={t} className="rounded-chip border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-paper/80">{t}</li>
              ))}
            </ul>
          </div>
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
        <section aria-label="Coming up" className="gutter mx-auto max-w-page pt-[clamp(56px,7vw,96px)]">
          <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <div className="flex flex-col gap-4">
              <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">01 · COMING UP</p>
              <h2 className="m-0 font-display text-[clamp(26px,3vw,40px)] leading-[1.05] font-semibold tracking-[-0.055em]">What we’re writing next.</h2>
            </div>
            <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">Subscribe below and we’ll send each one as soon as it’s out.</p>
          </div>
          <div className="bl-grid">
            {UPCOMING.map((u) => (
              <div key={u.slug} className="flex min-w-0 flex-col gap-4">
                <Cover a={u as Article} label={u.category} className="aspect-[4/3] rounded-[22px]" />
                <span className="flex flex-col gap-2 px-1">
                  <span className="text-[14.5px] leading-relaxed text-muted">{u.excerpt}</span>
                  <span className="self-start rounded-chip bg-mint px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-forest uppercase">Coming soon</span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section aria-label="Newsletter" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
        <Newsletter />
      </section>
    </PageShell>
  );
}
