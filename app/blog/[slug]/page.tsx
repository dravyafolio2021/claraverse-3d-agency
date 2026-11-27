import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/blog/article-card';
import { ExpertCta } from '@/components/site/sector-blocks';
import { PageShell } from '@/components/site/page-shell';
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

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  if (slug === EMPTY) notFound();
  const [a, all, categories] = await Promise.all([getArticle(slug), getArticles(), getCategoryNames()]);
  if (!a) notFound();
  const { html, toc } = withToc(a.body || '');
  const cat = categoryLabel(a.category, categories);
  const url = absoluteUrl(blogHref(a.slug));
  const more = all.filter((x) => x.slug !== a.slug).slice(0, 3);
  const share = [
    { label: 'in', name: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: 'X', name: 'Share on X', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title || '')}` },
    { label: 'WA', name: 'Share on WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${a.title} ${url}`)}` },
  ];

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.excerpt, datePublished: a.published_at, author: { '@type': 'Organization', name: a.author || 'Claraverse' }, image: a.cover?.url, mainEntityOfPage: url }) }}
      />
      <article>
        <header className="gutter mx-auto flex max-w-[980px] flex-col gap-[22px] pt-[clamp(40px,6vw,72px)]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-sage">
            <Link href="/blog" className="text-forest no-underline hover:text-ink">
              Blog
            </Link>
            {cat ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{cat}</span>
              </>
            ) : null}
          </nav>
          {cat ? <span className="bl-cat">{cat}</span> : null}
          <h1 className="m-0 font-display text-[clamp(30px,3.4vw,44px)] leading-[1.08] font-semibold tracking-[-0.06em] text-balance">{a.title}</h1>
          {a.excerpt ? <p className="m-0 max-w-[720px] text-lg leading-[1.65] text-muted">{a.excerpt}</p> : null}
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="flex size-9 items-center justify-center rounded-full bg-ink font-display text-[13px] font-semibold text-lime" aria-hidden="true">
              {(a.author || 'C').slice(0, 1).toUpperCase()}
            </span>
            <b className="text-ink">{a.author || 'Claraverse team'}</b>
            {[formatDate(a.published_at), readTime(a)].filter(Boolean).map((x) => (
              <span key={x}>· {x}</span>
            ))}
          </div>
        </header>

        {a.cover?.url ? (
          <div className="px-4 pt-[clamp(32px,4vw,48px)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.cover.url} srcSet={a.cover.srcset || undefined} alt={a.cover.alt || ''} width={a.cover.width || undefined} height={a.cover.height || undefined} className="mx-auto block aspect-[16/8] w-full max-w-wide rounded-panel object-cover" />
          </div>
        ) : null}

        <div className="gutter bp-wrap mx-auto max-w-page pt-[clamp(48px,6vw,72px)]">
          <aside className="bp-side">
            {toc.length ? (
              <>
                <p className="m-0 mb-2 text-[11px] font-semibold tracking-[0.16em] text-sage">ON THIS PAGE</p>
                {toc.map((t) => (
                  <a key={t.id} href={`#${t.id}`} className="bp-toc">
                    {t.text}
                  </a>
                ))}
              </>
            ) : null}
            <p className="m-0 mt-6 mb-2 text-[11px] font-semibold tracking-[0.16em] text-sage">SHARE</p>
            <div className="flex gap-2">
              {share.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="bp-share">
                  {s.label}
                </a>
              ))}
            </div>
          </aside>
          <div className="bp-body" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </article>

      {more.length ? (
        <section className="gutter mx-auto flex max-w-page flex-col gap-6 pt-[clamp(72px,9vw,112px)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 font-display text-[clamp(26px,3vw,36px)] font-semibold tracking-[-0.055em]">Keep reading</h2>
            <Link href="/blog" className="font-semibold text-forest no-underline hover:text-ink">
              All articles
            </Link>
          </div>
          <div className="bl-grid">
            {more.map((m) => (
              <ArticleCard key={m.slug} a={m} categories={categories} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,120px)]">
        <ExpertCta title="Want this done on your store?" copy="A Claraverse lead replies within one working day." cta="Start a project" source={`blog-${a.slug}`} />
      </section>
    </PageShell>
  );
}
