import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { ArticleList } from '@/components/blog/article-list';
import { Cover } from '@/components/blog/article-card';
import { Newsletter } from '@/components/blog/newsletter';
import { PageShell } from '@/components/site/page-shell';
import { blogHref, categoryLabel, formatDate, readTime } from '@/lib/blog';
import { getArticles, getCategoryNames } from '@/lib/cora-server';
import '@/components/blog/blog.css';

export const metadata: Metadata = {
  title: 'Journal | Notes from the Claraverse studio',
  description: 'What we learn building Shopify stores and running AI agents for D2C brands, written by the team that does the work.',
  alternates: { canonical: '/blog' },
};

const eyebrow = 'm-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest';

/** Shown only while no articles are published. */
const IN_THE_WORKS = ['Why Indian shoppers leave at checkout, and the fixes that work', 'Subscriptions for D2C brands: what to set up first', 'Getting your products recommended by ChatGPT', 'What we check first when a store stops growing'];

export default async function BlogPage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategoryNames()]);
  const [lead, ...rest] = articles;
  const side = rest.slice(0, 3);
  const more = rest.slice(3);
  const today = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

  return (
    <PageShell footerCta={false}>
      {/* Masthead */}
      <section aria-label="The Claraverse Journal" className="gutter mx-auto max-w-page pt-[clamp(40px,6vw,88px)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-ink py-2.5 text-[11px] font-semibold tracking-[0.12em] sm:py-3 sm:text-[12px] text-forest uppercase">
          <span>Notes from the studio</span>
          <span className="hidden sm:inline">Mumbai, India</span>
          <span>{today}</span>
        </div>
        <h1 className="m-0 py-[clamp(18px,3vw,40px)] text-center font-display text-[clamp(40px,7.6vw,116px)] leading-[1] sm:leading-[0.92] font-semibold tracking-[-0.07em]">
          The Claraverse <span className="text-sage">Journal.</span>
        </h1>
        <div className="grid border-y border-line py-3 text-center text-[13px] text-muted sm:grid-cols-3 sm:gap-6 sm:py-4 sm:text-left sm:text-[14px]">
          <span>Written by the people who build and run the stores.</span>
          <span className="hidden sm:block sm:text-center">Shopify, conversion, growth and AI agents.</span>
          <span className="hidden sm:block sm:text-right">A new note every couple of weeks.</span>
        </div>
      </section>

      {lead ? (
        <>
          {/* Lead story and a numbered side list */}
          <section aria-label="Latest notes" className="gutter mx-auto grid max-w-page gap-x-14 gap-y-12 pt-[clamp(28px,5vw,64px)] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <Link href={blogHref(lead.slug)} className="group flex flex-col gap-5 text-ink no-underline">
              <Cover a={lead} label={categoryLabel(lead.category, categories) || 'Lead story'} size="feature" className="aspect-[4/3] rounded-[22px] sm:aspect-[16/10] sm:rounded-[24px]" />
              <span className="flex flex-col gap-3">
                {lead.cover?.url ? <span className="font-display text-[clamp(26px,3vw,40px)] leading-[1.06] font-semibold tracking-[-0.055em] group-hover:text-forest">{lead.title}</span> : null}
                {lead.excerpt ? <span className="max-w-[680px] text-[15px] leading-relaxed text-muted sm:text-[17px]">{lead.excerpt}</span> : null}
                <span className="text-[13px] text-sage">{[lead.author || 'Claraverse team', formatDate(lead.published_at), readTime(lead)].filter(Boolean).join(' · ')}</span>
              </span>
            </Link>
            {side.length ? (
              <div className="flex flex-col">
                <p className={`${eyebrow} border-b border-ink pb-3`}>ALSO IN THE JOURNAL</p>
                <ol className="m-0 list-none p-0">
                  {side.map((a, i) => (
                    <li key={a.slug} className="border-b border-line">
                      <Link href={blogHref(a.slug)} className="group grid grid-cols-[40px_minmax(0,1fr)] gap-3 py-5 text-ink no-underline">
                        <span className="font-display text-[22px] leading-none font-semibold tracking-[-0.05em] text-[#C9D6BE]">{String(i + 1).padStart(2, '0')}</span>
                        <span className="flex flex-col gap-1.5">
                          <span className="font-display text-[17px] leading-[1.22] font-semibold tracking-[-0.04em] group-hover:text-forest">{a.title}</span>
                          <span className="text-[12.5px] text-sage">{[formatDate(a.published_at), readTime(a)].filter(Boolean).join(' · ')}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </section>
          {more.length ? (
            <section aria-label="All articles" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
              <ArticleList articles={more} categories={categories} />
            </section>
          ) : null}
        </>
      ) : (
        /* Before anything is published: a note from the founder and what's being written */
        <section aria-label="From the founder" className="gutter mx-auto grid max-w-page gap-x-16 gap-y-12 pt-[clamp(40px,5vw,64px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-6">
            <p className={eyebrow}>A NOTE FROM THE FOUNDER</p>
            <p className="m-0 font-display text-[clamp(21px,2.1vw,28px)] leading-[1.25] font-semibold tracking-[-0.04em] text-balance">
              Every week we fix checkouts, set up subscriptions and tune ads for brands across India. This journal is where we write down what actually worked, so you can use it on your own store.
            </p>
            <div className="flex items-center gap-4 border-t border-line pt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/team-dravya-portrait.webp" alt="" width={56} height={56} className="size-14 rounded-full bg-mint object-cover object-top" />
              <span className="flex flex-col">
                <b className="text-[15px]">Dravya Bansal</b>
                <span className="text-[13px] text-sage">Founder, Claraverse</span>
              </span>
              <Link href="/about" className="ml-auto inline-flex items-center gap-2 text-[14px] font-semibold text-forest no-underline hover:text-ink">
                About the studio <ArrowIcon size={13} />
              </Link>
            </div>
          </div>
          <div className="flex flex-col">
            <p className={`${eyebrow} border-b border-ink pb-3`}>IN THE WORKS</p>
            <ol className="m-0 list-none p-0">
              {IN_THE_WORKS.map((t, i) => (
                <li key={t} className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-b border-line py-5">
                  <span className="font-display text-[22px] leading-none font-semibold tracking-[-0.05em] text-[#C9D6BE]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[17px] leading-[1.22] font-semibold tracking-[-0.04em]">{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section aria-label="Newsletter" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
        <Newsletter />
      </section>
    </PageShell>
  );
}
