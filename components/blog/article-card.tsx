import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { articleTile, blogHref, categoryLabel, formatDate, readTime } from '@/lib/blog';
import type { Article } from '@heycora/sdk';

/** The article's cover image, or a typographic cover built from its title when it has none. */
export function Cover({ a, label, size = 'card', className = '' }: { a: Article; label?: string; size?: 'card' | 'feature' | 'hero'; className?: string }) {
  const t = articleTile(a);
  const fs = size === 'card' ? 'text-[clamp(20px,1.9vw,26px)]' : size === 'feature' ? 'text-[clamp(24px,3vw,42px)]' : 'text-[clamp(22px,2.4vw,32px)]';
  return (
    <div className={`relative isolate overflow-hidden ${className}`} style={{ background: a.cover?.url ? '#eef0eb' : t.bg }}>
      {a.cover?.url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.cover.url} srcSet={a.cover.srcset || undefined} alt={a.cover.alt || ''} loading={size === 'card' ? 'lazy' : 'eager'} width={a.cover.width || undefined} height={a.cover.height || undefined} className="absolute inset-0 h-full w-full object-contain object-center" />
      ) : (
        <>
          <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.22]" style={{ backgroundImage: `radial-gradient(${t.accent} 1.1px, transparent 1.3px)`, backgroundSize: '18px 18px', maskImage: 'linear-gradient(200deg,#000 10%,transparent 65%)', WebkitMaskImage: 'linear-gradient(200deg,#000 10%,transparent 65%)' }} />
          <span aria-hidden="true" className="absolute -top-[30%] -right-[18%] -z-10 aspect-square w-[70%] rounded-full border opacity-30" style={{ borderColor: t.accent }} />
          <span aria-hidden="true" className="absolute -top-[14%] -right-[4%] -z-10 aspect-square w-[42%] rounded-full opacity-[.16]" style={{ background: t.accent }} />
          <span className="absolute inset-0 flex flex-col justify-between p-[clamp(18px,2.4vw,32px)]" style={{ color: t.ink }}>
            <span className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase" style={{ color: t.accent }}>{label || 'Claraverse notes'}</span>
            {size === 'hero' ? (
              <span className="font-display text-[clamp(64px,9vw,128px)] leading-[0.8] font-semibold tracking-[-0.08em] opacity-90" aria-hidden="true">
                {(label || a.title || 'C').trim().slice(0, 1).toUpperCase()}
              </span>
            ) : (
              <span className={`${size === 'feature' ? 'line-clamp-5' : 'line-clamp-4'} font-display ${fs} leading-[1.05] font-semibold tracking-[-0.05em] text-balance`}>{a.title}</span>
            )}
          </span>
        </>
      )}
    </div>
  );
}

const meta = (a: Article, withAuthor?: boolean) => [withAuthor ? a.author || 'Claraverse team' : '', formatDate(a.published_at), readTime(a)].filter(Boolean).join(' · ');

export function FeaturedArticle({ a, categories }: { a: Article; categories: Record<string, string> }) {
  const cat = categoryLabel(a.category, categories);
  return (
    <Link href={blogHref(a.slug)} className="group grid gap-x-12 gap-y-6 text-ink no-underline lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center">
      <Cover a={a} label={cat || 'Featured'} size="feature" className="aspect-[1024/538] rounded-[24px] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1.5" />
      <div className="flex min-w-0 flex-col gap-4">
        <span className="self-start rounded-chip bg-lime px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase">Latest</span>
        {a.cover?.url ? <span className="font-display text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.05em]">{a.title}</span> : null}
        {a.excerpt ? <span className="line-clamp-4 text-[17px] leading-relaxed text-muted">{a.excerpt}</span> : null}
        <span className="text-[13px] text-sage">{meta(a, true)}</span>
        <span className="mt-2 inline-flex items-center gap-2 font-semibold text-forest">
          Read article <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}

export function ArticleCard({ a, categories }: { a: Article; categories: Record<string, string> }) {
  const cat = categoryLabel(a.category, categories);
  return (
    <Link href={blogHref(a.slug)} className="group flex min-w-0 flex-col gap-4 text-ink no-underline">
      <Cover a={a} label={cat} className="aspect-[1024/538] rounded-[18px] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1.5" />
      <span className="flex flex-col gap-2 px-1">
        {a.cover?.url ? <span className="font-display text-[19px] leading-[1.2] font-semibold tracking-[-0.045em]">{a.title}</span> : null}
        {a.excerpt ? <span className="line-clamp-2 text-[14.5px] leading-relaxed text-muted">{a.excerpt}</span> : null}
        <span className="text-[12.5px] text-sage">{meta(a)}</span>
      </span>
    </Link>
  );
}
