import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/brand';
import { ArticleCard, Cover } from '@/components/blog/article-card';
import { ReadProgress } from '@/components/blog/read-progress';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { blogHref, categoryLabel, formatDate, readTime, withToc } from '@/lib/blog';
import { getArticle, getArticles, getCategoryNames } from '@/lib/cora-server';
import { absoluteUrl } from '@/lib/site';
import '@/components/blog/blog.css';

/** Placeholder slug so the route still builds when no articles are published; it renders a 404. */
const EMPTY = '_';

export async function generateStaticParams() {
  const all = await getArticles();
  return all.length ? all.map((a) => ({ slug: a.slug })) : [{ slug: EMPTY }];
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY) return { robots: { index: false } };
  const a = await getArticle(slug);
  if (!a) return {};
  return {
    title: `${a.title} | Claraverse`,
    description: a.excerpt,
    alternates: { canonical: blogHref(a.slug) },
    openGraph: { type: 'article', title: a.title, description: a.excerpt, images: a.cover?.url ? [a.cover.url] : undefined, publishedTime: a.published_at || undefined },
  };
}

const icon = 'size-4';
const SHARE = [
  { name: 'LinkedIn', href: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`, path: 'M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z' },
  { name: 'X', href: (u: string, t: string) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}`, path: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z' },
  { name: 'WhatsApp', href: (u: string, t: string) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}`, path: 'M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z' },
];

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  if (slug === EMPTY) notFound();
  const [a, all, categories] = await Promise.all([getArticle(slug), getArticles(), getCategoryNames()]);
  if (!a) notFound();
  const { html, toc } = withToc(a.body || '');
  const cat = categoryLabel(a.category, categories);
  const url = absoluteUrl(blogHref(a.slug));
  const more = all.filter((x) => x.slug !== a.slug).slice(0, 3);
  const author = a.author || 'Claraverse team';

  return (
    <PageShell footerCta={false}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.excerpt, datePublished: a.published_at, author: { '@type': 'Organization', name: author }, image: a.cover?.url, mainEntityOfPage: url }) }}
      />
      <ReadProgress target="#article-body" />
      <article>
        <header className="gutter mx-auto grid max-w-page items-center gap-x-16 gap-y-10 pt-[clamp(40px,6vw,80px)] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-sage">
              <Link href="/blog" className="inline-flex items-center gap-2 text-forest no-underline hover:text-ink">
                <ArrowIcon className="rotate-180" size={13} /> Journal
              </Link>
              {cat ? (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{cat}</span>
                </>
              ) : null}
            </nav>
            <h1 className="m-0 font-display text-[clamp(30px,3.6vw,50px)] leading-[1.04] font-semibold tracking-[-0.06em] text-balance">{a.title}</h1>
            {a.excerpt ? <p className="m-0 max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-[1.6] text-muted">{a.excerpt}</p> : null}
            <div className="flex items-center gap-3 border-t border-line pt-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-ink font-display text-[15px] font-semibold text-lime" aria-hidden="true">
                {author.slice(0, 1).toUpperCase()}
              </span>
              <span className="flex flex-col">
                <b className="text-[15px]">{author}</b>
                <span className="text-[13px] text-sage">{[formatDate(a.published_at), readTime(a)].filter(Boolean).join(' · ')}</span>
              </span>
            </div>
          </div>
          {a.cover?.url || !toc.length ? (
            <Cover a={a} label={cat || 'Claraverse notes'} size="card" className="hidden aspect-[5/4] rounded-[28px] lg:block" />
          ) : (
            <div className="relative isolate hidden overflow-hidden rounded-[28px] bg-ink p-[clamp(24px,2.6vw,36px)] text-paper lg:block">
              <span aria-hidden="true" className="absolute -top-[30%] -right-[20%] -z-10 aspect-square w-[70%] rounded-full border border-lime/25" />
              <div className="mb-5 flex items-center justify-between">
                <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">IN THIS ARTICLE</p>
                <span className="text-[12px] text-paper/55">{readTime(a)}</span>
              </div>
              <ol className="m-0 flex list-none flex-col p-0">
                {toc.slice(0, 6).map((t, i) => (
                  <li key={t.id} className={`flex items-baseline gap-4 py-3 ${i ? 'border-t border-white/10' : ''}`}>
                    <span className="font-display text-[13px] font-semibold text-lime">{String(i + 1).padStart(2, '0')}</span>
                    <a href={`#${t.id}`} className="text-[15px] leading-snug font-medium text-paper no-underline hover:text-lime">{t.text}</a>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </header>

        <div className="gutter bp-wrap mx-auto max-w-page pt-[clamp(56px,7vw,96px)]">
          <aside className="bp-side">
            {toc.length ? (
              <>
                <p className="m-0 mb-3 font-display text-[11px] font-semibold tracking-[0.16em] text-sage">IN THIS ARTICLE</p>
                {toc.map((t, i) => (
                  <a key={t.id} href={`#${t.id}`} className="bp-toc">
                    <span className="mr-2 text-[11px] font-bold text-sage">{String(i + 1).padStart(2, '0')}</span>
                    {t.text}
                  </a>
                ))}
              </>
            ) : null}
            <p className="m-0 mt-8 mb-3 font-display text-[11px] font-semibold tracking-[0.16em] text-sage">SHARE</p>
            <div className="flex gap-2">
              {SHARE.map((s) => (
                <a key={s.name} href={s.href(url, a.title || '')} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.name}`} className="bp-share">
                  <svg className={icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
                </a>
              ))}
            </div>
          </aside>
          <div id="article-body" className="bp-body" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </article>

      {more.length ? (
        <section aria-label="Keep reading" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
          <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-4 border-t border-line pt-8">
            <div className="flex flex-col gap-4">
              <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">KEEP READING</p>
              <h2 className="m-0 font-display text-[clamp(26px,3vw,40px)] leading-[1.05] font-semibold tracking-[-0.055em]">More from the journal.</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-forest no-underline hover:text-ink">
              All notes <ArrowIcon size={14} />
            </Link>
          </div>
          <div className="bl-grid">
            {more.map((m) => (
              <ArticleCard key={m.slug} a={m} categories={categories} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-label="Start a project" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-panel bg-ink p-[clamp(32px,5vw,64px)] text-paper">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">WANT THIS DONE ON YOUR STORE?</p>
            <h2 className="m-0 font-display text-[clamp(28px,4vw,46px)] leading-[1.04] font-semibold tracking-[-0.055em]">We’ll do it with you.</h2>
            <p className="m-0 text-[15px] text-paper/65">A Claraverse lead replies within one working day.</p>
          </div>
          <StartProjectButton source={`blog-${a.slug}`} className="inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-lime px-7 text-[15px] font-bold text-ink">
            Start a project <ArrowIcon />
          </StartProjectButton>
        </div>
      </section>
    </PageShell>
  );
}
