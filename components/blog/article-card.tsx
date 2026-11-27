import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { articleTile, blogHref, categoryLabel, formatDate, readTime } from '@/lib/blog';
import type { Article } from '@heycora/sdk';

function Thumb({ a, big }: { a: Article; big?: boolean }) {
  const t = articleTile(a);
  return (
    <div className="bl-thumb" style={{ background: t.bg }}>
      {a.cover?.url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.cover.url} srcSet={a.cover.srcset || undefined} alt={a.cover.alt || ''} loading={big ? 'eager' : 'lazy'} width={a.cover.width || undefined} height={a.cover.height || undefined} />
      ) : (
        <>
          <span className="font-display font-bold tracking-[-0.06em] opacity-90" style={{ color: t.ink, fontSize: big ? 'clamp(64px,9vw,120px)' : 56 }} aria-hidden="true">
            {t.mark}
          </span>
          <span className="bl-ring" style={{ borderColor: t.ink }} />
        </>
      )}
    </div>
  );
}

export function FeaturedArticle({ a, categories }: { a: Article; categories: Record<string, string> }) {
  const cat = categoryLabel(a.category, categories);
  return (
    <Link href={blogHref(a.slug)} className="bl-feat">
      <Thumb a={a} big />
      <div className="flex min-w-0 flex-col justify-center gap-3.5">
        {cat ? <span className="bl-cat">{cat}</span> : null}
        <span className="font-display text-[clamp(26px,3.2vw,40px)] leading-[1.08] font-semibold tracking-[-0.055em]">{a.title}</span>
        {a.excerpt ? <span className="text-base leading-relaxed text-muted">{a.excerpt}</span> : null}
        <span className="bl-meta">{[a.author || 'Claraverse team', formatDate(a.published_at), readTime(a)].filter(Boolean).join(' · ')}</span>
        <span className="inline-flex items-center gap-2 font-semibold text-forest">
          Read article <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}

export function ArticleCard({ a, categories }: { a: Article; categories: Record<string, string> }) {
  const cat = categoryLabel(a.category, categories);
  return (
    <Link href={blogHref(a.slug)} className="bl-card">
      <Thumb a={a} />
      {cat ? <span className="bl-cat">{cat}</span> : null}
      <span className="font-display text-[19px] leading-[1.2] font-semibold tracking-[-0.045em]">{a.title}</span>
      <span className="bl-meta">{[formatDate(a.published_at), readTime(a)].filter(Boolean).join(' · ')}</span>
    </Link>
  );
}
